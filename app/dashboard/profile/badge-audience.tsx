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

/** Who sees the badges on Students. It is saved at once. */
export default function BadgeAudience({
  audience,
}: {
  audience: ProfileVisibility;
}) {
  // Until they choose, it follows the setting of the profile.
  const [chosen, setChosen] = useState<ProfileVisibility | null>(null);
  const action = useScheduleAction();
  return (
    <>
      <Choice
        label="Who can see your badges"
        value={chosen ?? audience}
        options={PROFILE_VISIBILITIES.map(
          (option) => [option, audienceLabels[option]] as const,
        )}
        onChange={async (next) => {
          setChosen(next as ProfileVisibility);
          if (!(await action.run(() => shareBadges(next)))) setChosen(chosen);
        }}
        className="text-muted-foreground hover:text-ink border-0 px-0"
      />
      <ActionError error={action.error} className="basis-full" />
    </>
  );
}
