import {
  overviewWeeks,
  teachingWeekStarts,
  calendarDate,
  calendarFinals,
  weekLabel,
  type CalendarView,
} from "@/lib/schedule/calendar";
import { calendarGrid, type CalendarShown } from "@/lib/schedule/calendar-grid";
import NoAccess from "@/components/dashboard/no-access";
import CalendarNavigation from "@/components/schedule/calendar-navigation";
import { WeekOptions } from "@/components/schedule/week-picker";
import ClassRoutineActions from "@/components/schedule/class-routine-actions";
import RoutineGrid from "@/components/schedule/routine-grid";
import EmptyBoard from "@/components/schedule/empty-board";
import NoSemester from "@/components/schedule/no-semester";
import SemesterNote from "@/components/schedule/semester-note";
import {
  formatWeekRange,
  formatTime12,
  isDateString,
  parseDateOnly,
  formatDateLabel,
  todayInDhaka,
  weekStartFor,
} from "@/lib/schedule/dates";
import {
  defaultWeekStart,
  getSchedulePageContext,
  isArchived,
} from "@/lib/schedule/page-data";
import { labFinalIssue, labFinalOptions } from "@/lib/schedule/lab-finals";
import { calendarIsOn } from "@/lib/google-calendar/sync";
import { requireStudent } from "@/lib/student-session";

