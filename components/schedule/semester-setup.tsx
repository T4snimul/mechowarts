"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import Link from "next/link";
import { Check } from "lucide-react";
import { useState } from "react";

import type { DirectoryEntry } from "@/components/admin/teacher-directory";
import AddCourse, { type CatalogCourse } from "./add-course";
import AssignTeacher from "./assign-teacher";
import { CourseFields, readCourseFields, typeNames } from "./course-fields";
import SemesterState from "./semester-state";
import ConfirmAction from "@/components/shared/confirm-action";
import Block from "@/components/shared/block";
import CoursePart from "@/components/shared/course-part";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  addTeacherAction,
  deleteCourseAction,
  deleteTeacherAction,
  updateCourseAction,
  updateSemesterAction,
  updateTeacherAction,
} from "@/lib/schedule/actions";
import { formatDateLabel } from "@/lib/schedule/dates";
import { counted } from "@/lib/schedule/names";
import { firstDayRange, semesterSteps } from "@/lib/schedule/semester-rules";
import { alternatingLab, labLabels, splitLab } from "@/lib/schedule/groups";
import {
  remainingLabGroup,
  timetableGaps,
  waitsForGroup,
} from "@/lib/schedule/timetable";
import type { CourseType, SemesterData } from "@/lib/schedule/types";

import { cn } from "@/lib/utils";
import ActionError from "./action-error";
import TeacherAvatar from "./teacher-avatar";
import TeacherNames from "./teacher-names";
import { useScheduleAction } from "./use-schedule-action";

