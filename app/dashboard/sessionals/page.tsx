import { redirect } from "next/navigation";
import { requireStudent } from "@/lib/student-session";
import CourseResourceView, {
  type CourseParams,
} from "@/components/schedule/course-resource-view";

export const metadata = { title: "All courses" };

export default async function SessionalsPage({
  searchParams,
}: {
  searchParams: Promise<CourseParams>;
}) {
  await requireStudent();
  const { course, note, series, level } = await searchParams;
  if (!course && !note) {
    const params = new URLSearchParams();
    if (series) params.set("series", series);
    if (level) params.set("level", level);
    redirect(
      "/dashboard/theories" + (params.size ? "?" + params : "") + "#sessionals",
    );
  }
  return <CourseResourceView type="lab" searchParams={searchParams} />;
}
