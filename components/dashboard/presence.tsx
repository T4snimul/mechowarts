"use client";

import { useBeat } from "@/lib/use-beat";

const INTERVAL = 60_000;

/** Keeps the student online in Chat while they use the portal. */
export default function Presence() {
  useBeat(
    () => {
      // A missed beat is harmless: the next one catches up.
      void fetch("/api/presence", { method: "POST" }).catch(() => {});
    },
    INTERVAL,
    { first: true },
  );
  return null;
}