export default function SemesterSetup({
  directory,
  catalog,
  data,
  current,
  today,
  seriesCode,
  timetable,
}: {
  directory: DirectoryEntry[];
  catalog: CatalogCourse[];
  data: SemesterData;
  /** The semester the series is in, when that is another one. */
  current: SemesterData | null;
  today: string;
  seriesCode: string;
  /** The address of its timetable. */
  timetable: string;
}) {
  const semester = data.semester;
  const archived = semester.state === "archived";

  const [session, setSession] = useState(semester.academicSession);
  const [firstDate, setFirstDate] = useState(semester.firstTeachingDate);
  const [targetWeeks, setTargetWeeks] = useState(
    String(semester.targetTeachingWeeks),
  );

  const [details, setDetails] = useState(false);
  const [added, setAdded] = useState("");
  const [saved, setSaved] = useState(false);
  const action = useScheduleAction(
    JSON.stringify([session, firstDate, targetWeeks, semester.version]),
  );
  const days = firstDayRange(today, current?.semester.firstTeachingDate);

  const saveSemester = async () => {
    setSaved(false);
    const ok = await action.run(() =>
      updateSemesterAction({
        semesterId: semester.id,
        seriesCode,
        academicSession: session,
        firstTeachingDate: firstDate,
        targetTeachingWeeks: Number(targetWeeks),
        expectedVersion: semester.version,
      }),
    );
    if (ok) {
      setSaved(true);
      setDetails(false);
    }
  };

  const draft = semester.state === "draft";
  const steps = semesterSteps(data);
  const next = archived ? undefined : steps.find(({ done }) => !done)?.key;
  const waiting = data.courses.filter((c) => !c.teachers.length).length;
  const open = openSlots(data);
  const said: Record<string, string> = {
    courses: data.courses.length
      ? counted(data.courses.length, "course")
      : "None yet",
    teachers: waiting
      ? waiting + " without a teacher"
      : data.courses.length
        ? "All chosen"
        : "None yet",
    timetable: !data.weeklyMeetings.length
      ? "Empty"
      : open.size
        ? counted(open.size, "course") + " open"
        : steps[2].done
          ? "Complete"
          : "Classes overlap",
    publish: semester.routinePublishedAt ? "Students see it" : "Not published",
    start: draft ? "Still a draft" : "It is the current one",
  };
  const controls = (
    <div data-guide="semester" className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-base">
        <p className="text-muted-foreground tabular-nums">
          Session {semester.academicSession}, first class on{" "}
          {formatDateLabel(semester.firstTeachingDate)},{" "}
          {semester.targetTeachingWeeks} weeks
        </p>
        {!archived && (
          <Dialog
            open={details}
            onOpenChange={(open) => {
              if (action.pending) return;
              action.setError(null);
              if (open) {
                setSession(semester.academicSession);
                setFirstDate(semester.firstTeachingDate);
                setTargetWeeks(String(semester.targetTeachingWeeks));
              }
              setDetails(open);
            }}
          >
            <DialogTrigger asChild>
              <button type="button" className="section-link">
                Edit semester
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Semester details</DialogTitle>
                <DialogDescription>
                  {seriesCode} Series, semester {semester.level}. The level
                  can’t change
                  {semester.state === "draft"
                    ? ", so delete this draft if it is wrong."
                    : "."}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="setup-session">Academic session</Label>
                  <Input
                    id="setup-session"
                    value={session}
                    onChange={(event) => setSession(event.target.value)}
                    placeholder="2025-2026"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="setup-first-date">First teaching date</Label>
                  <Input
                    id="setup-first-date"
                    type="date"
                    {...days}
                    value={firstDate}
                    onChange={(event) => setFirstDate(event.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="setup-weeks">Target teaching weeks</Label>
                  <Select value={targetWeeks} onValueChange={setTargetWeeks}>
                    <SelectTrigger id="setup-weeks" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="13">13 weeks</SelectItem>
                        <SelectItem value="14">14 weeks</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <ActionError error={action.error} />
              <Button onClick={saveSemester} disabled={action.pending}>
                {action.pending ? "Saving…" : "Save semester details"}
              </Button>
            </DialogContent>
          </Dialog>
        )}
        {saved && (
          <span role="status" className="text-action text-sm">
            Saved
          </span>
        )}
        <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
          <SemesterState
            data={data}
            current={current}
            today={today}
            action={action}
          />
        </div>
      </div>
      {!details && <ActionError error={action.error} />}
    </div>
  );
  return (
    <div className="stack">
      <datalist id="teachers">
        {directory.map((t) => (
          <option key={t.name} value={t.name}>
            {t.fullName ?? t.name}
          </option>
        ))}
      </datalist>
      {!archived && (
        <ol
          aria-label="What the semester needs"
          className="sheet divide-line grid overflow-hidden p-0! max-lg:divide-y lg:grid-cols-5 lg:divide-x"
        >
          {[...steps, { key: "start", name: "Start", done: !draft }].map(
            ({ key, done }, i) => (
              <li
                key={key}
                className={cn(
                  "flex items-start gap-3 px-4 py-3 lg:py-4",
                  key === next && "bg-warning-surface",
                )}
              >
                <span
                  role="img"
                  aria-label={done ? "Done" : "Still to do"}
                  className={cn(
                    "grid size-6.5 shrink-0 place-items-center rounded-full text-sm font-semibold",
                    done
                      ? "bg-earned text-sheet"
                      : "border-ink text-ink border border-dashed",
                  )}
                >
                  {done ? <Check aria-hidden className="size-4" /> : i + 1}
                </span>
                <span className="min-w-0 max-lg:flex max-lg:flex-1 max-lg:flex-wrap max-lg:justify-between max-lg:gap-x-4">
                  <span className="text-ink block text-base font-semibold">
                    {stepNames[key as keyof typeof stepNames]}
                  </span>
                  <span
                    className={cn(
                      "block text-sm tabular-nums",
                      key === next ? "text-ink" : "text-muted-foreground",
                    )}
                  >
                    {said[key]}
                  </span>
                </span>
              </li>
            ),
          )}
        </ol>
      )}
      {draft && controls}
      <Block
        title="Courses"
        guide="semester-courses"
        aside={
          !archived && (
            <div className="flex flex-wrap items-center gap-3">
              {data.courses.some(({ code }) => code === added) && (
                <p role="status" className="text-action text-sm">
                  {added} added.
                </p>
              )}
              <AddCourse data={data} catalog={catalog} onAdded={setAdded} />
            </div>
          )
        }
      >
        {data.courses.length ? (
          <>
            <div
              aria-hidden
              className={cn(
                columns,
                "text-muted-foreground border-ink border-b px-3 pb-2 text-sm font-medium max-xl:hidden",
              )}
            >
              <span>Course</span>
              <span>Teachers</span>
              <span>Each week</span>
              <span>Class tests</span>
            </div>
            <ul className="divide-line divide-y max-lg:-mx-1">
              {[...data.courses]
                .sort((a, b) => b.type.localeCompare(a.type))
                .map((course) => (
                  <CourseRow
                    key={course.id}
                    course={course}
                    week={eachWeek(course, data)}
                    gap={
                      data.weeklyMeetings.length
                        ? open.get(course.id)
                        : undefined
                    }
                    tests={
                      data.classTests.filter((t) => t.courseId === course.id)
                        .length
                    }
                    timetable={timetable}
                    marked={[...data.classTests, ...data.finalExams].some(
                      (item) => item.marked && item.courseId === course.id,
                    )}
                    semester={semester}
                    directory={directory}
                  />
                ))}
            </ul>
          </>
        ) : (
          <p className="text-muted-foreground pb-2 text-base">
            No courses yet. Add the first one.
          </p>
        )}
      </Block>
      {!draft && controls}
    </div>
  );
}

const columns =
  "xl:grid xl:grid-cols-[minmax(0,2.3fr)_minmax(0,1.9fr)_minmax(0,1.3fr)_6.5rem_5.5rem] xl:items-center xl:gap-4";

const stepNames = {
  courses: "Courses",
  teachers: "Teachers",
  timetable: "Timetable",
  publish: "Publish",
  start: "Start",
};

/** What is missing on the timetable, by course. */
function openSlots(data: SemesterData) {
  const open = new Map<string, string>();
  for (const course of data.courses) {
    const [gap] = timetableGaps({ ...data, courses: [course] });
    if (!gap) continue;
    const slots = data.weeklyMeetings.filter((m) => m.courseId === course.id);
    const half = remainingLabGroup(course, slots);
    const reason = gap.slice(course.code.length + 2, -1);
    open.set(
      course.id,
      half
        ? labLabels[half] + " has no slot"
        : !slots.length
          ? "No slot yet"
          : splitLab(course)
            ? waitsForGroup(course, slots)
              ? "No half chosen for its slot"
              : slots.length > 2
                ? "Too many slots"
                : "One half has no slot"
            : "Needs " +
              reason.replace(
                /^(\d)\/(\d) periods/,
                (_, has, all) => `${all} periods, has ${has}`,
              ),
    );
  }
  return open;
}

/** What a course has on the timetable, such as "3 periods". */
function eachWeek(
  course: SemesterData["courses"][number],
  { weeklyMeetings }: SemesterData,
) {
  const slots = weeklyMeetings.filter((m) => m.courseId === course.id);
  if (!slots.length) return "No slot yet";
  const halves = new Set(slots.map((m) => m.labGroup)).size > 1;
  const total = slots.reduce((sum, m) => sum + m.periodCount, 0);
  const periods = counted(halves ? slots[0].periodCount : total, "period");
  return alternatingLab(course)
    ? "Every other week, " + periods
    : halves
      ? periods + " for each half"
      : periods;
}

function CourseRow({
  course,
  week,
  gap,
  tests,
  timetable,
  marked,
  semester,
  directory,
}: {
  course: SemesterData["courses"][number];
  week: string;
  /** What it still misses on the timetable. */
  gap?: string;
  /** How many class tests are planned. */
  tests: number;
  timetable: string;
  /** Students saved marks in it, so it has to stay. */
  marked: boolean;
  semester: SemesterData["semester"];
  directory: DirectoryEntry[];
}) {
  const [editing, setEditing] = useState(false);
  const [replacing, setReplacing] = useState("");
  const [notice, setNotice] = useState("");
  const action = useScheduleAction(String(semester.version));
  const archived = semester.state === "archived";
  const ids = {
    courseId: course.id,
    semesterId: semester.id,
    seriesCode: semester.seriesCode,
    expectedVersion: semester.version,
  };
  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) {
          setEditing(false);
          setReplacing("");
          setNotice("");
          action.setError(null);
        }
      }}
    >
      <li
        className={cn(
          columns,
          "group relative flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-3 text-base",
          !archived && (gap || !course.teachers.length)
            ? "bg-warning-surface"
            : "hover:bg-muted",
        )}
      >
        <div className="flex w-full min-w-0 items-center gap-3">
          <CoursePart code={course.code} lab={course.type === "lab"} />
          <DialogTrigger asChild>
            <button
              type="button"
              className="min-w-0 text-left text-base after:absolute after:inset-0"
            >
              <span className="text-ink block leading-snug font-semibold wrap-anywhere group-hover:underline group-hover:underline-offset-4">
                {course.title}
              </span>
              <span className="text-muted-foreground block text-sm font-normal tabular-nums">
                {[
                  course.code,
                  course.credits && counted(Number(course.credits), "credit"),
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </span>
            </button>
          </DialogTrigger>
        </div>
        <TeacherNames
          teachers={course.teachers}
          empty="No teacher yet"
          className={cn(
            "max-xl:w-full max-xl:pl-14",
            !course.teachers.length && "text-danger font-medium",
          )}
        />
        <span
          className={cn(
            "tabular-nums max-xl:pl-14",
            gap && !archived && "text-danger font-medium",
          )}
        >
          {(!archived && gap) || week}
        </span>
        <span className="text-muted-foreground tabular-nums">
          {tests ? counted(tests, "test") : course.type === "theory" && "None"}
        </span>
        <span className="flex justify-end max-xl:ml-auto">
          {gap && !archived ? (
            <Button
              asChild
              size="sm"
              variant="outline"
              className="relative z-10"
            >
              <Link
                href={timetable}
                aria-label={"Add a slot for " + course.code}
              >
                Add slot
              </Link>
            </Button>
          ) : (
            <span aria-hidden className="text-action text-sm font-medium">
              {archived ? "Open" : "Edit"}
            </span>
          )}
        </span>
      </li>
      <DialogContent className="overflow-y-auto sm:max-w-2xl">
        <DialogHeader className="pr-8">
          <DialogTitle>{course.code}</DialogTitle>
          <DialogDescription>{course.title}</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 text-sm">
          <ActionError error={action.error} />
          {notice && !action.error && <p role="status">{notice}</p>}
          {editing ? (
            <form
              className="flex flex-col gap-3"
              onChange={() => {
                if (action.error && !action.error.stale) action.setError(null);
              }}
              onSubmit={(e) => {
                e.preventDefault();
                const form = new FormData(e.currentTarget);
                void action.run(
                  () =>
                    updateCourseAction({
                      ...ids,
                      ...readCourseFields(form),
                      code: String(form.get("code")),
                      type: form.get("type") as CourseType,
                    }),
                  () => {
                    setEditing(false);
                    setNotice("Course saved.");
                  },
                );
              }}
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor={course.id + "-code"}>Code</Label>
                  <Input
                    id={course.id + "-code"}
                    name="code"
                    defaultValue={course.code}
                    required
                    maxLength={24}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor={course.id + "-type"}>Type</Label>
                  <Select name="type" defaultValue={course.type}>
                    <SelectTrigger id={course.id + "-type"} className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="theory">
                          {typeNames.theory}
                        </SelectItem>
                        <SelectItem value="lab">{typeNames.lab}</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <CourseFields course={course} />
              <div className="flex gap-2">
                <Button size="sm" disabled={action.pending}>
                  Save course
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <>
              <details>
                <summary className="text-primary cursor-pointer font-medium">
                  View syllabus
                </summary>
                <p className="max-w-prose leading-relaxed whitespace-pre-line">
                  {course.syllabus || "No syllabus yet."}
                </p>
              </details>
              {!archived && (
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setNotice("");
                      setEditing(true);
                    }}
                  >
                    Edit course & syllabus
                  </Button>
                  {marked ? (
                    <p className="text-muted-foreground">
                      Students saved marks in this course, so it can’t be
                      deleted.
                    </p>
                  ) : (
                    <ConfirmAction
                      title={"Delete " + course.code + "?"}
                      description="Its classes, class tests, semester exam, slides and books are deleted with it. Students lose their learned topics and attendance in it."
                      confirm="Delete course"
                      onConfirm={() =>
                        void action.run(() => deleteCourseAction(ids))
                      }
                    >
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-destructive"
                        disabled={action.pending}
                      >
                        Delete course
                      </Button>
                    </ConfirmAction>
                  )}
                </div>
              )}
            </>
          )}
          <h3 className="text-section">Teachers</h3>
          {course.teachers.map((t) => (
            <div key={t.id} className="flex flex-wrap items-center gap-2">
              <TeacherAvatar name={t.teacherName} photo={t.photo} />
              <span className="min-w-28 flex-1 text-base">{t.teacherName}</span>
              {!archived && (
                <>
                  <Button
                    variant="outline"
                    size="xs"
                    onClick={() => setReplacing(t.id)}
                  >
                    Replace
                  </Button>
                  <ConfirmAction
                    title={`Remove ${t.teacherName} from ${course.code}?`}
                    description={
                      (t.slides?.length
                        ? `${counted(t.slides.length, "slide")} of this teacher ${t.slides.length === 1 ? "is" : "are"} deleted too. `
                        : "") +
                      (t.topicKeys?.length
                        ? `${counted(t.topicKeys.length, "topic")} ${t.topicKeys.length === 1 ? "has" : "have"} no teacher then.`
                        : "Other courses stay as they are.")
                    }
                    confirm="Remove"
                    onConfirm={() =>
                      void action.run(
                        () => deleteTeacherAction({ ...ids, teacherId: t.id }),
                        () => {
                          setReplacing("");
                          setNotice(t.teacherName + " removed.");
                        },
                      )
                    }
                  >
                    <Button size="xs" variant="ghost" disabled={action.pending}>
                      Remove
                    </Button>
                  </ConfirmAction>
                </>
              )}
            </div>
          ))}
          {!archived && (
            <AssignTeacher
              key={replacing}
              id={course.id + "-teacher"}
              directory={directory}
              replaces={
                course.teachers.find((t) => t.id === replacing)?.teacherName
              }
              pending={action.pending}
              onCancel={() => setReplacing("")}
              onAssign={(teacherName, isNew, done) => {
                setNotice("");
                const assignment = { ...ids, teacherName, isNew };
                void action.run(
                  () =>
                    replacing
                      ? updateTeacherAction({
                          ...assignment,
                          teacherId: replacing,
                        })
                      : addTeacherAction(assignment),
                  () => {
                    done();
                    setReplacing("");
                    setNotice("Teacher assignment saved.");
                  },
                );
              }}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
