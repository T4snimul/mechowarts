import "server-only";
import { and, count, desc, eq, inArray, isNotNull } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import {
  bloodDonors,
  studentProfileFields,
  wallPhotos,
  wallPosts,
} from "@/db/schema";
import { rollName } from "@/lib/deleted-roll";
import { mobileNumber } from "@/lib/phone";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { fileLink, storageReady } from "@/lib/storage";
import { studentDirectory } from "@/lib/student-directory";
import {
  applyIssue,
  isCompleted,
  photoKeys,
  stillNeeded,
  type DonorState,
} from "./rules";

const PAGE = 20;
export type WallView = "all" | "blood" | "mine";

export type WallPhoto = {
  id: string;
  small: string;
  large: string;
  blur: string;
  width: number;
  height: number;
};
type Person = { roll: string; name: string; image: string | null };
export type BloodRequest = {
  group: string;
  needed: number;
  /** Donors who are accepted or gave already. */
  found: number;
  completed: boolean;
  /** Why the viewer can't apply. Nothing when they can. */
  issue?: string;
  /** Their profile has no blood group yet. */
  unknown: boolean;
  /** The offer of the viewer. */
  offer?: { id: string; state: DonorState };
  /** Who offered. Only the author sees them. */
  donors?: (Person & { id: string; state: DonorState })[];
};
export type WallPost = {
  id: string;
  author: Person;
  body: string;
  at: Date;
  photos: WallPhoto[];
  mine: boolean;
  /** Whether the viewer may delete it. */
  removable: boolean;
  blood?: BloodRequest;
};

/** A page of the Wall, or only the one post with this id. */
export async function loadWall(
  access: ScheduleAccess,
  { view, page: asked, post }: { view: WallView; page: number; post?: string },
) {
  const db = getScheduleDb();
  const me = access.studentId.slice(8);
  const shown = post
    ? eq(wallPosts.id, post)
    : view === "blood"
      ? isNotNull(wallPosts.bloodGroup)
      : view === "mine"
        ? eq(wallPosts.roll, me)
        : undefined;
  const [[{ total }], own, { people }] = await Promise.all([
    db.select({ total: count() }).from(wallPosts).where(shown),
    db
      .select({
        key: studentProfileFields.fieldKey,
        value: studentProfileFields.value,
      })
      .from(studentProfileFields)
      .where(
        and(
          eq(studentProfileFields.roll, me),
          inArray(studentProfileFields.fieldKey, ["bloodGroup", "whatsapp"]),
        ),
      ),
    // Its pictures are only those that this student may see.
    studentDirectory(me),
  ]);
  const pages = Math.max(1, Math.ceil(total / PAGE));
  const page = Math.min(pages, Math.max(1, Math.trunc(asked) || 1));
  const rows = await db
    .select()
    .from(wallPosts)
    .where(shown)
    .orderBy(desc(wallPosts.createdAt), wallPosts.id)
    .limit(PAGE)
    .offset((page - 1) * PAGE);
  const ids = rows.map(({ id }) => id);
  const [photos, donors] = ids.length
    ? await Promise.all([
        storageReady()
          ? db
              .select()
              .from(wallPhotos)
              .where(inArray(wallPhotos.postId, ids))
              .orderBy(wallPhotos.position)
          : [],
        db
          .select()
          .from(bloodDonors)
          .where(inArray(bloodDonors.postId, ids))
          .orderBy(bloodDonors.createdAt),
      ])
    : [[], []];

  const known = new Map(people.map((person) => [person.roll, person]));
  const person = (roll: string): Person =>
    known.get(roll) ?? { roll, name: rollName(roll), image: null };
  const ownValue = (key: string) =>
    own.find((field) => field.key === key)?.value ?? null;
  const ownGroup = ownValue("bloodGroup");

  const posts = await Promise.all(
    rows.map(async (row): Promise<WallPost> => {
      const mine = row.roll === me;
      const offers = donors.filter(({ postId }) => postId === row.id);
      const { bloodGroup: group, donors: needed } = row;
      return {
        id: row.id,
        author: person(row.roll),
        body: row.body,
        at: row.createdAt,
        mine,
        removable: mine || access.isAdmin,
        photos: await Promise.all(
          photos
            .filter(({ postId }) => postId === row.id)
            .map(async ({ id, blur, width, height }) => {
              const keys = photoKeys(id);
              const [small, large] = await Promise.all([
                fileLink(keys.small),
                fileLink(keys.large),
              ]);
              return { id, small, large, blur, width, height };
            }),
        ),
        ...(group &&
          needed && {
            blood: request({ group, needed, offers, mine }),
          }),
      };
    }),
  );

  function request({
    group,
    needed,
    offers,
    mine,
  }: {
    group: string;
    needed: number;
    offers: typeof donors;
    mine: boolean;
  }): BloodRequest {
    const states = offers.map(({ state }) => state);
    const offer = offers.find(({ roll }) => roll === me);
    return {
      group,
      needed,
      found: needed - stillNeeded(needed, states),
      completed: isCompleted(needed, states),
      issue: applyIssue({
        group,
        own: ownGroup,
        needed,
        states,
        mine: offer?.state,
        author: mine,
      }),
      unknown: !ownGroup,
      ...(offer && { offer: { id: offer.id, state: offer.state } }),
      ...(mine && {
        donors: offers
          .filter(({ state }) => state !== "declined")
          .map(({ id, roll, state }) => ({ ...person(roll), id, state })),
      }),
    };
  }

  return {
    /** Who is looking. */
    me: person(me),
    posts,
    page,
    pages,
    /** The number of the viewer, to begin with when they offer blood. */
    phone: mobileNumber(ownValue("whatsapp") ?? "") ?? "",
  };
}