function value(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export const metadata = { title: "Calendar" };

export default async function ClassRoutinePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireStudent();
  const params = await searchParams;
  const context = await getSchedulePageContext({
    routineOnly: true,
    includeFinals: true,
    series: value(params.series),
    semester: value(params.semester),
  });
  if (!context)
    return (
      <div className="px-4.5 py-6 lg:px-7.5">
        <NoAccess title="The calendar is not open to you">
          Sign in with your student account to see it.
        </NoAccess>
      </div>
    );

  const {
    canEdit,
    readsAll,
    seriesOptions,
    selectedSeries,
    semesterOptions,
    data,
  } = context;
  const { ownSeries, ownGroup, isAdmin } = context.access;
  const googleOn =
    ownSeries === selectedSeries && (await calendarIsOn(ownSeries));
  const initialWeek = defaultWeekStart(data, value(params.week));
  const own = !isAdmin && ownSeries === selectedSeries ? ownGroup : null;
  // Students start on their own half. Whoever plans the week needs both.
  const home = canEdit ? null : own;
  const requested = value(params.group);
  const group =
    requested === "first" || requested === "second"
      ? requested
      : requested === "all"
        ? null
        : home;
  const today = todayInDhaka();
  const visible = data && (data.semester.routinePublishedAt || readsAll);
  const mode = value(params.view);
  const view: CalendarView =
    mode === "month" || mode === "semester" || mode === "day" ? mode : "week";
  const requestedDate = value(params.week);
  const anchor =
    requestedDate && isDateString(requestedDate)
      ? requestedDate
      : weekStartFor(today) === initialWeek
        ? today
        : [data?.semester.firstTeachingDate ?? "", initialWeek].sort()[1];
  const calendar =
    visible && data
      ? {
          ...data,
          finalExams: calendarFinals(data, readsAll),
          classTests:
            readsAll || data.semester.testsPublishedAt
              ? data.classTests
              : data.classTests.filter((t) => t.published),
        }
      : null;
  const courses =
    calendar?.courses.map((c) => ({
      id: c.id,
      code: c.code,
      title: c.title,
    })) ?? [];
  const teachers = [
    ...new Map(
      calendar?.courses.flatMap((c) =>
        c.teachers.map((t) => [t.teacherName, t] as const),
      ),
    ).values(),
  ]
    .map(({ teacherName, photo }) => ({ teacherName, photo }))
    .sort((a, b) => a.teacherName.localeCompare(b.teacherName));
  const kind = value(params.kind) ?? "";
  const filters = {
    weekends: value(params.weekends) === "1",
    kind: ["class", "lab", "test", "final", "due"].includes(kind) ? kind : "",
    course: courses.find((c) => c.id === value(params.course))?.id ?? "",
    teacher:
      teachers.find((t) => t.teacherName === value(params.teacher))
        ?.teacherName ?? "",
  };
  const date =
    view === "day" ? calendarDate(anchor, 0, filters.weekends) : anchor;
  const weekStart = weekStartFor(date);
  const semesterWeeks = calendar
    ? overviewWeeks(calendar, "semester", date)
    : [];
  const teaching = calendar ? teachingWeekStarts(calendar) : [];
  const shown: CalendarShown = {
    view,
    date,
    weekStart,
    filters,
    group,
    own,
    today,
    now: new Date().getTime(),
  };
  const drawn = calendar && calendarGrid(calendar, shown);
  const weekTitle = calendar
    ? weekLabel(calendar, weekStart, teaching) +
      (teaching.includes(weekStart) ? " of " + teaching.length : "")
    : "";
  const label =
    view === "month"
      ? parseDateOnly(date).toLocaleDateString("en-GB", {
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        })
      : view === "semester"
        ? data?.semester.level + " · " + data?.semester.academicSession
        : view === "day"
          ? formatDateLabel(date)
          : formatWeekRange(weekStart);
  const plan = calendar?.semester.labFinals;
  const viva =
    calendar &&
    plan?.viva &&
    (view === "day"
      ? plan.viva.date === date
      : view === "week" && weekStartFor(plan.viva.date) === weekStart) &&
    !labFinalIssue(labFinalOptions(calendar), plan)
      ? plan.viva
      : null;
  const editable = canEdit && !isArchived(context);
  // Whoever reads everything would get an empty grid and no reason for it.
  const bare =
    readsAll &&
    data &&
    ![
      data.weeklyMeetings,
      data.calendarChanges,
      data.classTests,
      data.finalExams,
      data.submissions ?? [],
    ].some((rows) => rows.length);
  return (
    <WeekOptions
      value={{
        weeks: semesterWeeks,
        series: selectedSeries,
        semester: data?.semester.id ?? "",
      }}
    >
      <div className="flex h-full min-h-0 flex-col">
        <CalendarNavigation
          filters={filters}
          courses={courses}
          teachers={teachers}
          series={selectedSeries}
          options={seriesOptions}
          semesters={semesterOptions}
          semester={data?.semester}
          week={visible ? weekStart : undefined}
          group={group}
          own={own}
          home={home}
          google={googleOn}
          showGroups={!!group || !!drawn?.hasGroups}
          today={today}
          view={view}
          date={date}
          weekTitle={weekTitle}
          label={label}
        />
        {data && (
          <SemesterNote
            board="calendar"
            semester={data.semester}
            empty={!data.weeklyMeetings.length}
            canEdit={canEdit}
            hasCurrent={semesterOptions.some(({ state }) => state === "active")}
          />
        )}
        {viva && (
          <div className="bg-warning-surface text-ink flex flex-wrap items-center gap-x-3 px-4.5 py-2 text-sm tabular-nums lg:px-7.5">
            <strong>Lab viva · {formatDateLabel(viva.date)}</strong>
            {group !== "second" && (
              <span>1st 30 · {formatTime12(viva.first)}</span>
            )}
            {group !== "first" && (
              <span>2nd 30 · {formatTime12(viva.second)}</span>
            )}
            <span>{viva.room}</span>
          </div>
        )}
        <div className="min-h-0 flex-1">
          {!data ? (
            <NoSemester
              series={selectedSeries}
              canEdit={canEdit}
              isAdmin={isAdmin || !!context.access.readsAll}
            />
          ) : !drawn || (!canEdit && bare) ? (
            <div className="px-4.5 py-6 lg:px-7.5">
              <EmptyBoard
                board="classes"
                semester={data.semester}
                seesAll={readsAll}
              />
            </div>
          ) : editable ? (
            <ClassRoutineActions
              key={data.semester.id + date + view}
              data={data}
              shown={shown}
            />
          ) : (
            <RoutineGrid {...drawn.grid} now={shown.now} />
          )}
        </div>
      </div>
    </WeekOptions>
  );
}
