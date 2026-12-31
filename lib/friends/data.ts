import "server-only";
import { eq, or } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { friendships } from "@/db/schema";
import { seriesOfStudents } from "@/lib/schedule/admin-data";
import { stateFor, type FriendState } from "./rules";

export const friendFields = {
  from: friendships.fromRoll,
  to: friendships.toRoll,
  state: friendships.state,
  withdrawn: friendships.withdrawn,
};

/** How a student stands to everybody they have something with. */
export async function friendStates(
  roll: string,
): Promise<Map<string, FriendState>> {
  const rows = await getScheduleDb()
    .select(friendFields)
    .from(friendships)
    .where(or(eq(friendships.fromRoll, roll), eq(friendships.toRoll, roll)));
  return new Map(
    rows.map((row) => [
      row.from === roll ? row.to : row.from,
      stateFor(roll, row),
    ]),
  );
}

/**
 * Whom Chat lists: those who study with this student, those of the same class
 * group, and friends. Anybody else can still be written to from their card.
 */
export async function chatContacts(
  me: string,
  ownSeries: string,
  people: { roll: string }[],
) {
  const [friends, seriesOf] = await Promise.all([
    friendStates(me),
    seriesOfStudents(),
  ]);
  return people
    .map(({ roll }) => roll)
    .filter(
      (roll) =>
        roll !== me &&
        (seriesOf(roll) === ownSeries ||
          roll.slice(0, 2) === me.slice(0, 2) ||
          friends.get(roll) === "friends"),
    );
}
