"use client";

import { Check, UserCheck, UserPlus, UserRoundX, X } from "lucide-react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import ConfirmAction from "@/components/shared/confirm-action";
import { Button } from "@/components/ui/button";
import { changeFriend } from "@/lib/friends/actions";
import type { FriendChange, FriendState } from "@/lib/friends/rules";

/** Asks a student of another series to be friends, or answers them. */
export default function FriendButton({
  roll,
  name,
  state,
}: {
  roll: string;
  name: string;
  state: FriendState;
}) {
  const action = useScheduleAction(state);
  const change = (change: FriendChange) =>
    void action.run(() => changeFriend({ roll, change }));
  const button = (
    label: string,
    to: FriendChange,
    icon: React.ReactNode,
    say: string,
  ) => (
    <Button
      variant="outline"
      disabled={action.pending}
      aria-label={say}
      onClick={() => change(to)}
    >
      {icon}
      {label}
    </Button>
  );
  return (
    <>
      {state === "none" &&
        button(
          "Add friend",
          "add",
          <UserPlus aria-hidden />,
          `Add friend, ${name}`,
        )}
      {state === "sent" &&
        button(
          "Cancel request",
          "cancel",
          <X aria-hidden />,
          `Cancel request to ${name}`,
        )}
      {state === "received" && (
        <>
          {button(
            "Accept",
            "accept",
            <Check aria-hidden />,
            `Accept ${name} as a friend`,
          )}
          {button(
            "Decline",
            "decline",
            <UserRoundX aria-hidden />,
            `Decline ${name}`,
          )}
        </>
      )}
      {state === "friends" && (
        <ConfirmAction
          title={`Remove ${name} from your friends?`}
          description="They are not told. You can ask them again later."
          confirm="Remove friend"
          onConfirm={() => change("remove")}
        >
          <Button
            variant="ghost"
            disabled={action.pending}
            className="text-action"
            aria-label={`Friends with ${name}. Remove`}
          >
            <UserCheck aria-hidden />
            Friends
          </Button>
        </ConfirmAction>
      )}
      <ActionError error={action.error} className="w-full" />
    </>
  );
}
