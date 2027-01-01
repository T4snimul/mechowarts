import { requireStudent } from "@/lib/student-session";
import { getScheduleAccess } from "@/lib/schedule/access";
import {
  activeTimer,
  focusingNow,
  focusToday,
  recentSessions,
  tags,
} from "@/lib/focus/data";
import { todayInDhaka } from "@/lib/schedule/dates";
import { courseNames } from "./course-names";
import FocusTimer from "./timer";

export const metadata = { title: "Focus timer" };
export default async function Pomodoro({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  await requireStudent();
  const access = await getScheduleAccess();
  if (!access) return null;
  const roll = access.studentId.slice(8);
  const series = access.ownSeries;
  const [courses, active, sessions, people, { course }] = await Promise.all([
    tags(series),
    activeTimer(roll),
    recentSessions(roll),
    // The timer works without them.
    focusingNow({ series, roll }).catch(() => []),
    searchParams,
  ]);
  const selected = courses.find((c) => c.id === course)?.id;
  const names = [...courses, ...people, ...sessions].flatMap((one) =>
    "code" in one ? one.code : (one.course ?? []),
  );
  return (
    <FocusTimer
      roll={roll}
      courses={courses}
      names={courseNames(names)}
      initial={active.session}
      selected={selected}
      today={focusToday(sessions)}
      sessions={sessions}
      date={todayInDhaka()}
      series={series}
      people={people}
      serverNow={active.now}
    />
  );
}
