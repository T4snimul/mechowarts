import "server-only";
import { and, eq, inArray, ne, sql } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import {
  bellNews,
  bloodDonors,
  studentProfileFields,
  wallPhotos,
  wallPosts,
} from "@/db/schema";
import { queuePush } from "@/lib/notifications/deliver";
import { postHref, WALL } from "./rules";

export type Tx = Parameters<
  Parameters<ReturnType<typeof getScheduleDb>["transaction"]>[0]
>[0];

/** The bell shows the newest news of each subject. */
export const requestSubject = (post: string) => "blood:" + post;
/** For the author, one for each donor. */
export const donorSubject = (post: string, donor: string) =>
  `blood:${post}:${donor}`;

type News = { title: string; body: string };

/** Tells one student in the bell and with a push. */
export async function tellAboutBlood(
  roll: string,
  subject: string,
  href: string,
  news: News,
  /** Chat rings for it already. */
  quiet = false,
) {
  await getScheduleDb()
    .insert(bellNews)
    .values({ roll, subject, href, ...news });
  if (!quiet)
    queuePush(
      { kind: "roll", roll },
      { ...news, url: href, tag: subject, kind: "blood" },
    );
}

/**
 * Everybody else with this blood group. It also counts for those who keep the
 * group to themselves: only they hear about it, and nobody is told who they are.
 */
export async function peopleWithBlood(
  db: Pick<Tx, "select">,
  group: string,
  except: string,
) {
  const rows = await db
    .select({ roll: studentProfileFields.roll })
    .from(studentProfileFields)
    .where(
      and(
        eq(studentProfileFields.fieldKey, "bloodGroup"),
        eq(studentProfileFields.value, group),
        ne(studentProfileFields.roll, except),
      ),
    );
  return rows.map(({ roll }) => roll);
}

export async function bloodGroupOf(db: Pick<Tx, "select">, roll: string) {
  const [row] = await db
    .select({ value: studentProfileFields.value })
    .from(studentProfileFields)
    .where(
      and(
        eq(studentProfileFields.roll, roll),
        eq(studentProfileFields.fieldKey, "bloodGroup"),
      ),
    );
  return row?.value ?? null;
}

const CALLED_OFF: News = {
  title: "A blood request was taken back",
  body: "You offered blood for it. You are not needed there any more.",
};

/**
 * Gets posts ready to be deleted. Whoever offered blood for one hears that it is
 * off, and only donations that happened stay. Returns who needs a push once
 * all of it is saved.
 */
export async function callOff(tx: Tx, posts: string[]) {
  if (!posts.length) return [];
  await tx.delete(bellNews).where(
    and(
      inArray(bellNews.subject, posts.map(requestSubject)),
      // The thanks for a donation stays.
      sql`not exists (select 1 from ${bloodDonors} d where d.state = 'done' and d.roll = ${bellNews.roll} and 'blood:' || d.post_id = ${bellNews.subject})`,
    ),
  );
  const open = await tx
    .delete(bloodDonors)
    .where(
      and(inArray(bloodDonors.postId, posts), ne(bloodDonors.state, "done")),
    )
    .returning({
      post: bloodDonors.postId,
      roll: bloodDonors.roll,
      state: bloodDonors.state,
    });
  const told = open.filter(({ state }) => state !== "declined");
  if (told.length)
    await tx.insert(bellNews).values(
      told.map(({ post, roll }) => ({
        roll,
        subject: requestSubject(post!),
        href: WALL,
        ...CALLED_OFF,
      })),
    );
  return told.map(({ roll }) => roll);
}

export const pushCalledOff = (rolls: string[]) => {
  if (rolls.length)
    queuePush(
      { kind: "rolls", rolls },
      { ...CALLED_OFF, url: WALL, tag: "blood-off", kind: "blood" },
    );
};

/**
 * A student deletes their account. Their posts and offers go, whoever counted
 * on them hears it, and donations that happened stay. Returns the ids of their
 * photos, which are still in the storage.
 */
export async function leaveWall(tx: Tx, roll: string) {
  const posts = await tx
    .select({ id: wallPosts.id })
    .from(wallPosts)
    .where(eq(wallPosts.roll, roll));
  await callOff(
    tx,
    posts.map(({ id }) => id),
  );
  const offers = await tx
    .delete(bloodDonors)
    .where(and(eq(bloodDonors.roll, roll), ne(bloodDonors.state, "done")))
    .returning({ post: bloodDonors.postId, state: bloodDonors.state });
  const counted = offers.flatMap(({ post, state }) =>
    post && state !== "declined" ? [post] : [],
  );
  if (counted.length) {
    const authors = await tx
      .select({ id: wallPosts.id, roll: wallPosts.roll })
      .from(wallPosts)
      .where(inArray(wallPosts.id, counted));
    // What was said about them has their roll number in it.
    await tx.delete(bellNews).where(
      inArray(
        bellNews.subject,
        counted.map((post) => donorSubject(post, roll)),
      ),
    );
    await tx.insert(bellNews).values(
      authors.map((author) => ({
        roll: author.roll,
        subject: donorSubject(author.id, "gone"),
        href: postHref(author.id),
        title: "A blood donor is not here any more",
        body: "They deleted their account. Look at your request to see who is left.",
      })),
    );
  }
  const photos = await tx
    .select({ id: wallPhotos.id })
    .from(wallPhotos)
    .where(eq(wallPhotos.roll, roll));
  return photos.map(({ id }) => id);
}
