import "server-only";
import { eq, or } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { friendships } from "@/db/schema";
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
