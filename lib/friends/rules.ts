/** How a student stands to another one. */
export type FriendState = "none" | "sent" | "received" | "friends";
export type FriendChange = "add" | "accept" | "decline" | "cancel" | "remove";

export type FriendRow = {
  /** Who asked, and who was asked. */
  from: string;
  to: string;
  state: "sent" | "accepted" | "declined";
  /** Who asked took it back after a no they do not know about. */
  withdrawn: boolean;
};

/**
 * What one of the two sees. Nobody is told that they were declined: for them it
 * still waits.
 */
export function stateFor(me: string, row: FriendRow | undefined): FriendState {
  if (!row || row.withdrawn) return "none";
  if (row.state === "accepted") return "friends";
  if (row.from === me) return "sent";
  return row.state === "declined" ? "none" : "received";
}

/** What becomes of the row between the two, and who hears about it. */
export type FriendStep =
  | { row: "keep" }
  | { row: "delete" }
  | { row: "insert" | "replace"; tell: "request" }
  | {
      row: "update";
      set: Partial<Pick<FriendRow, "state" | "withdrawn">>;
      tell?: "accepted";
    };

const keep: FriendStep = { row: "keep" };

export function friendStep(
  me: string,
  row: FriendRow | undefined,
  change: FriendChange,
): FriendStep {
  const mine = row?.from === me;
  const accept: FriendStep = {
    row: "update",
    set: { state: "accepted" },
    tell: "accepted",
  };
  switch (change) {
    case "add":
      if (!row) return { row: "insert", tell: "request" };
      if (row.state === "accepted") return keep;
      // Asking again after a no does not ring twice.
      if (mine)
        return row.withdrawn
          ? { row: "update", set: { withdrawn: false } }
          : keep;
      return row.withdrawn ? { row: "replace", tell: "request" } : accept;
    case "accept":
      return row && !mine && row.state === "sent" ? accept : keep;
    case "decline":
      return row && !mine && row.state === "sent"
        ? { row: "update", set: { state: "declined" } }
        : keep;
    case "cancel":
      if (!row || !mine || row.state === "accepted") return keep;
      return row.state === "declined"
        ? { row: "update", set: { withdrawn: true } }
        : { row: "delete" };
    case "remove":
      return row?.state === "accepted" ? { row: "delete" } : keep;
  }
}

/** Requests of one student that nobody answered yet. */
export const MOST_REQUESTS = 50;
export const FRIENDS_PAGE = "/dashboard/family/students";
/** Of the news in the bell. The newest about one student takes its place. */
export const friendSubject = (roll: string) => "friend:" + roll;
