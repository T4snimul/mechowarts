"use server";

import { randomUUID } from "node:crypto";
import { and, count, eq, gt, isNotNull, isNull, sql } from "drizzle-orm";
import { z } from "zod";
import { getScheduleDb } from "@/db";
import {
  bellNews,
  bloodDonors,
  chatMessages,
  wallPhotos,
  wallPosts,
} from "@/db/schema";
import { awardBadges } from "@/lib/badges/data";
import { guestMode, NOT_FOR_GUESTS } from "@/lib/guest-rules";
import { queuePush } from "@/lib/notifications/deliver";
import { notifyNewChatMessage } from "@/lib/notifications/events";
import { previewText } from "@/lib/notifications/model";
import { mobileNumber } from "@/lib/phone";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { ActionError, runAction } from "@/lib/schedule/run-action";
import { siteUrl } from "@/lib/site";
import { deleteFiles } from "@/lib/storage";
import { studentDirectory } from "@/lib/student-directory";
import {
  bloodGroupOf,
  callOff,
  donorSubject,
  peopleWithBlood,
  pushCalledOff,
  requestSubject,
  tellAboutBlood,
  type Tx,
} from "./blood";
import {
  applyIssue,
  BLOOD_XP,
  BLOOD_XP_DAYS,
  donorStep,
  isBloodGroup,
  LONGEST_POST,
  MOST_DONORS,
  MOST_OPEN_REQUESTS,
  MOST_PHOTOS,
  photoKeys,
  postHref,
  stillNeeded,
  WALL,
  type DonorChange,
} from "./rules";

const GONE = "This post is no longer here.";
const words = z
  .string()
  .trim()
  .max(LONGEST_POST, `Use ${LONGEST_POST} letters or fewer.`)
  .refine((text) => !text.includes("\0"), "Write it again.");
const photoIds = z
  .array(z.uuid())
  .max(MOST_PHOTOS, `A post can have ${MOST_PHOTOS} photos.`);
const postInput = z
  .object({ body: words, photos: photoIds })
  .refine(
    ({ body, photos }) => body || photos.length,
    "Write something, or add a photo.",
  );
const bloodInput = z.object({
  body: words.min(1, "Say where the blood is needed, and when."),
  group: z.string().refine(isBloodGroup, "Choose a blood group."),
  donors: z
    .int(`Ask for 1 to ${MOST_DONORS} donors.`)
    .min(1, `Ask for 1 to ${MOST_DONORS} donors.`)
    .max(MOST_DONORS, `Ask for 1 to ${MOST_DONORS} donors.`),
  photos: photoIds,
});

const student = <T>(fn: (roll: string, access: ScheduleAccess) => Promise<T>) =>
  runAction((access) => {
    if (guestMode()) throw new ActionError(NOT_FOR_GUESTS);
    return fn(access.studentId.slice("student:".length), access);
  });

function read<T extends z.ZodType>(schema: T, value: unknown): z.output<T> {
  const result = schema.safeParse(value);
  if (!result.success) throw new ActionError(result.error.issues[0].message);
  return result.data;
}
const readId = (id: unknown) => {
  const result = z.uuid().safeParse(id);
  if (!result.success) throw new ActionError(GONE);
  return result.data;
};

async function nameOf(roll: string) {
  const { people } = await studentDirectory();
  return people.find((person) => person.roll === roll)?.name ?? roll;
}

/** Puts photos in a post, which were sent before it to `/api/wall`. */
async function addPhotos(
  tx: Tx,
  { roll, post, photos }: { roll: string; post: string; photos: string[] },
) {
  for (const [position, photo] of photos.entries()) {
    const [mine] = await tx
      .update(wallPhotos)
      .set({ postId: post, position })
      .where(
        and(
          eq(wallPhotos.id, photo),
          eq(wallPhotos.roll, roll),
          isNull(wallPhotos.postId),
        ),
      )
      .returning({ id: wallPhotos.id });
    if (!mine)
      throw new ActionError("A photo is missing. Choose your photos again.");
  }
}

/** Writes on the Wall. */
export async function writePost(input: { body: string; photos: string[] }) {
  return student(async (roll) => {
    const { body, photos } = read(postInput, input);
    await getScheduleDb().transaction(async (tx) => {
      const [{ id }] = await tx
        .insert(wallPosts)
        .values({ roll, body })
        .returning({ id: wallPosts.id });
      await addPhotos(tx, { roll, post: id, photos });
    });
  });
}

