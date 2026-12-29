"use client";

import { useState } from "react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import Choice from "@/components/shared/choice";
import { shareBadges } from "@/lib/badges/actions";
import {
  audienceLabels,
  PROFILE_VISIBILITIES,
  type ProfileVisibility,
} from "@/lib/student-profile";

/** Who sees the badges on People. It is saved at once. */
export default function BadgeAudience({
  audience,
}: {
  audience: ProfileVisibility;
}) {
  const [shown, setShown] = useState(audience);
  const action = useScheduleAction();
  return (
    <>
      <Choice
        label="Who can see your badges"
        value={shown}
        options={PROFILE_VISIBILITIES.map(
          (option) => [option, audienceLabels[option]] as const,
        )}
        onChange={async (next) => {
          setShown(next as ProfileVisibility);
          if (!(await action.run(() => shareBadges(next)))) setShown(shown);
        }}
        className="text-muted-foreground hover:text-ink border-0 px-0"
      />
      <ActionError error={action.error} className="basis-full" />
    </>
  );
}
