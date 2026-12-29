"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { busy } from "@/components/guide/busy";
import { guideToday } from "@/components/guide/store";
import ProgressTrack from "@/components/shared/progress-track";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  FIRST_ASK,
  NEXT_ASK,
  progressWords,
  type Ask,
} from "@/lib/donations/ask";

const KEY = "donation-ask";
const LOOK_MS = 4000;

/** When this device may ask next. The first visit only starts the wait. */
function dueAt() {
  const saved = Number(localStorage.getItem(KEY));
  if (saved) return saved;
  return wait(FIRST_ASK);
}
function wait(time: number) {
  const at = Date.now() + time;
  localStorage.setItem(KEY, String(at));
  return at;
}

/** Now and then asks for a donation on Today, when nothing else is open. */
export default function DonationAsk() {
  const [ask, setAsk] = useState<Ask>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      if (dueAt() > Date.now()) return;
    } catch {
      // Without a memory it would ask on every visit.
      return;
    }
    const stop = new AbortController();
    const timer = setInterval(async () => {
      // One thing a day may open by itself, and a guide helps more.
      if (busy() || guideToday()) return;
      clearInterval(timer);
      try {
        const response = await fetch("/api/donations/ask", {
          signal: stop.signal,
        });
        if (response.status !== 200) return;
        const { ask }: { ask: Ask } = await response.json();
        if (stop.signal.aborted || (ask && busy())) return;
        wait(NEXT_ASK);
        setAsk(ask);
        setOpen(!!ask);
      } catch {
        // The next visit asks again.
      }
    }, LOOK_MS);
    return () => {
      clearInterval(timer);
      stop.abort();
    };
  }, []);
  if (!ask) return null;
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Help keep Mechowarts running</AlertDialogTitle>
          <AlertDialogDescription>
            Mechowarts is free for every student, but the services it runs on
            have limits. Any amount helps, and gives you a vote, a badge and
            your own colours.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="grid gap-2">
          <p className="text-base font-semibold text-balance tabular-nums max-sm:text-center">
            {progressWords(ask)}
          </p>
          <ProgressTrack plain done={ask.left} total={ask.cost} />
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel>Not now</AlertDialogCancel>
          <AlertDialogAction asChild>
            <Link href="/dashboard/donate">Donate</Link>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