/** Asks for blood, and tells everybody who has it. */
export async function askForBlood(input: {
  body: string;
  group: string;
  donors: number;
  photos: string[];
}) {
  return student(async (roll) => {
    const { body, group, donors, photos } = read(bloodInput, input);
    const name = await nameOf(roll);
    const news = {
      title: `${group} blood is needed`,
      body: `${name}: ${previewText(body)}`,
    };
    const { id, rolls } = await getScheduleDb().transaction(async (tx) => {
      // One at a time, so two presses can't both be the last one allowed.
      await tx.execute(
        sql`select pg_advisory_xact_lock(hashtext(${"blood:" + roll}))`,
      );
      const [open] = await tx
        .select({ count: count() })
        .from(wallPosts)
        .where(
          and(
            eq(wallPosts.roll, roll),
            isNotNull(wallPosts.bloodGroup),
            sql`(select count(*) from ${bloodDonors} d where d.post_id = ${wallPosts.id} and d.state = 'done') < ${wallPosts.donors}`,
          ),
        );
      if (open.count >= MOST_OPEN_REQUESTS)
        throw new ActionError(
          `${MOST_OPEN_REQUESTS} of your requests are still open. Mark their donations as done, or delete those you don’t need.`,
        );
      const [{ id }] = await tx
        .insert(wallPosts)
        .values({ roll, body, bloodGroup: group, donors })
        .returning({ id: wallPosts.id });
      await addPhotos(tx, { roll, post: id, photos });
      const rolls = await peopleWithBlood(tx, group, roll);
      if (rolls.length)
        await tx.insert(bellNews).values(
          rolls.map((one) => ({
            roll: one,
            subject: requestSubject(id),
            href: postHref(id),
            ...news,
          })),
        );
      return { id, rolls };
    });
    if (rolls.length)
      queuePush(
        { kind: "rolls", rolls },
        {
          ...news,
          url: postHref(id),
          tag: requestSubject(id),
          kind: "blood",
        },
      );
    return { told: rolls.length };
  });
}

/** Only for who wrote it, and the administrator. */
export async function deletePost(input: string) {
  return student(async (roll, access) => {
    const id = readId(input);
    const told = await getScheduleDb().transaction(async (tx) => {
      const [post] = await tx
        .select({ roll: wallPosts.roll })
        .from(wallPosts)
        .where(eq(wallPosts.id, id))
        .for("update");
      if (!post || (post.roll !== roll && !access.isAdmin))
        throw new ActionError(GONE);
      const told = await callOff(tx, [id]);
      const photos = await tx
        .select({ id: wallPhotos.id })
        .from(wallPhotos)
        .where(eq(wallPhotos.postId, id));
      await tx.delete(wallPosts).where(eq(wallPosts.id, id));
      if (post.roll !== roll)
        await tx.insert(bellNews).values({
          roll: post.roll,
          subject: "wall:" + id,
          href: WALL,
          title: "Your post was deleted",
          body: "The administrator took it off the Wall. Ask them if you think it is a mistake.",
        });
      // If this fails the post stays, and can be deleted again.
      await deleteFiles(
        photos.flatMap(({ id }) => Object.values(photoKeys(id))),
      );
      return told;
    });
    pushCalledOff(told);
  });
}

/** A post that asks for blood, held so that its donors change one at a time. */
async function holdRequest(tx: Tx, id: string) {
  const [post] = await tx
    .select({
      roll: wallPosts.roll,
      group: wallPosts.bloodGroup,
      needed: wallPosts.donors,
    })
    .from(wallPosts)
    .where(eq(wallPosts.id, id))
    .for("update");
  if (!post?.group || !post.needed) throw new ActionError(GONE);
  const donors = await tx
    .select({
      id: bloodDonors.id,
      roll: bloodDonors.roll,
      state: bloodDonors.state,
    })
    .from(bloodDonors)
    .where(eq(bloodDonors.postId, id));
  return { author: post.roll, group: post.group, needed: post.needed, donors };
}

/**
 * Offers blood. The donor agreed to it, so their number goes to the author at
 * once, as a message from them in Chat. It is kept nowhere else.
 */
