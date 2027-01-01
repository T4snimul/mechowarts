import NoAccess from "@/components/dashboard/no-access";
import { requireStudent } from "@/lib/student-session";
import { getScheduleAccess } from "@/lib/schedule/access";
import TeacherDirectory from "@/components/admin/teacher-directory";
import { asc, eq, notExists, sql } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { courses, semesters, teacherAssignments, teachers } from "@/db/schema";

export const metadata = { title: "Course teachers" };
export default async function Page() {
  await requireStudent();
  const access = await getScheduleAccess();
  if (!access || (!access.isAdmin && !access.editableSeries.length))
    return <NoAccess />;
  const db = getScheduleDb();
  const [directory, running] = await Promise.all([
    db
      .select({
        name: teachers.name,
        fullName: teachers.fullName,
        ruetProfile: teachers.ruetProfile,
        version: teachers.version,
        unused: sql<boolean>`${notExists(
          db
            .select({ id: teacherAssignments.id })
            .from(teacherAssignments)
            .where(eq(teacherAssignments.teacherName, teachers.name)),
        )}`,
      })
      .from(teachers)
      .orderBy(asc(teachers.name)),
    db
      .selectDistinct({
        name: teacherAssignments.teacherName,
        code: courses.code,
      })
      .from(teacherAssignments)
      .innerJoin(courses, eq(courses.id, teacherAssignments.courseId))
      .innerJoin(semesters, eq(semesters.id, courses.semesterId))
      .where(eq(semesters.state, "active"))
      .orderBy(asc(courses.code)),
  ]);
  const teaches = Map.groupBy(running, ({ name }) => name);
  return (
    <div className="page-width">
      <TeacherDirectory
        directory={directory.map((t) => ({
          ...t,
          teaches: teaches.get(t.name)?.map(({ code }) => code),
        }))}
        canEdit={access.isAdmin}
      />
    </div>
  );
}
