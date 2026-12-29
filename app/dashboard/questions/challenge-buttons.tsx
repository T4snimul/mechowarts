"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import ConfirmAction from "@/components/shared/confirm-action";
import { Button } from "@/components/ui/button";
import {
  callOffChallenge,
  declineChallenge,
  sendChallenge,
  startChallenge,
  type ChallengeInput,
} from "@/lib/challenges/actions";
import { challengeHref, CHALLENGES } from "@/lib/challenges/rules";
import { testHref } from "@/lib/questions/marking";
import { inUse } from "@/lib/use-beat";

export function StartChallenge({ id }: { id: string }) {
  const router = useRouter();
  const action = useScheduleAction();
  return (
    <>
      <Button
        disabled={action.pending}
        onClick={() =>
          void action.run(
            () => startChallenge(id),
            (started) => started && router.push(testHref(started.test)),
          )
        }
      >
        {action.pending ? "Getting it ready…" : "Start now"}
      </Button>
      <ActionError error={action.error} />
    </>
  );
}

export function SayNo({ id, from }: { id: string; from: string }) {
  const action = useScheduleAction();
  return (
    <>
      <ConfirmAction
        tone="default"
        title="Say not now?"
        description={`${from} sees that you don’t play this time. You can challenge them later.`}
        confirm="Not now"
        keep="Back"
        onConfirm={() => void action.run(() => declineChallenge(id))}
      >
        <Button variant="outline" disabled={action.pending}>
          Not now
        </Button>
      </ConfirmAction>
      <ActionError error={action.error} />
    </>
  );
}

export function CallOff({ id }: { id: string }) {
  const router = useRouter();
  const action = useScheduleAction();
  return (
    <>
      <ConfirmAction
        title="Call off this challenge?"
        description="It goes away for everyone. If you have answered it, your test stays under My tests."
        confirm="Call it off"
        keep="Keep it"
        onConfirm={() =>
          void action.run(
            () => callOffChallenge(id),
            () => router.push(CHALLENGES),
          )
        }
      >
        <Button
          variant="ghost"
          className="text-danger"
          disabled={action.pending}
        >
          Call off
        </Button>
      </ConfirmAction>
      <ActionError error={action.error} />
    </>
  );
}

/** The same players and topics, with other questions. */
export function PlayAgain({ challenge }: { challenge: ChallengeInput }) {
  const router = useRouter();
  const action = useScheduleAction();
  return (
    <>
      <Button
        disabled={action.pending}
        onClick={() =>
          void action.run(
            () => sendChallenge(challenge),
            (made) => made && router.push(challengeHref(made.id)),
          )
        }
      >
        {action.pending ? "Sending…" : "Challenge again"}
      </Button>
      <ActionError error={action.error} />
    </>
  );
}

const OFTEN_MS = 15_000;

/** Loads the page again while somebody else is still answering. */
export function KeepFresh({ often }: { often: boolean }) {
  const router = useRouter();
  useEffect(() => {
    // Without a connection, a refresh would replace the page with an error.
    const look = () => {
      if (inUse() && navigator.onLine) router.refresh();
    };
    const timer = often ? setInterval(look, OFTEN_MS) : undefined;
    document.addEventListener("visibilitychange", look);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", look);
    };
  }, [often, router]);
  return null;
}
