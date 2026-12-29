"use client";

import { Undo2 } from "lucide-react";

import ConfirmAction from "@/components/shared/confirm-action";
import { Button } from "@/components/ui/button";
import { saveScheduleAction } from "@/lib/schedule/actions";
import { discardEdits, markSaved, undoEdits } from "@/lib/schedule/draft";
import { counted } from "@/lib/schedule/names";
import type { SemesterOption } from "@/lib/schedule/types";
import ActionError from "./action-error";
import { useScheduleAction } from "./use-schedule-action";
import type { useScheduleDraft } from "./use-schedule-draft";

/**
 * Saves everything that was changed in the calendar, the timetable, the class
 * tests and the exams of a semester, in one request.
 */
export default function SaveBar({
  semester,
  draft: { unsaved, problems, version },
}: {
  semester: Pick<SemesterOption, "id" | "seriesCode">;
  draft: Pick<
    ReturnType<typeof useScheduleDraft>,
    "unsaved" | "problems" | "version"
  >;
}) {
  const last = unsaved.at(-1)?.id;
  const action = useScheduleAction(last);
  if (!last) return null;
  const changes = counted(unsaved.length, "unsaved change");
  const save = () =>
    void action.run(
      () =>
        saveScheduleAction({
          semesterId: semester.id,
          seriesCode: semester.seriesCode,
          expectedVersion: version,
          edits: unsaved,
        }),
      (saved) => markSaved(semester.id, saved?.version ?? version, last),
    );
  return (
    <section
      aria-label="Unsaved changes"
      data-bottom-bar
      className="border-line bg-card flex shrink-0 flex-col gap-2 border-t px-4.5 py-2 lg:px-7.5"
    >
      {problems.length > 0 && (
        <div role="alert" className="flex flex-wrap items-center gap-2 text-sm">
          <p className="text-danger min-w-0 flex-1 max-sm:basis-full">
            {problems.length === 1
              ? "One change does not fit any more. "
              : `${problems.length} changes do not fit any more. `}
            {[...new Set(problems.map(({ message }) => message))].join(" ")}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              undoEdits(
                semester.id,
                problems.map(({ id }) => id),
              )
            }
          >
            Leave {problems.length === 1 ? "it" : "them"} out
          </Button>
        </div>
      )}
      <ActionError error={action.error} />
      <div className="flex flex-wrap items-center gap-2">
        <p role="status" className="mr-auto text-sm">
          <span className="font-semibold">{changes}</span>{" "}
          <span className="text-muted-foreground max-sm:hidden">
            Only you see {unsaved.length === 1 ? "it" : "them"} until you save.
          </span>
        </p>
        <Button
          variant="ghost"
          disabled={action.pending}
          aria-label="Undo the last change"
          onClick={() => undoEdits(semester.id)}
        >
          <Undo2 aria-hidden />
          <span className="max-sm:hidden">Undo</span>
        </Button>
        <ConfirmAction
          title={`Discard ${changes}?`}
          description="The schedule goes back to how it was last saved."
          confirm="Discard"
          keep="Keep them"
          onConfirm={() => discardEdits(semester.id)}
        >
          <Button
            variant="ghost"
            className="text-danger"
            disabled={action.pending}
          >
            Discard
          </Button>
        </ConfirmAction>
        <Button disabled={action.pending || problems.length > 0} onClick={save}>
          {action.pending ? "Saving…" : "Save changes"}
        </Button>
      </div>
    </section>
  );
}
