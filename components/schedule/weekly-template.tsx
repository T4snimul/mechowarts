"use client";

import CalendarEntryLink from "./calendar-entry-link";

import { Fragment, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogHeader,
  DialogDescription,
} from "@/components/ui/dialog";
import { NoteActions } from "@/components/shared/toolbar";
import CoursePart, { hueOf } from "@/components/shared/course-part";
import { Button } from "@/components/ui/button";
import { CourseSlot } from "./empty-slot";
import { routineEntryStyle } from "./routine-entry-style";
import {
  LAB_STARTS,
  LAB_PERIODS,
  labsBeside,
  timetableIssue,
  waitsForGroup,
  weeklySlotAvailable,
} from "@/lib/schedule/timetable";
import { publishSectionAction } from "@/lib/schedule/actions";
import { useUnsaved } from "@/lib/schedule/draft";
import ActionError from "./action-error";
import { useScheduleAction } from "./use-schedule-action";
import { useScheduleEdit } from "./use-schedule-draft";
import { GripVertical, Send } from "lucide-react";
import { PERIOD_SLOTS } from "@/constants";
import {
  SCHOOL_DAYS,
  weekStartFor,
  formatTime12,
  periodStartTime,
} from "@/lib/schedule/dates";
import { alternatingLab, labLabels } from "@/lib/schedule/groups";
import { weeklyTemplateEntries } from "@/lib/schedule/routine";
import { namedTeachers, shortName } from "@/lib/schedule/teachers";
import type {
  RoutineGridEntry,
  ScheduleDayName,
  SemesterData,
} from "@/lib/schedule/types";
import { cn } from "@/lib/utils";
import TeacherNames from "./teacher-names";
import RoutineEntryDialog from "./routine-entry-dialog";

const periods = PERIOD_SLOTS.filter((slot) => slot.period > 0);
const columns = "grid grid-cols-[3.25rem_repeat(9,minmax(7.25rem,1fr))]";

/** The first period, and those after the break and the lunch. */
const beginsBlock = (period: number) => period % 3 === 1;

