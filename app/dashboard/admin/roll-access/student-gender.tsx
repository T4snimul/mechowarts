"use client";

import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import Choice from "@/components/shared/choice";
import { GENDERS, genderNames, type Gender } from "@/lib/gender";
import { setStudentGender } from "@/lib/student-profile-actions";

/** Lets the administrator put a wrong gender right. */
export default function StudentGender({
  roll,
  gender,
}: {
  roll: string;
  gender: Gender | null;
}) {
  const action = useScheduleAction();
  return (
    <div className="grid gap-2">
      <p className="text-base font-semibold">Gender</p>
      <Choice
        label="Gender"
        placeholder="Not known yet"
        value={gender ?? "unknown"}
        disabled={action.pending}
        options={GENDERS.map((one) => [one, genderNames[one]] as const)}
        onChange={(next) =>
          next !== gender &&
          void action.run(() => setStudentGender({ roll, gender: next }))
        }
        className="w-full"
      />
      <p className="text-muted-foreground text-sm">
        It decides whose profile pictures this student sees.
      </p>
      <ActionError error={action.error} />
    </div>
  );
}
