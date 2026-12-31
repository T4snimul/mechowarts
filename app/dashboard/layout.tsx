import { cookies } from "next/headers";
import DashboardShell from "@/components/dashboard/dashboard-shell";
import { OPENED_COOKIE, readOpened } from "@/components/dashboard/places";
import { SIDEBAR_COOKIE } from "@/components/dashboard/sidebar-cookie";
import { readStats, STATS_COOKIE } from "@/components/dashboard/stat-choice";
import FocusClock from "@/components/focus/focus-clock";
import FocusWindow from "@/components/focus/focus-window";
import PendingApproval from "@/components/dashboard/pending-approval";
import { Toaster } from "@/components/ui/sonner";
import Presence from "@/components/dashboard/presence";
import UnsavedSchedule from "@/components/schedule/unsaved-schedule";
import { FoldProvider } from "@/components/shared/fold";
import { FOLD_COOKIE, readFolded } from "@/components/shared/fold-cookie";
import { getStudentSession, requireStudent } from "@/lib/student-session";
import { wasUsed } from "@/lib/student-data";
import { studentRoll } from "@/lib/student-directory";
import { activeTimer } from "@/lib/focus/data";
import { getScheduleAccess } from "@/lib/schedule/access";
import {
  getDashboardAccess,
  dashboardEditing,
  toggleDashboardEdit,
} from "@/lib/schedule/dashboard-access";
import { COLOURS_COOKIE, readColours } from "@/lib/donations/colours";
import { guestMode } from "@/lib/guest-rules";
import { loadStats } from "@/lib/stats";
import Welcome from "@/components/dashboard/welcome";
import {
  WELCOME_COOKIE,
  whatToAsk,
} from "@/components/dashboard/welcome-rules";
import { getProfileFieldRows } from "@/lib/student-profile-data";
import SendWaiting from "./questions/send-waiting";

export const metadata = {
  title: { template: "%s | Mechowarts", default: "Mechowarts" },
  robots: { index: false, follow: false },
};
export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireStudent();
  const session = await getStudentSession();
  const profile = session?.profile ?? null;
  if (session?.pendingApproval)
    return (
      <PendingApproval
        profile={profile}
        revoked={!!profile && (await wasUsed(profile.id))}
      />
    );
  const [access, dashboard, timer, jar] = await Promise.all([
    getScheduleAccess(),
    getDashboardAccess(),
    // The timer is a convenience here. A failure must not take the menu down.
    profile ? activeTimer(studentRoll(profile)).catch(() => null) : null,
    cookies(),
  ]);

  // Nobody should miss a page because these questions could not load.
  const asks =
    profile && access && !guestMode() && !jar.has(WELCOME_COOKIE)
      ? await getProfileFieldRows(studentRoll(profile)).then(
          whatToAsk,
          () => null,
        )
      : null;

  return (
    <DashboardShell
      profile={profile}
      can={{
        managers: !!access?.isAdmin || !!access?.editableSeries.length,
        admin: !!dashboard?.isAdmin,
        content: !!access?.isAdmin || !!access?.contentSeries.length,
      }}
      // The page does not wait for them, and is fine without them.
      stats={
        access
          ? loadStats(access).catch((error) => {
              console.error(
                "Loading stats failed:",
                error instanceof Error ? error.message : "unknown error",
              );
              return null;
            })
          : undefined
      }
      defaultStats={readStats(jar.get(STATS_COOKIE)?.value)}
      colours={readColours(jar.get(COLOURS_COOKIE)?.value)}
      editing={dashboardEditing(access, jar)}
      toggleEditing={toggleDashboardEdit}
      guest={guestMode()}
      defaultCollapsed={jar.get(SIDEBAR_COOKIE)?.value === "1"}
      defaultOpened={readOpened(jar.get(OPENED_COOKIE)?.value)}
    >
      {!guestMode() && <Presence />}
      {access && <SendWaiting roll={access.studentId.slice(8)} />}
      {asks && profile && <Welcome roll={studentRoll(profile)} asks={asks} />}
      <Toaster />
      {!!dashboard?.editableSeries.length && <UnsavedSchedule />}
      <FoldProvider defaultFolded={readFolded(jar.get(FOLD_COOKIE)?.value)}>
        {children}
      </FoldProvider>
      {timer && profile && (
        <>
          <FocusClock roll={studentRoll(profile)} initial={timer} />
          <FocusWindow roll={studentRoll(profile)} initial={timer} />
        </>
      )}
    </DashboardShell>
  );
}