export async function offerBlood(input: { post: string; phone: string }) {
  return student(async (me) => {
    const id = readId(input.post);
    const phone = mobileNumber(String(input.phone));
    if (!phone)
      throw new ActionError("Write a mobile number, such as 01712345678.");
    const name = await nameOf(me);
    const { author, group, body } = await getScheduleDb().transaction(
      async (tx) => {
        const { author, group, needed, donors } = await holdRequest(tx, id);
        const issue = applyIssue({
          group,
          own: await bloodGroupOf(tx, me),
          needed,
          states: donors.map(({ state }) => state),
          mine: donors.find(({ roll }) => roll === me)?.state,
          author: author === me,
        });
        if (issue) throw new ActionError(issue, true);
        await tx.insert(bloodDonors).values({ postId: id, roll: me });
        const body = `I can give ${group} blood for your request. Call me on ${phone}. To accept my offer, open ${new URL(postHref(id), siteUrl).href}`;
        await tx.insert(chatMessages).values({
          sender: me,
          recipient: author,
          body,
          clientId: randomUUID(),
        });
        return { author, group, body };
      },
    );
    notifyNewChatMessage({
      sender: me,
      body,
      recipientThread: me,
      audience: { kind: "roll", roll: author },
    });
    await tellAboutBlood(
      author,
      donorSubject(id, me),
      postHref(id),
      {
        title: `${name} can give ${group} blood`,
        body: "Their phone number is in your chat. Accept them if you want them to come.",
      },
      true,
    );
  });
}

/**
 * The author accepts a donor, cancels with one, or says that the blood was
 * given. The donor can only cancel. After it was given, nothing changes.
 */
export async function changeDonor(input: {
  post: string;
  donor: string;
  change: DonorChange;
}) {
  return student(async (me) => {
    const id = readId(input.post);
    const { change } = read(
      z.object({ change: z.enum(["accept", "cancel", "done"]) }),
      input,
    );
    const done = await getScheduleDb().transaction(async (tx) => {
      const { author, group, needed, donors } = await holdRequest(tx, id);
      const donor = donors.find(({ id }) => id === input.donor);
      if (!donor || (me !== author && me !== donor.roll))
        throw new ActionError("This offer is no longer here.", true);
      const by = me === author ? "author" : "donor";
      const left = stillNeeded(
        needed,
        donors.map(({ state }) => state),
      );
      const next = donorStep(by, donor.state, change, left);
      if (!next)
        throw new ActionError(
          change === "accept" && !left
            ? "You accepted enough donors already. Cancel with one of them first."
            : "This changed meanwhile.",
          true,
        );
      const row = eq(bloodDonors.id, donor.id);
      let xp = 0;
      if (next === "deleted") await tx.delete(bloodDonors).where(row);
      else if (next === "done") {
        xp = await xpFor(tx, donor.roll);
        await tx
          .update(bloodDonors)
          .set({ state: next, xp, doneAt: new Date() })
          .where(row);
      } else await tx.update(bloodDonors).set({ state: next }).where(row);
      return { author, group, roll: donor.roll, next, xp };
    });

    const { author, group, roll, next, xp } = done;
    if (next === "deleted") {
      await tellAboutBlood(author, donorSubject(id, roll), postHref(id), {
        title: `${await nameOf(roll)} can’t give blood any more`,
        body: "They cancelled. Others can apply again.",
      });
      return;
    }
    const name = await nameOf(author);
    const tell = (title: string, body: string) =>
      tellAboutBlood(roll, requestSubject(id), postHref(id), { title, body });
    if (next === "accepted")
      await tell(
        `${name} accepted your blood donation`,
        "They have your phone number. If you can’t come, cancel on the post as early as you can.",
      );
    else if (next === "declined")
      await tell(
        `${name} cancelled your blood donation`,
        "You don’t have to come. Thank you for offering.",
      );
    else {
      // The bell gives it later if this fails.
      await awardBadges(roll).catch(() => {});
      await tell(
        "Thank you for giving blood",
        `${name} says that your ${group} donation is complete.` +
          (xp ? ` You earned ${xp} XP.` : ""),
      );
    }
  });
}

/** The XP of a donation that is complete now. */
async function xpFor(tx: Tx, roll: string) {
  // Two authors may say so at the same time.
  await tx.execute(
    sql`select pg_advisory_xact_lock(hashtext(${"blood-xp:" + roll}))`,
  );
  const paid = await tx
    .select({ id: bloodDonors.id })
    .from(bloodDonors)
    .where(
      and(
        eq(bloodDonors.roll, roll),
        gt(bloodDonors.xp, 0),
        gt(
          bloodDonors.doneAt,
          new Date(Date.now() - BLOOD_XP_DAYS * 86_400_000),
        ),
      ),
    )
    .limit(1);
  return paid.length ? 0 : BLOOD_XP;
}
