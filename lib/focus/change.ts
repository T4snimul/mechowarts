"use client";

import { changeTimer } from "./actions";
import { prepareChime } from "./chime";
import { minutesLeft } from "./format";
import {
  restoreChoice,
  useFocus,
  type FocusSession,
  type FocusSnapshot,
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
    return {
      id: "",
      courseId: action.courseId,
      minutes: starts ? action.minutes : minutesLeft(joinedEnd, time),
      endsAt: new Date(starts ? time + action.minutes * 60_000 : joinedEnd),
      pausedMs: null,
      open: starts ? action.open : true,
    };
  }
  if (action.type === "cancel" || !session) return null;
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
): Promise<FocusSnapshot | undefined> {
  const { guess, session, sync } = useFocus.getState();
  if (guess) return;
  if (action.type !== "cancel") prepareChime();
  useFocus.setState({
    guess: { session: guessFor(action, session, joinedEnd) },
  });
  try {
    const result = await changeTimer(roll, action);
    sync(result);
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
  const { session, choice, choose, setBreak } = useFocus.getState();
  if (session?.endsAt) return;
  setBreak(null);
  if (session)
    return void changeFocus(roll, { type: "resume", id: session.id });
  const minutes = choice?.minutes ?? 25;
  const open = choice?.open ?? false;
  // The timer page then opens at the same course.
  if (courseId) choose({ minutes, courseId, open });
  void changeFocus(roll, { type: "start", minutes, courseId, open });
}
