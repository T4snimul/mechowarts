"use client";

import { changeTimer } from "./actions";
import { prepareChime } from "./chime";
import { minutesLeft } from "./format";
import {
  extraMinutes,
  restoreChoice,
  restoreSettings,
  useFocus,
  type FocusSession,
} from "./store";

type Action = Parameters<typeof changeTimer>[1];

/** What the timer will be, so that a button answers at once. */
function guessFor(
  action: Action,
  session: FocusSession | null,
  joinedEnd: number,
) {
  const time = Date.now();
  if (action.type === "start" || action.type === "join") {
    const starts = action.type === "start";
    const extra = action.extra ?? 0;
    const minutes = starts ? action.minutes : minutesLeft(joinedEnd, time);
    const end = starts ? time + minutes * 60_000 : joinedEnd;
    return {
      id: "",
      courseId: action.courseId,
      minutes: minutes + extra,
      extra,
      endsAt: new Date(end + extra * 60_000),
      pausedMs: null,
      open: starts ? action.open : true,
    };
  }
  if (action.type === "stop" || !session) return null;
  if (action.type === "share") return { ...session, open: action.open };
  return action.type === "pause"
    ? {
        ...session,
        endsAt: null,
        pausedMs: Math.max(0, (session.endsAt?.getTime() ?? 0) - time),
      }
    : {
        ...session,
        endsAt: new Date(time + (session.pausedMs ?? 0)),
        pausedMs: null,
      };
}

/**
 * Starts, pauses or stops the timer, from the timer page, the floating window
 * or a lesson. Gives nothing when the server could not be reached. Call it from
 * a click, so that the browser allows the sound at the end. To join somebody it
 * also needs to know when they end.
 */
export async function changeFocus(
  roll: string,
  action: Action,
  joinedEnd = 0,
): Promise<Awaited<ReturnType<typeof changeTimer>> | undefined> {
  const { guess, session, sync } = useFocus.getState();
  if (guess) return;
  if (action.type !== "stop") prepareChime();
  useFocus.setState({
    guess: { session: guessFor(action, session, joinedEnd) },
  });
  try {
    const result = await changeTimer(roll, action);
    sync(result);
    // Stopped after its time was up, it is as good as finished.
    if (action.type === "stop" && session && !result.session) {
      const left = session.pausedMs ?? session.endsAt!.getTime() - result.now;
      if (left < session.extra * 60_000) useFocus.setState({ mode: "break" });
    }
    return result;
  } catch {
    return;
  } finally {
    useFocus.setState({ guess: null });
  }
}

/**
 * Starts the timer with a lesson. One that runs goes on, and a paused one goes
 * on from where it was. The lesson never waits for it, or fails with it.
 */
export function startWithLesson(roll: string, courseId: string | null) {
  restoreChoice();
  restoreSettings();
  const { session, choice, choose, endBreak, settings } = useFocus.getState();
  if (session?.endsAt) return;
  endBreak();
  if (session)
    return void changeFocus(roll, { type: "resume", id: session.id });
  const minutes = choice?.minutes ?? 25;
  const open = choice?.open ?? false;
  // The timer page then opens at the same course.
  if (courseId) choose({ minutes, courseId, open });
  void changeFocus(roll, {
    type: "start",
    minutes,
    courseId,
    open,
    extra: extraMinutes(settings),
  });
}
