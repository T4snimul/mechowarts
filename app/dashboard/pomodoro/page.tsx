import { requireStudent } from "@/lib/student-session";
import { getScheduleAccess } from "@/lib/schedule/access";
import { activeTimer, focusingNow, focusToday, tags } from "@/lib/focus/data";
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
  const [courses, active, today, people, { course }] = await Promise.all([
    tags(series),
    activeTimer(roll),
    focusToday(roll),
    // The timer works without them.
    focusingNow({ series, roll }).catch(() => []),
    searchParams,
  ]);
  const selected = courses.find((c) => c.id === course)?.id;
  return (
    <FocusTimer
      roll={roll}
      courses={courses}
      initial={active.session}
      selected={selected}
      today={today}
      series={series}
      people={people}
      serverNow={active.now}
    />
  );
}
