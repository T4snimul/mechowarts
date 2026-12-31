import { BLOOD_GROUPS } from "@/lib/student-profile";
import type { storageSettings } from "@/db/schema";

export const WALL = "/dashboard/family/wall";
export const STORAGE = "/dashboard/family/storage";
export const postHref = (id: string) => `${WALL}?post=${id}`;

export const LONGEST_POST = 2000;
export const MOST_PHOTOS = 10;
/** One picture on its way to the server. */
export const MOST_UPLOAD_BYTES = 3 * 1024 * 1024;
/** Sent with every new picture, so no other site can add one. */
export const UPLOAD_HEADER = "x-mechowarts-wall";

/** Where the two pictures of a photo are in the storage. */
export const photoKeys = (id: string) => ({
  small: `wall/${id}/small`,
  large: `wall/${id}/large`,
});

/* ───────────────────────────── Storage ───────────────────────────── */

export type StorageSettings = Omit<typeof storageSettings.$inferSelect, "id">;
/** Until the administrator changes them. The database has the same ones. */
export const STORAGE_DEFAULTS: StorageSettings = {
  freeMb: 25,
  packMb: 500,
  packPrice: 100,
};
const MB = 1024 * 1024;
/**
 * All photos of those who pay nothing. With albums, notes and submissions it
 * stays inside the 10 GB that are free. Whoever paid always gets their room.
 */
export const MOST_FREE_BYTES = 1024 * MB;

export const storageLimit = (freeMb: number, boughtMb: number) =>
  (freeMb + boughtMb) * MB;

/** "500 MB" or "1.5 GB" */
export const roomText = (mb: number) =>
  mb < 1000
    ? mb + " MB"
    : (mb / 1000).toLocaleString("en", { maximumFractionDigits: 1 }) + " GB";

/** "12.4 MB". What is used is never shown as less than it is. */
export function sizeText(bytes: number) {
  const tenths = Math.ceil((bytes / MB) * 10) / 10;
  return tenths < 1000 ? tenths + " MB" : roomText(Math.ceil(tenths));
}

/* ────────────────────────────── Blood ────────────────────────────── */

export const MOST_DONORS = 10;
/** Requests of one student that are not completed yet. */
export const MOST_OPEN_REQUESTS = 3;
/** What a donation pays. The app keeps it with the donation. */
export const BLOOD_XP = 500;
/**
 * Whole blood can be given again after about this long. XP comes once in that
 * time, so nobody has a reason to give it sooner, or to make donations up.
 */
export const BLOOD_XP_DAYS = 90;

export const isBloodGroup = (value: unknown): value is string =>
  typeof value === "string" && BLOOD_GROUPS.includes(value);

/** Declined is for good: that donor can't apply to the same post again. */
export type DonorState = "waiting" | "accepted" | "declined" | "done";

/** How many donors a request still has to find. */
export const stillNeeded = (needed: number, states: DonorState[]) =>
  Math.max(
    0,
    needed - states.filter((s) => s === "accepted" || s === "done").length,
  );

export const isCompleted = (needed: number, states: DonorState[]) =>
  states.filter((s) => s === "done").length >= needed;

/** Why somebody can't apply, or nothing when they can. */
export function applyIssue({
  group,
  own,
  needed,
  states,
  mine,
  author,
}: {
  /** The blood group that is asked for, and the one of this student. */
  group: string;
  own: string | null;
  needed: number;
  states: DonorState[];
  /** What they have with this request already. */
  mine?: DonorState;
  author: boolean;
}) {
  if (author) return "This is your own request.";
  if (mine === "declined") return "The author cancelled your donation.";
  if (mine) return "You applied already.";
  if (isCompleted(needed, states)) return "This request is completed.";
  if (!stillNeeded(needed, states)) return "Enough donors are found.";
  if (!own) return "Add your blood group to your profile first.";
  if (own !== group) return `Only somebody with ${group} blood can apply.`;
}

export type DonorChange = "accept" | "cancel" | "done";

/**
 * What becomes of an offer, or nothing when that is not possible any more. A
 * donor who cancels may apply again, so that offer is deleted.
 */
export function donorStep(
  by: "author" | "donor",
  state: DonorState,
  change: DonorChange,
  /** How many donors are still to be found. */
  left: number,
): DonorState | "deleted" | undefined {
  if (state !== "waiting" && state !== "accepted") return;
  if (change === "cancel") return by === "donor" ? "deleted" : "declined";
  if (by === "donor") return;
  if (change === "accept")
    return state === "waiting" && left > 0 ? "accepted" : undefined;
  return state === "accepted" ? "done" : undefined;
}
