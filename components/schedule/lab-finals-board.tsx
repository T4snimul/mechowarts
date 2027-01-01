"use client";

import { useMemo, useState } from "react";
import Block from "@/components/shared/block";
import CoursePart, { hueOf } from "@/components/shared/course-part";
import EmptyNote from "@/components/shared/empty-note";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import {
  formatDateLabel,
  formatShortDate,
  formatTime12,
  periodLabel,
} from "@/lib/schedule/dates";
import { labLabels } from "@/lib/schedule/groups";
import { listed } from "@/lib/schedule/names";
import {
  labGroups,
  labFinalIssue,
  labFinalOptions,
} from "@/lib/schedule/lab-finals";
import { finalSlot, holdsFinal } from "@/lib/schedule/routine";
import { semesterDays, EXAM_HOURS } from "@/lib/schedule/semester-rules";
import type { LabFinals, LabViva, SemesterData } from "@/lib/schedule/types";
import ActionError from "./action-error";
import CalendarEntryLink from "./calendar-entry-link";
import TeacherNames from "./teacher-names";
import { useScheduleEdit } from "./use-schedule-draft";
import { cn } from "@/lib/utils";

/** "Week 5", or the day of a lab that was moved out of the teaching weeks. */
const weekName = ({ week, date }: { week: number; date: string }) =>
  week ? "Week " + week : formatShortDate(date);

const blank: LabViva = { date: "", first: "", second: "", room: "" };

/** What was chosen while it is not complete, such as a viva without a room. */
type Draft = { finals: LabFinals["finals"]; viva: LabViva };

