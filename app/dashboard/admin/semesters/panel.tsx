import PageHeader from "@/components/shared/page-header";
import EmptyNote from "@/components/shared/empty-note";
import { Button } from "@/components/ui/button";
import Block from "@/components/shared/block";
import { asc } from "drizzle-orm";
import { CalendarCog } from "lucide-react";
import Link from "next/link";
import NoAccess from "@/components/dashboard/no-access";
import { getScheduleDb } from "@/db";
import { teachers, curriculum } from "@/db/schema";
import { requireStudent } from "@/lib/student-session";
import { getScheduleAccess } from "@/lib/schedule/access";
import { DHAKA_TIME_ZONE, todayInDhaka } from "@/lib/schedule/dates";
import { getSchedulePageContext } from "@/lib/schedule/page-data";
import { loadSemesterData } from "@/lib/schedule/queries";
import { listed } from "@/lib/schedule/names";
import { semesterProgress, semesterSteps } from "@/lib/schedule/semester-rules";
import { timetableGaps } from "@/lib/schedule/timetable";
import SchedulePickers from "@/components/schedule/schedule-pickers";
import NewSemesterButton from "@/components/schedule/new-semester-button";
import SemesterSetup from "@/components/schedule/semester-setup";
import GoogleCalendar from "@/components/admin/google-calendar";
import { calendarStatus } from "@/lib/google-calendar/sync";

export const metadata = { title: "Semesters" };

export default async function SemesterPage({
  searchParams,
}: {
  searchParams: Promise<{ series?: string; semester?: string }>;
}) {
  await requireStudent();
  const access = await getScheduleAccess();
  if (!access?.editableSeries.length)
    return access?.isAdmin ? (
      <NoAccess
        title="Add a series first"
        href="/dashboard/admin/roll-access"
        link="Go to Users"
      >
        Semesters belong to a series, and there is none yet.
      </NoAccess>
    ) : (
      <NoAccess />
    );
  const { series, semester } = await searchParams;
  const selectedSeries =
    series && access.editableSeries.includes(series)
      ? series
      : access.editableSeries.includes(access.ownSeries)
        ? access.ownSeries
        : access.editableSeries[0];
  const db = getScheduleDb();
  const [context, directory, catalog, google] = await Promise.all([
    getSchedulePageContext({ series: selectedSeries, semester }, access),
    db
      .select({
        name: teachers.name,
        fullName: teachers.fullName,
        version: teachers.version,
      })
      .from(teachers)
      .orderBy(asc(teachers.name)),
    db
      .select({
        level: curriculum.level,
        code: curriculum.code,
        title: curriculum.title,
        type: curriculum.type,
        credits: curriculum.credits,
        elective: curriculum.elective,
      })
      .from(curriculum)
      .orderBy(asc(curriculum.code)),
    access.isAdmin ? calendarStatus(selectedSeries) : null,
  ]);
  if (!context?.canEdit) return <NoAccess />;
  const { data, semesterOptions, seriesOptions } = context;
  const today = todayInDhaka();
  const active = semesterOptions.find(({ state }) => state === "active");
  const latest =
    active ?? semesterOptions.find(({ state }) => state === "archived");
  // Changing the current semester says what happens to the one before it.
  const current =
    data && active && active.id !== data.semester.id
      ? await loadSemesterData(active, null, true)
      : null;
  const query = new URLSearchParams({
    series: selectedSeries,
    semester: data?.semester.id ?? "",
  });
  const timetable = "/dashboard/schedule/exam-schedule?" + query;
  const level = data?.semester.level;
  const state = data?.semester.state;
  const steps =
    !data || state === "archived"
      ? []
      : semesterSteps(data).filter(({ done }) => !done);
  const next = steps[0]?.key;
  const gaps = data?.weeklyMeetings.length
    ? data.courses.filter(
        (course) => timetableGaps({ ...data, courses: [course] }).length,
      )
    : [];
  return (
    <div className="stack page-width">
      <PageHeader
        eyebrow={selectedSeries + " Series"}
        title={
          !data
            ? "No semester yet"
            : state === "archived"
              ? `Semester ${level} is in the archive`
              : steps.length
                ? `${steps.length === 1 ? "One thing is" : steps.length + " things are"} left for ${level}`
                : state === "draft"
                  ? `Semester ${level} is ready to start`
                  : `Semester ${level} has all it needs`
        }
        detail={
          !data
            ? "Create a semester to load its courses and syllabuses."
            : state === "archived"
              ? "It can only be read. Make it current again to change something."
              : next === "timetable" && gaps.length
                ? `${listed(gaps.map(({ code }) => code))} ${gaps.length === 1 ? "needs" : "need"} a slot in the timetable.`
                : next === "publish"
                  ? "Its timetable is not published."
                  : (steps[0]?.gap ??
                    (state === "draft"
                      ? "Students see nothing of a draft. Activate it when the new semester begins."
                      : semesterProgress(data, today)))
        }
        actions={
          <>
            <SchedulePickers
              seriesOptions={seriesOptions.filter((s) =>
                access.editableSeries.includes(s.code),
              )}
              selectedSeries={selectedSeries}
              semesterOptions={semesterOptions}
              selectedSemesterId={data?.semester.id ?? null}
            />
            <NewSemesterButton
              key={selectedSeries + (latest?.id ?? "")}
              seriesCode={selectedSeries}
              electives={catalog
                .filter((course) => course.elective)
                .map(({ level, code, title }) => ({ level, code, title }))}
              latest={latest}
              today={today}
              quiet={!!data && (state !== "active" || steps.length > 0)}
            />
          </>
        }
      >
        {data && (
          <Button
            asChild
            variant={
              next === "timetable" || next === "publish" ? "default" : "outline"
            }
          >
            <Link href={timetable}>
              <CalendarCog aria-hidden />
              {next === "timetable"
                ? "Finish the timetable"
                : next === "publish"
                  ? "Publish the timetable"
                  : "Open timetable"}
            </Link>
          </Button>
        )}
      </PageHeader>
      {data ? (
        <SemesterSetup
          key={data.semester.id}
          data={data}
          current={current}
          today={today}
          seriesCode={selectedSeries}
          directory={directory}
          catalog={catalog}
          timetable={timetable}
        />
      ) : (
        <Block>
          <EmptyNote title="Start from the curriculum">
            Choose New semester. Its courses and syllabuses come with it.
          </EmptyNote>
        </Block>
      )}
      {google && (
        <GoogleCalendar
          key={selectedSeries}
          seriesCode={selectedSeries}
          status={{
            ...google,
            synced:
              !!google.syncedAt &&
              new Intl.DateTimeFormat("en-GB", {
                timeZone: DHAKA_TIME_ZONE,
                day: "numeric",
                month: "long",
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
              }).format(google.syncedAt),
          }}
        />
      )}
    </div>
  );
}
