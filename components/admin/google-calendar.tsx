"use client";

import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import Block from "@/components/shared/block";
import ConfirmAction from "@/components/shared/confirm-action";
import { Button } from "@/components/ui/button";
import { turnOnGoogleCalendar } from "@/lib/google-calendar/actions";
import { counted } from "@/lib/schedule/names";

const problems: Record<string, string> = {
  key: "Google does not accept the app’s key any more. Somebody with the Mechowarts Google account has to connect it again.",
  limit: "Google allows no more changes for now. It is tried again in an hour.",
};

/** Turns the Google calendars of a series on, and says how they are doing. */
export default function GoogleCalendar({
  seriesCode,
  status,
}: {
  seriesCode: string;
  status: {
    on: boolean;
    /** In words, or nothing when Google does not have both halves yet. */
    synced: string | false;
    problem: string | null;
    people: number;
    limited: number;
  };
}) {
  const action = useScheduleAction();
  const { on, synced, problem, people, limited } = status;
  return (
    <Block title="Google Calendar" guide="google-calendar">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        {on ? (
          <>
            <p className="max-w-prose text-base">
              {people
                ? `${counted(people, "student")} added an address.`
                : "On, but no student has added an address yet. It is in the settings of their profile."}{" "}
              {synced
                ? `Google was last changed on ${synced}.`
                : "The calendars are being made."}
            </p>
            {problem && (
              <p className="text-destructive max-w-prose text-base">
                {problems[problem] ??
                  "Google did not answer. It is tried again by itself."}
              </p>
            )}
            {!!limited && (
              <p className="text-muted-foreground max-w-prose text-base">
                {counted(limited, "student")} still can’t open it, because
                Google limits how many are added at a time. It goes on by
                itself.
              </p>
            )}
          </>
        ) : (
          <>
            <p className="text-muted-foreground max-w-prose text-base">
              Students of this series can’t add their classes and exams to
              Google Calendar yet.
            </p>
            <ActionError error={action.error} />
            <ConfirmAction
              title={`Turn on Google Calendar for ${seriesCode} Series?`}
              description="The app makes one calendar for each half and keeps it up to date. Students then find it in the settings of their profile. It can’t be turned off here."
              confirm="Turn on"
              tone="default"
              onConfirm={() =>
                void action.run(() => turnOnGoogleCalendar(seriesCode))
              }
            >
              <Button type="button" variant="outline" disabled={action.pending}>
                {action.pending ? "Turning on…" : "Turn on Google Calendar"}
              </Button>
            </ConfirmAction>
          </>
        )}
      </div>
    </Block>
  );
}