export default function LabFinalsBoard({
  data,
  editable,
}: {
  data: SemesterData;
  editable: boolean;
}) {
  const { semester } = data;
  const options = useMemo(() => labFinalOptions(data), [data]);
  const { rows, earliestViva, leftOut } = options;
  const saved = semester.labFinals;
  const [draft, setDraft] = useState<Draft>();
  const { finals, viva } = draft ?? {
    finals:
      saved?.finals.filter((f) =>
        rows.some((r) => r.course.id === f.courseId && r.group === f.group),
      ) ?? [],
    viva: saved?.viva ?? blank,
  };
  const action = useScheduleEdit(data);
  const planOf = ({ finals, viva }: Draft) => ({
    finals,
    viva: Object.values(viva).some(Boolean) ? viva : null,
  });
  const change = (part: Partial<Draft>) => {
    const next = { finals, viva, ...part };
    const plan = planOf(next);
    const done =
      !labFinalIssue(options, plan) &&
      action.run("saveLabFinals", { plan }, undefined, (last) =>
        // Typing the room of the viva is one change, not one for each letter.
        Boolean(
          !part.finals &&
          last?.type === "saveLabFinals" &&
          last.input.plan.viva,
        ),
      );
    setDraft(done ? undefined : next);
  };
  const plan = planOf({ finals, viva });
  const issue = labFinalIssue(options, plan);
  const complete =
    rows.length === finals.length &&
    !labFinalIssue(options, { finals, viva: null });
  const ready = complete && !!earliestViva;
  if (!rows.length)
    return (
      <div className="sheet">
        {leftOut.length ? (
          <EmptyNote title="No lab has a class yet">
            {editable
              ? "Add the labs to the timetable first. Then you can choose the week of each final."
              : "The lab finals show up here when the labs are on the timetable."}
          </EmptyNote>
        ) : (
          <EmptyNote title="No labs this semester">
            The other exams are on the tabs beside this one.
          </EmptyNote>
        )}
      </div>
    );
  function update(field: keyof LabViva, value: string) {
    change({ viva: { ...viva, [field]: value } });
  }
  return (
    <div className="stack text-base">
      <div
        data-guide="lab-finals"
        className="border-line bg-sheet overflow-hidden rounded-xl border"
      >
        <div className="border-ink text-muted-foreground grid grid-cols-2 border-b text-sm sm:grid-cols-3">
          <span className="hidden px-5 py-2.5 sm:block">Lab</span>
          {labGroups.map((group) => (
            <span className="px-5 py-2.5 sm:border-l" key={group}>
              {labLabels[group]}
            </span>
          ))}
        </div>
        {data.courses
          .filter((c) => rows.some((row) => row.course.id === c.id))
          .map((course) => (
            <div
              key={course.id}
              className="grid grid-cols-2 border-b last:border-b-0 sm:grid-cols-3"
            >
              <div className="col-span-2 flex items-start gap-3 px-5 py-3.5 sm:col-span-1">
                <CoursePart code={course.code} lab />
                <div className="min-w-0">
                  <strong className="block leading-snug font-semibold">
                    {course.title}
                  </strong>
                  <span className="text-muted-foreground block text-sm">
                    {course.code}
                  </span>
                  <TeacherNames
                    teachers={course.teachers}
                    className="text-muted-foreground mt-1 text-sm"
                  />
                </div>
              </div>
              {rows
                .filter((r) => r.course.id === course.id)
                .map(({ group, choices }) => {
                  const current = finals.find(
                    (f) => f.courseId === course.id && f.group === group,
                  );
                  const slot =
                    current && choices.find((e) => holdsFinal(e, current));
                  return (
                    <div
                      key={group}
                      {...hueOf(course.code)}
                      className="flex min-w-0 flex-col p-1 sm:border-l"
                    >
                      <div
                        className={cn(
                          "flex min-w-0 flex-1 flex-col gap-1 rounded-sm px-3.5 py-2.5",
                          slot
                            ? "border-hue bg-tint hatch-end border-l-[5px]"
                            : !editable && "border-hue border border-dashed",
                        )}
                      >
                        {editable ? (
                          <Select
                            value={slot ? finalSlot(slot) : "none"}
                            disabled={!choices.length && !current}
                            onValueChange={(key) => {
                              const next = finals.filter((f) => f !== current);
                              if (key !== "none")
                                next.push({
                                  courseId: course.id,
                                  group,
                                  slot: key,
                                });
                              change({ finals: next });
                            }}
                          >
                            <SelectTrigger
                              className="w-full"
                              aria-label={
                                course.code +
                                " " +
                                labLabels[group] +
                                " final week"
                              }
                            >
                              <SelectValue>
                                {slot
                                  ? weekName(slot)
                                  : choices.length
                                    ? "Choose week"
                                    : "No class yet"}
                              </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="none">Unscheduled</SelectItem>
                              {choices.map((e) => (
                                <SelectItem key={e.key} value={finalSlot(e)}>
                                  {[
                                    e.week && "Week " + e.week,
                                    formatShortDate(e.date),
                                    periodLabel(e.firstPeriod, e.periodCount),
                                    e.room,
                                  ]
                                    .filter(Boolean)
                                    .join(" · ")}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : (
                          <span
                            className={cn(
                              slot
                                ? "font-semibold"
                                : "text-muted-foreground text-sm",
                            )}
                          >
                            {slot ? weekName(slot) : "No week yet"}
                          </span>
                        )}
                        {slot ? (
                          <>
                            <span className="text-muted-foreground text-sm">
                              {formatDateLabel(slot.date)} ·{" "}
                              {periodLabel(slot.firstPeriod, slot.periodCount)}{" "}
                              · {slot.room}
                            </span>
                            <CalendarEntryLink
                              data={data}
                              entry={{
                                examDate: slot.date,
                                courseId: course.id,
                              }}
                            />
                          </>
                        ) : current && editable ? (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              change({
                                finals: finals.filter((f) => f !== current),
                              })
                            }
                          >
                            Clear unavailable slot
                          </Button>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
            </div>
          ))}
        {leftOut.length > 0 && (
          <p className="text-muted-foreground px-5 py-3 text-sm">
            {listed(leftOut.map(({ code }) => code))}{" "}
            {leftOut.length === 1 ? "has" : "have"} no class in the timetable,
            so {leftOut.length === 1 ? "it is" : "they are"} left out here.
          </p>
        )}
      </div>
      <Block title="Viva for all labs">
        <div className="grid gap-3">
          {editable ? (
            <>
              <p className="text-muted-foreground text-sm">
                {ready
                  ? "Earliest date · " + formatDateLabel(earliestViva)
                  : "Schedule all lab finals for both groups to choose a viva date."}
              </p>
              <fieldset
                disabled={!ready && !plan.viva}
                className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
              >
                <label className="grid min-w-0 gap-1.5">
                  Viva date
                  <Input
                    type="date"
                    min={earliestViva ?? undefined}
                    max={semesterDays(data).max}
                    value={viva.date}
                    onChange={(e) => update("date", e.target.value)}
                  />
                </label>
                {labGroups.map((group) => (
                  <label className="grid min-w-0 gap-1.5" key={group}>
                    {labLabels[group]} start time
                    <Input
                      type="time"
                      {...EXAM_HOURS}
                      value={viva[group]}
                      onChange={(e) => update(group, e.target.value)}
                    />
                  </label>
                ))}
                <label className="grid min-w-0 gap-1.5">
                  Room
                  <Input
                    maxLength={80}
                    value={viva.room}
                    onChange={(e) => update("room", e.target.value)}
                  />
                </label>
              </fieldset>
              {plan.viva && (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => change({ viva: blank })}
                >
                  Clear viva
                </Button>
              )}
            </>
          ) : plan.viva && !issue ? (
            <div className="bg-warning-surface flex flex-wrap gap-x-5 gap-y-1 rounded-md px-4 py-3">
              <strong>{formatDateLabel(viva.date)}</strong>
              {labGroups.map((group) => (
                <span key={group}>
                  {labLabels[group]} · {formatTime12(viva[group])}
                </span>
              ))}
              <span>{viva.room}</span>
            </div>
          ) : (
            <p className="text-muted-foreground">The viva has no date yet.</p>
          )}
          {plan.viva && !issue && (
            <div>
              <CalendarEntryLink data={data} entry={{ examDate: viva.date }} />
            </div>
          )}
        </div>
      </Block>
      {editable && (issue || action.error) && (
        <footer className="sheet">
          <ActionError error={issue ? { message: issue } : action.error} />
        </footer>
      )}
    </div>
  );
}