export default function WeeklyTemplate({
  data,
  editable,
  list = false,
}: {
  data: SemesterData;
  editable: boolean;
  list?: boolean;
}) {
  const [editor, setEditor] = useState<{
    day: ScheduleDayName;
    firstPeriod: number;
    entry?: RoutineGridEntry;
    courseId?: string;
    labGroup?: "first" | "second";
  } | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const action = useScheduleAction(String(data.semester.version));
  const edit = useScheduleEdit(data);
  const unsaved = useUnsaved(data.semester.id) > 0;
  const [drag, setDrag] = useState<RoutineGridEntry | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const entries = weeklyTemplateEntries(data);
  const courses = new Map(data.courses.map((course) => [course.id, course]));
  const teachersOf = (entry: RoutineGridEntry) =>
    namedTeachers(entry.teacherNames, courses.get(entry.courseId)?.teachers);
  const available = data.courses.filter((course) =>
    weeklySlotAvailable(course, data.weeklyMeetings),
  );
  const waiting = data.courses
    .filter((course) => waitsForGroup(course, data.weeklyMeetings))
    .map(
      ({ code }) =>
        `${code} needs a group for its first class. Then it can have a second one.`,
    );
  function endDrag() {
    setDrag(null);
    setOver(null);
  }
  function move(day: ScheduleDayName, firstPeriod: number) {
    endDrag();
    if (
      !editable ||
      !drag ||
      (drag.kind === "lab" && !LAB_STARTS.includes(firstPeriod)) ||
      (drag.day === day && drag.firstPeriod === firstPeriod)
    )
      return;
    const meeting = data.weeklyMeetings.find(
      (item) => item.id === drag.weeklyMeetingId,
    );
    if (!meeting) return;
    edit.run("saveMeeting", {
      ...meeting,
      periodCount: drag.kind === "lab" ? LAB_PERIODS : meeting.periodCount,
      day,
      firstPeriod,
    });
  }
  function touchTarget(x: number, y: number) {
    return document
      .elementFromPoint(x, y)
      ?.closest<HTMLElement>("[data-drop-slot]")?.dataset.dropSlot;
  }
  function publish() {
    const issue = timetableIssue(data);
    if (issue) return action.setError({ message: issue });
    void action.run(() =>
      publishSectionAction({
        semesterId: data.semester.id,
        seriesCode: data.semester.seriesCode,
        section: "routine",
        expectedVersion: data.semester.version,
      }),
    );
  }
  const selected = editor?.entry;
  const selectedMeeting = data.weeklyMeetings.find(
    (m) => m.id === selected?.weeklyMeetingId,
  );
  return (
    <>
      {editable && !data.semester.routinePublishedAt && (
        <NoteActions>
          <Button
            disabled={action.pending || unsaved}
            title={unsaved ? "Save your changes first" : undefined}
            onClick={publish}
          >
            <Send aria-hidden />
            Publish timetable
          </Button>
        </NoteActions>
      )}
      <ActionError error={edit.error ?? action.error} />
      {list ? (
        <div className="stack">
          {SCHOOL_DAYS.map((day) => {
            const classes = entries
              .filter((entry) => entry.day === day)
              .sort((a, b) => a.firstPeriod - b.firstPeriod);
            return (
              <section key={day} className="sheet">
                <h2 className="text-section mb-2">{day}</h2>
                {!classes.length ? (
                  <p className="text-muted-foreground text-sm">No classes.</p>
                ) : (
                  <ul className="divide-line divide-y">
                    {classes.map((entry) => (
                      <li key={entry.key}>
                        <button
                          className="group flex w-full items-start gap-4 py-3 text-left text-base"
                          onClick={(event) => {
                            trigger.current = event.currentTarget;
                            setEditor({
                              day,
                              firstPeriod: entry.firstPeriod,
                              entry,
                            });
                          }}
                        >
                          <span className="text-muted-foreground w-17 shrink-0 text-sm leading-6 font-normal tabular-nums">
                            {formatTime12(periodStartTime(entry.firstPeriod))}
                          </span>
                          <CoursePart
                            code={entry.courseCode}
                            lab={entry.kind === "lab"}
                          />
                          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                            <span className="font-semibold group-hover:underline">
                              {entry.courseTitle}
                            </span>
                            <span className="text-muted-foreground text-sm leading-relaxed">
                              {[
                                entry.courseCode,
                                entry.room,
                                entry.labGroup && labLabels[entry.labGroup],
                                alternatingLab(courses.get(entry.courseId)) &&
                                  "Alternates weekly",
                              ]
                                .filter(Boolean)
                                .join(" · ")}
                            </span>
                            <TeacherNames
                              teachers={teachersOf(entry)}
                              className="text-muted-foreground text-sm"
                            />
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      ) : (
        <div
          role="table"
          aria-label="Timetable"
          className="border-ink bg-sheet overflow-x-auto rounded-xl border text-sm"
        >
          <div className="relative flex min-w-[68.5rem] flex-col">
            {/* The break and the lunch. */}
            {[3, 6].map((after) => (
              <span
                key={after}
                aria-hidden
                className="bg-page absolute inset-y-0 z-[1] w-2.5 -translate-x-1/2 [--days:3.25rem]"
                style={{
                  left: `calc(var(--days) + (100% - var(--days)) * ${after} / 9)`,
                }}
              />
            ))}
            <div
              role="row"
              className={cn(columns, "border-ink border-b text-left")}
            >
              <div
                role="columnheader"
                className="bg-sheet text-muted-foreground sticky left-0 z-10 px-2.5 py-2 text-sm"
              >
                Day
              </div>
              {periods.map((slot) => (
                <div
                  role="columnheader"
                  key={slot.period}
                  className={cn(
                    "px-3 py-2",
                    beginsBlock(slot.period) && "pl-4",
                  )}
                >
                  <span className="tabular-nums">
                    {formatTime12(slot.time).replace(/ [AP]M$/, "")}
                  </span>{" "}
                  <span className="text-muted-foreground">{slot.label}</span>
                </div>
              ))}
            </div>
            {SCHOOL_DAYS.map((day) => (
              <div
                role="row"
                key={day}
                className={cn(
                  columns,
                  "relative min-h-22 grid-flow-row-dense border-b last:border-0",
                )}
              >
                <div
                  role="rowheader"
                  className="bg-sheet sticky left-0 z-10 row-start-1 px-2.5 py-2.5 font-semibold"
                >
                  {day}
                </div>
                <div className="relative col-span-9 col-start-2 row-start-1 flex flex-col">
                  <div className="absolute inset-0 grid grid-cols-9">
                    {periods.map((slot) => {
                      const occupying = entries.filter(
                        (e) =>
                          e.day === day &&
                          e.firstPeriod <= slot.period &&
                          slot.period < e.firstPeriod + e.periodCount,
                      );
                      const labFits =
                        LAB_STARTS.includes(slot.period) &&
                        !entries.some(
                          (e) =>
                            e.day === day &&
                            e.firstPeriod < slot.period + LAB_PERIODS &&
                            e.firstPeriod + e.periodCount > slot.period,
                        );
                      return (
                        <div className="relative" key={slot.period}>
                          {editable && !occupying.length && (
                            <CourseSlot
                              courses={available.filter(
                                (c) => c.type !== "lab" || labFits,
                              )}
                              missing={labFits ? waiting : []}
                              label={
                                "Add class or lab " + day + " " + slot.label
                              }
                              onChoose={(course) =>
                                setEditor({
                                  day,
                                  firstPeriod: slot.period,
                                  courseId: course.id,
                                })
                              }
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <div className="pointer-events-none relative z-[2] grid flex-1 grid-flow-row-dense grid-cols-9 grid-rows-[auto_auto]">
                    {entries
                      .filter((entry) => entry.day === day)
                      .flatMap((entry) => {
                        const meeting = data.weeklyMeetings.find(
                          (m) => m.id === entry.weeklyMeetingId,
                        );
                        const beside =
                          editable && meeting && labsBeside(meeting, data);
                        const group =
                          entry.labGroup && labLabels[entry.labGroup];
                        const course = courses.get(entry.courseId);
                        const alternating = alternatingLab(course);
                        const parallel =
                          entry.kind === "lab" &&
                          entries.some(
                            (other) =>
                              other.key !== entry.key &&
                              other.day === day &&
                              other.firstPeriod === entry.firstPeriod,
                          );
                        const assigned = [
                          entry.teacherAssignmentId,
                          entry.secondTeacherAssignmentId,
                        ].filter(Boolean);
                        const style = cn(
                          routineEntryStyle,
                          "pointer-events-auto pr-1 pl-1.5",
                          entry.kind === "lab" && "hatch-end",
                        );
                        const content = (
                          <>
                            <span
                              title={entry.courseTitle}
                              className="line-clamp-2 max-w-full font-semibold wrap-anywhere hyphens-auto"
                            >
                              {entry.courseTitle}
                            </span>
                            <span className="text-muted-foreground max-w-full">
                              <span className="whitespace-nowrap">
                                {entry.courseCode}
                                {entry.room && ","}
                              </span>{" "}
                              <span className="whitespace-nowrap">
                                {entry.room}
                              </span>
                            </span>
                            <span className="text-muted-foreground max-w-full truncate">
                              {assigned.map((id, i) => {
                                const teacher = course?.teachers.find(
                                  (t) => t.id === id,
                                );
                                const name =
                                  teacher?.teacherName ?? "Teacher not set";
                                const short = teacher && shortName(teacher);
                                return (
                                  <Fragment key={id}>
                                    {i > 0 && ", "}
                                    <span title={name}>{short ?? name}</span>
                                  </Fragment>
                                );
                              })}
                            </span>
                            <span className="text-muted-foreground max-w-full truncate empty:hidden">
                              {[
                                group,
                                alternating && "Even weeks",
                                group &&
                                  course?.labSwitchAfterWeek &&
                                  "Swap after week " +
                                    course.labSwitchAfterWeek,
                              ]
                                .filter(Boolean)
                                .join(" · ")}
                            </span>
                          </>
                        );
                        const place = {
                          gridColumn:
                            entry.firstPeriod + " / span " + entry.periodCount,
                        };
                        return [
                          <div
                            key={entry.key}
                            role="cell"
                            aria-colindex={entry.firstPeriod + 1}
                            aria-colspan={entry.periodCount}
                            style={place}
                            className={cn(
                              "relative flex min-w-0 flex-col p-0.5",
                              beginsBlock(entry.firstPeriod) &&
                                entry.firstPeriod > 1 &&
                                "pl-[7px]",
                              [4, 7].includes(
                                entry.firstPeriod + entry.periodCount,
                              ) && "pr-[7px]",
                              !(parallel || beside) && "row-span-2",
                            )}
                          >
                            <button
                              type="button"
                              {...hueOf(entry.courseCode)}
                              className={cn(
                                style,
                                "relative",
                                editable &&
                                  "cursor-grab active:cursor-grabbing [&>span:nth-child(3)]:pr-5 [&>span:nth-child(4)]:pr-5",
                              )}
                              draggable={editable}
                              onDragStart={(event) => {
                                if (!editable) return;
                                event.dataTransfer.effectAllowed = "move";
                                event.dataTransfer.setData(
                                  "text/plain",
                                  entry.key,
                                );
                                setDrag(entry);
                              }}
                              onDragEnd={endDrag}
                              onClick={(event) => {
                                trigger.current = event.currentTarget;
                                setEditor({
                                  day,
                                  firstPeriod: entry.firstPeriod,
                                  entry,
                                });
                              }}
                            >
                              {content}
                              {editable && (
                                <span
                                  aria-hidden
                                  className="absolute right-0 bottom-0 flex h-11 w-7 touch-none items-end justify-center pb-1.5"
                                  onPointerDown={(event) => {
                                    if (event.pointerType !== "touch") return;
                                    event.currentTarget.setPointerCapture(
                                      event.pointerId,
                                    );
                                    setDrag(entry);
                                  }}
                                  onPointerMove={(event) => {
                                    if (
                                      !event.currentTarget.hasPointerCapture(
                                        event.pointerId,
                                      )
                                    )
                                      return;
                                    setOver(
                                      touchTarget(
                                        event.clientX,
                                        event.clientY,
                                      ) ?? null,
                                    );
                                  }}
                                  onPointerUp={(event) => {
                                    if (
                                      !event.currentTarget.hasPointerCapture(
                                        event.pointerId,
                                      )
                                    )
                                      return;
                                    const slot = touchTarget(
                                      event.clientX,
                                      event.clientY,
                                    );
                                    if (!slot) return endDrag();
                                    const [day, period] = slot.split(":");
                                    move(
                                      day as ScheduleDayName,
                                      Number(period),
                                    );
                                  }}
                                  onPointerCancel={endDrag}
                                  onClick={(event) => event.stopPropagation()}
                                >
                                  <GripVertical className="text-muted-foreground size-4" />
                                </span>
                              )}
                            </button>
                          </div>,
                          beside && (
                            <div
                              key={entry.key + ":beside"}
                              role="cell"
                              style={place}
                              className="pointer-events-auto relative min-h-11"
                            >
                              <CourseSlot
                                courses={beside.labs}
                                label={`Add a lab for ${labLabels[beside.labGroup]} ${day} P${entry.firstPeriod}`}
                                text={`Add for ${labLabels[beside.labGroup]}`}
                                className="border-dash text-muted-foreground inset-x-2.5 inset-y-0.5 h-auto w-auto rounded-sm border border-dashed"
                                onChoose={(course) =>
                                  setEditor({
                                    day,
                                    firstPeriod: entry.firstPeriod,
                                    courseId: course.id,
                                    labGroup: beside.labGroup,
                                  })
                                }
                              />
                            </div>
                          ),
                        ];
                      })}
                  </div>
                  {drag && (
                    <div
                      className="absolute inset-0 grid grid-cols-9"
                      aria-hidden
                    >
                      {periods.map(({ period }) => {
                        if (drag.kind === "lab" && !LAB_STARTS.includes(period))
                          return null;
                        const key = day + ":" + period;
                        return (
                          <div
                            key={period}
                            data-drop-slot={key}
                            className={cn(
                              "border-r border-dashed",
                              drag.kind === "lab" && "col-span-3",
                              over === key &&
                                "bg-primary/15 ring-primary ring-2 ring-inset",
                            )}
                            onDragOver={(event) => {
                              event.preventDefault();
                              event.dataTransfer.dropEffect = "move";
                              setOver(key);
                            }}
                            onDrop={(event) => {
                              event.preventDefault();
                              move(day, period);
                            }}
                          />
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {!editable && selected && selectedMeeting && (
        <Dialog
          open
          onOpenChange={(open) => {
            if (!open) setEditor(null);
          }}
        >
          <DialogContent
            onCloseAutoFocus={(event) => {
              if (trigger.current?.isConnected) {
                event.preventDefault();
                trigger.current.focus();
              }
            }}
          >
            <div className="flex items-start gap-3">
              <CoursePart
                code={selected.courseCode}
                lab={selected.kind === "lab"}
                size="lg"
              />
              <DialogHeader className="min-w-0 gap-1">
                <DialogTitle>{selected.courseTitle}</DialogTitle>
                <DialogDescription>{selected.courseCode}</DialogDescription>
              </DialogHeader>
            </div>
            <dl className="[&>dt]:text-muted-foreground grid grid-cols-[auto_1fr] gap-x-5 gap-y-2.5 text-base">
              {courses.get(selected.courseId)?.credits && (
                <>
                  <dt>Credits</dt>
                  <dd>{Number(courses.get(selected.courseId)?.credits)}</dd>
                </>
              )}
              <dt>Schedule</dt>
              <dd>
                {selected.day} · P{selected.firstPeriod}
                {selected.periodCount > 1 &&
                  "-P" + (selected.firstPeriod + selected.periodCount - 1)}
              </dd>
              <dt>Room</dt>
              <dd>{selected.room}</dd>
              <dt>Teacher</dt>
              <dd>
                <TeacherNames teachers={teachersOf(selected)} />
              </dd>
              {selected.labGroup &&
                courses.get(selected.courseId)?.labSwitchAfterWeek && (
                  <>
                    <dt>Swap after week</dt>
                    <dd>
                      {courses.get(selected.courseId)?.labSwitchAfterWeek}
                    </dd>
                  </>
                )}
              {selectedMeeting.switchWeek && (
                <>
                  <dt>Teachers switch in week</dt>
                  <dd>{selectedMeeting.switchWeek}</dd>
                </>
              )}
              {selected.kind === "lab" && (
                <>
                  <dt>Lab group</dt>
                  <dd>
                    {selected.labGroup
                      ? labLabels[selected.labGroup]
                      : "All rolls"}
                    {alternatingLab(courses.get(selected.courseId)) &&
                      " (even weeks, alternates weekly)"}
                  </dd>
                </>
              )}
            </dl>
            <CalendarEntryLink data={data} entry={selected} />
          </DialogContent>
        </Dialog>
      )}
      {editable && editor && (
        <RoutineEntryDialog
          weeklyOnly
          data={data}
          initial={editor}
          weekStart={weekStartFor(data.semester.firstTeachingDate)}
          close={() => setEditor(null)}
        />
      )}
    </>
  );
}
