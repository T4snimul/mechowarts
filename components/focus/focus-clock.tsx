"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { Check, Coffee, Square, Timer } from "lucide-react";
import { toast } from "sonner";
import NoticeToast, { slideIn } from "@/components/shared/notice-toast";
import { Button } from "@/components/ui/button";
import { changeFocus } from "@/lib/focus/change";
import { playChime } from "@/lib/focus/chime";
import { countdown, duration } from "@/lib/focus/format";
import {
  restoreBreak,
  restoreSettings,
  useFocus,
  useFocusSession,
  type FocusSnapshot,
} from "@/lib/focus/store";

const PAGE = "/dashboard/pomodoro";
const TOAST = "focus-timer";
const REMINDER = "focus-extra";
const messageFor = (kind: "focus" | "break", extra: number) =>
  kind === "break"
    ? { title: "Break over", body: "Ready for another focus session?" }
    : {
        title: "Focus complete",
        body: extra
          ? `The timer stopped after ${duration(extra)} of extra time. All of it was counted.`
          : "Your study time has been recorded.",
      };
/** What it says at the end of the time, and again while the extra time runs. */
const reminderAt = (minutes: number, extra: number) => ({
  title: minutes ? `${duration(minutes)} of extra time` : "Your time is up",
  body: `Extra time is being counted. The timer stops by itself in ${duration(extra - minutes)}.`,
});

function setTitlePrefix(prefix: string) {
  const title = prefix + document.title.replace(/^\+?\d{2,}:\d{2} · /, "");
  if (title !== document.title) document.title = title;
}

// Uses the permission and service worker from the notifications menu. It never
// asks for permission by itself.
async function notify({ title, body }: { title: string; body: string }) {
  if (
    !document.hidden ||
    typeof Notification === "undefined" ||
    Notification.permission !== "granted"
  )
    return;
  const registration = await navigator.serviceWorker?.getRegistration();
  await registration?.showNotification(title, {
    body,
    icon: "/icons/icon-192.png",
    badge: "/icons/badge-72.png",
    tag: "focus-timer",
    // Without it, a second reminder would change the first one silently.
    renotify: true,
    data: { url: PAGE },
  } as NotificationOptions);
}

/** Keeps the timer running, and announced, on every dashboard page. */
export default function FocusClock({
  roll,
  initial,
}: {
  roll: string;
  initial: FocusSnapshot;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const session = useFocusSession(initial);
  const {
    breakEndsAt,
    finished,
    endedExtra,
    settings,
    sync,
    startBreak,
    finish,
  } = useFocus();
  const kind = session ? "focus" : "break";
  const end = session ? session.endsAt?.getTime() : breakEndsAt;
  const id = session?.id;
  const extra = session?.extra ?? 0;
  const { breakMinutes, remindEvery } = settings;
  const away = !pathname.startsWith(PAGE);
  /** The extra time at the last look, below zero before the time was up. */
  const seen = useRef<{ end: number; over: number }>(undefined);

  useEffect(() => sync(initial), [initial, sync]);
  useEffect(restoreSettings, []);
  useEffect(restoreBreak, []);
  useEffect(() => {
    if (!end) return;
    const until = end;
    async function stop() {
      if (!id) return;
      const result = await changeFocus(roll, { type: "stop", id });
      if (!result) toast.error("Couldn’t stop the timer. Try again.");
      else if (result.counted) router.refresh();
    }
    function remind(minutes: number) {
      const message = reminderAt(minutes, extra);
      playChime();
      notify(message).catch(() => {});
      // The timer page shows the extra time itself.
      if (!away) return;
      slideIn(
        () => (
          <NoticeToast
            icon={Timer}
            {...message}
            onDismiss={() => toast.dismiss(REMINDER)}
          >
            <Button size="sm" onClick={() => void stop()}>
              <Square />
              Stop timer
            </Button>
          </NoticeToast>
        ),
        { id: REMINDER, duration: Infinity },
      );
    }
    function tick() {
      const left = until - Date.now();
      if (left > 0) {
        const over = extra * 60_000 - left;
        const last = seen.current;
        seen.current = { end: until, over };
        setTitlePrefix(countdown(-over) + " · ");
        // After a reload it waits for the next reminder.
        if (!extra || over < 0 || last?.end !== until) return;
        const every = remindEvery * 60_000;
        if (
          last.over < 0 ||
          Math.floor(over / every) > Math.floor(last.over / every)
        )
          remind(Math.floor(over / 60_000));
        return;
      }
      clearInterval(timer);
      finish(kind);
      playChime();
      notify(messageFor(kind, extra)).catch(() => {});
      if (kind === "focus") router.refresh();
    }
    const timer = setInterval(tick, 500);
    tick();
    return () => {
      clearInterval(timer);
      setTitlePrefix("");
      toast.dismiss(REMINDER);
    };
  }, [end, kind, id, extra, remindEvery, away, roll, finish, router]);

  useEffect(() => {
    if (!finished || !away) return;
    const dismiss = () => useFocus.setState({ finished: null });
    // The timer page tells the student itself, so only hide the message there.
    let hidden = false;
    slideIn(
      () => (
        <NoticeToast
          icon={finished === "focus" ? Check : Timer}
          {...messageFor(finished, endedExtra)}
          onDismiss={dismiss}
        >
          {finished === "focus" && (
            <Button size="sm" onClick={startBreak}>
              <Coffee />
              {breakMinutes} min break
            </Button>
          )}
          <Button
            size="sm"
            variant={finished === "focus" ? "outline" : "default"}
            asChild
          >
            <Link href={PAGE} onClick={dismiss}>
              Open timer
            </Link>
          </Button>
        </NoticeToast>
      ),
      // It waits for an answer, because the student may be looking away.
      {
        id: TOAST,
        duration: Infinity,
        onDismiss: () => {
          if (!hidden) dismiss();
        },
      },
    );
    return () => {
      hidden = true;
      toast.dismiss(TOAST);
    };
  }, [finished, endedExtra, away, breakMinutes, startBreak]);
  return null;
}
