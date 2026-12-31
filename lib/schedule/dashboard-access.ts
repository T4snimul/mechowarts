import "server-only";
import { cookies } from "next/headers";
import { getScheduleAccess, type ScheduleAccess } from "./access";

/** Undefined means there is no editing role to switch on. */
export function dashboardEditing(
  access: ScheduleAccess | null,
  jar: Awaited<ReturnType<typeof cookies>>,
) {
  if (
    !access?.isAdmin &&
    !access?.editableSeries.length &&
    !access?.contentSeries?.length
  )
    return undefined;
  return jar.get("dashboard-edit")?.value === "1";
}

export async function getDashboardAccess() {
  const access = await getScheduleAccess();
  if (!access || dashboardEditing(access, await cookies()) !== false)
    return access;
  return {
    ...access,
    isAdmin: false,
    readsAll: access.isAdmin,
    editableSeries: [],
    contentSeries: [],
  };
}

export async function toggleDashboardEdit() {
  "use server";
  const access = await getScheduleAccess();
  const jar = await cookies();
  const editing = dashboardEditing(access, jar);
  if (editing === undefined) return;
  jar.set("dashboard-edit", editing ? "0" : "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
}
