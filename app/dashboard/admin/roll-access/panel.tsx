import NoAccess from "@/components/dashboard/no-access";
import { requireStudent } from "@/lib/student-session";
import { getScheduleDb } from "@/db";
import { openSales } from "@/lib/notes/buyers";
import { getScheduleAccess } from "@/lib/schedule/access";
import Users from "./users";
import PageHeader from "@/components/shared/page-header";
import {
  getCurrentLevels,
  getEmptySeries,
  getPlacements,
  getRoleAssignments,
} from "@/lib/schedule/admin-data";
import { isAdminRoll } from "@/lib/schedule/config";
import { isWaiting } from "@/lib/roll-rules";
import { registeredUsers } from "@/lib/student-directory";

export const metadata = { title: "Users" };

export default async function RollAccessPage() {
  await requireStudent();
  const access = await getScheduleAccess();
  if (!access || (!access.isAdmin && !access.editableSeries.length))
    return <NoAccess />;
  const me = access.studentId.slice("student:".length);
  const [{ users, incomplete }, roles, empty, places, levels] =
    await Promise.all([
      registeredUsers(access.isAdmin ? null : access.editableSeries, me),
      getRoleAssignments(access.editableSeries),
      access.isAdmin ? getEmptySeries() : [],
      getPlacements(),
      getCurrentLevels(),
    ]);
  const sales = await openSales(
    getScheduleDb(),
    users.map(({ roll }) => roll),
  );
  const pending = users.filter(isWaiting).length;
  const administrator =
    users.find((user) => user.google && isAdminRoll(user.roll))?.roll ?? null;
  return (
    <div className="stack mx-auto max-w-[90rem]">
      <div className={pending ? undefined : "max-lg:sr-only"}>
        <PageHeader
          title={
            pending
              ? pending +
                (pending === 1 ? " student is" : " students are") +
                " waiting"
              : "Users"
          }
          detail={
            pending
              ? "Check each name and roll against the student ID first."
              : access.isAdmin
                ? "Approve accounts, choose representatives, and set the semester of a student who took a re-add."
                : "Approve the accounts of your series."
          }
        />
      </div>
      <Users
        users={users}
        roles={roles}
        places={places}
        levels={levels}
        sales={sales}
        series={access.configuredSeriesCodes}
        administrator={administrator}
        incomplete={incomplete}
        admin={access.isAdmin}
        me={me}
        empty={empty}
        graduated={access.graduatedSeries}
      />
    </div>
  );
}
