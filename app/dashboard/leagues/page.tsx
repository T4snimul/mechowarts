import ViewLinks from "@/components/shared/view-links";
import { getScheduleAccess } from "@/lib/schedule/access";
import { requireStudent } from "@/lib/student-session";
import { DepartmentLeague, SeriesLeague } from "./tables";

export const metadata = { title: "Leagues" };

const PAGE = "/dashboard/leagues";
export default async function LeaguesPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  await requireStudent();
  const [access, { view }] = await Promise.all([
    getScheduleAccess(),
    searchParams,
  ]);
  if (!access) return null;
  const roll = access.studentId.slice(8);
  const department = view === "department";
  const League = department ? DepartmentLeague : SeriesLeague;
  return (
    <div className="stack page-width">
      <League
        roll={roll}
        views={
          <ViewLinks
            label="League"
            guide="league-view"
            links={[
              {
                label: roll.slice(0, 2) + " Series",
                href: PAGE,
                open: !department,
              },
              {
                label: "Department",
                href: PAGE + "?view=department",
                open: department,
              },
            ]}
          />
        }
      />
    </div>
  );
}
