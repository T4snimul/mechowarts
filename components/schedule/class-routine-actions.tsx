"use client";
import { useMemo, useState } from "react";
import { Check, Plus, Send } from "lucide-react";
import { NoteActions, ToolbarActions } from "@/components/shared/toolbar";
import { Button } from "@/components/ui/button";
import { publishSectionAction } from "@/lib/schedule/actions";
import { calendarFinals } from "@/lib/schedule/calendar";
import { calendarGrid, type CalendarShown } from "@/lib/schedule/calendar-grid";
import { savedTest } from "@/lib/schedule/class-tests";
import type {
  SemesterData,
  Vacation,
  RoutineGridEntry,
  ScheduleDayName,
} from "@/lib/schedule/types";
import {
  weekStartFor,
  dayNameForDate,
  isSchoolDay,
} from "@/lib/schedule/dates";
import CalendarSubmissions from "./calendar-submissions";
import RoutineGrid from "./routine-grid";
import ActionError from "./action-error";
import RoutineEntryDialog from "./routine-entry-dialog";
import SaveBar from "./save-bar";
import { useScheduleAction } from "./use-schedule-action";
import { useScheduleDraft, useScheduleEdit } from "./use-schedule-draft";

export default function ClassRoutineActions({
  data: saved,
  shown,
}: {
  data: SemesterData;
  shown: CalendarShown;
}) {
  const [editor, setEditor] = useState<{
    vacation?: Vacation;
    originalStart?: string;
    entry?: RoutineGridEntry;
    day?: ScheduleDayName;
    firstPeriod?: number;
    from?: HTMLElement | null;
  } | null>(null);
  const draft = useScheduleDraft(saved);
  const { data } = draft;
  const { semester } = data;
  const { grid } = useMemo(
    () =>
      calendarGrid({ ...data, finalExams: calendarFinals(data, true) }, shown),
    [data, shown],
  );
  const action = useScheduleAction(String(semester.version));
  const edit = useScheduleEdit(data);
  const [published, setPublished] = useState(false);
  const unsaved = draft.unsaved.length > 0;
  function manageSubmissions(target: RoutineGridEntry | string) {
    return <CalendarSubmissions data={data} shown={shown} target={target} />;
  }
  function restore({ cancelled: id }: RoutineGridEntry) {
    const test = data.classTests.find((test) => test.id === id);
    if (test)
      edit.run("saveTest", {
        ...savedTest(test),
        state: "confirmed",
        cancellationNotice: null,
      });
    else edit.run("undoDayChange", { id: id! });
  }
  return (
    <div className="flex h-full min-h-0 flex-col">
      <NoteActions>
        {!semester.routinePublishedAt && !published && (
          <Button
            variant="outline"
            disabled={action.pending || unsaved}
            title={unsaved ? "Save your changes first" : undefined}
            onClick={() =>
              action.run(
                () =>
                  publishSectionAction({
                    semesterId: semester.id,
                    seriesCode: semester.seriesCode,
                    section: "routine",
                    expectedVersion: semester.version,
                  }),
                () => setPublished(true),
              )
            }
          >
            <Send aria-hidden />
            Publish timetable
          </Button>
        )}
      </NoteActions>
      <ToolbarActions>
        {published && (
          <p
            role="status"
            className="flex items-center gap-1.5 text-sm max-xl:sr-only"
          >
            <Check aria-hidden className="text-action size-4" />
            Published
          </p>
        )}
        <Button
          aria-label="Add entry"
          className="max-xl:w-11 max-xl:px-0"
          onClick={() => {
            const day = dayNameForDate(grid.date);
            setEditor({ day: isSchoolDay(day) ? day : undefined });
          }}
        >
          <Plus aria-hidden />
          <span className="max-xl:hidden">Add entry</span>
        </Button>
      </ToolbarActions>
      <ActionError error={edit.error ?? action.error} />
      <div className="min-h-0 flex-1">
        <RoutineGrid
          {...grid}
          now={shown.now}
          manageSubmissions={unsaved ? undefined : manageSubmissions}
          onVacation={(vacation, originalStart) =>
            setEditor({ vacation, originalStart })
          }
          onEdit={(entry, from) =>
            setEditor({
              entry,
              day: entry.day,
              firstPeriod: entry.firstPeriod || undefined,
              from,
            })
          }
          onRestore={restore}
          onAdd={(day, firstPeriod) => setEditor({ day, firstPeriod })}
        />
      </div>
      <SaveBar semester={semester} draft={draft} />
      {editor && (
        <RoutineEntryDialog
          data={data}
          initial={editor}
          submissions={
            editor.entry &&
            !editor.entry.cancelled &&
            (unsaved ? (
              <p className="text-muted-foreground text-sm">
                Save or discard timetable changes before managing submissions.
              </p>
            ) : (
              manageSubmissions(editor.entry)
            ))
          }
          courseHref={
            editor.entry && grid.courseInfo[editor.entry.courseId]?.href
          }
          weekStart={
            editor.entry ? weekStartFor(editor.entry.date) : grid.weekStart
          }
          close={() => setEditor(null)}
        />
      )}
    </div>
  );
}
