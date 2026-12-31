import { cookies } from "next/headers";
import { requireStudent, getStudentSession } from "@/lib/student-session";
import { approvedRoll, studentRoll } from "@/lib/student-directory";
import { getProfileFieldRows } from "@/lib/student-profile-data";
import {
  PROFILE_FIELD_KEYS,
  isProfileFieldKey,
  isProfileVisibility,
  roleLines,
  type ProfileFieldKey,
  type ProfileVisibility,
} from "@/lib/student-profile";
import StudentProfileForm from "@/components/student-profile-form";
import ProfileSettings from "@/components/dashboard/profile-settings";
import PersonAvatar from "@/components/schedule/teacher-avatar";
import {
  dashboardEditing,
  toggleDashboardEdit,
} from "@/lib/schedule/dashboard-access";
import { getScheduleAccess } from "@/lib/schedule/access";
import { labLabels, placeOf } from "@/lib/schedule/groups";
import { awardBadges, loadBadges } from "@/lib/badges/data";
import { settleDue } from "@/lib/championship/settle";
import { badgeAudience } from "@/lib/badges/shown";
import { clock } from "@/lib/clock";
import { COLOURS_COOKIE, readColours } from "@/lib/donations/colours";
import { hasPerks } from "@/lib/donations/donors";
import { isAdminRoll } from "@/lib/schedule/config";
import { guestMode } from "@/lib/guest-rules";
import { calendarSetting } from "@/lib/google-calendar/data";
import { loadXp } from "@/lib/xp/data";
import { GENDER_FIELD, isGender } from "@/lib/gender";
import Badges from "./badges";
import Level from "./level";
import OwnGender from "./own-gender";

export const metadata = { title: "My profile" };

export default async function ProfilePage() {
  await requireStudent();
  const session = await getStudentSession();
  if (!session?.allowed || session.pendingApproval || !session.profile)
    return null;
  const roll = studentRoll(session.profile);
  const now = clock();
  // Marks the championship first, because it brings XP and badges.
  await settleDue(roll.slice(0, 2), now);
  const { fullName, imageUrl, email, roll: rollAccount } = session.profile;
  const [rows, access, xp, badges, password, donor, jar] = await Promise.all([
    getProfileFieldRows(roll),
    getScheduleAccess(),
    loadXp(roll, now),
    awardBadges(roll, now).then(() => loadBadges(roll)),
    !rollAccount && approvedRoll(roll),
    hasPerks(roll),
    cookies(),
  ]);
  const calendar = access && (await calendarSetting(access));
  const audience = rows.find((r) => r.fieldKey === "profile")?.visibility;
  const gender = rows.find((r) => r.fieldKey === GENDER_FIELD)?.value;
  const initial = {} as Record<
    ProfileFieldKey,
    { value: string | null; visibility: ProfileVisibility }
  >;
  for (const key of PROFILE_FIELD_KEYS) {
    initial[key] = { value: null, visibility: "private" };
  }

  for (const row of rows) {
    if (!isProfileFieldKey(row.fieldKey)) continue;
    initial[row.fieldKey] = {
      value: row.value,
      visibility: isProfileVisibility(row.visibility)
        ? row.visibility
        : "private",
    };
  }
  const roles = access ? roleLines(access) : [];
  const usual = placeOf(roll);
  return (
    // On phones the settings come last, so the details are reached first.
    <div className="mx-auto grid max-w-[70rem] gap-x-16 gap-y-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
      <div className="grid gap-8">
        <header className="flex flex-col items-center gap-4 text-center lg:items-start lg:text-left">
          <PersonAvatar
            size="xl"
            name={fullName}
            photo={imageUrl ?? undefined}
          />
          <div className="grid gap-1">
            <h1 className="text-title text-ink wrap-anywhere">{fullName}</h1>
            <p className="text-muted-foreground text-base tabular-nums">
              {roll} · {roll.slice(0, 2)} Series
            </p>
            {access &&
              (access.ownSeries !== usual.seriesCode ||
                access.ownGroup !== usual.labGroup) && (
                <p className="text-ink text-base">
                  You study with {access.ownSeries} Series,{" "}
                  {labLabels[access.ownGroup]}
                </p>
              )}
            {roles.map((role) => (
              <p key={role} className="text-ink text-base font-medium">
                {role}
              </p>
            ))}
            {email && (
              <p className="text-muted-foreground text-sm wrap-anywhere">
                {email}
              </p>
            )}
          </div>
        </header>
        <Level xp={xp} />
      </div>
      <div className="grid min-w-0 content-start gap-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <Badges badges={badges} audience={badgeAudience(rows)} />
        <StudentProfileForm
          key={roll}
          roll={roll}
          audience={isProfileVisibility(audience) ? audience : "private"}
          initial={initial}
        />
        <OwnGender roll={roll} gender={isGender(gender) ? gender : null} />
      </div>
      <ProfileSettings
        roll={guestMode() || isAdminRoll(roll) ? undefined : roll}
        google={rollAccount ? undefined : { roll, password: !!password }}
        calendar={calendar}
        colours={
          guestMode()
            ? undefined
            : { donor, chosen: readColours(jar.get(COLOURS_COOKIE)?.value) }
        }
        admin={!!access?.isAdmin}
        editing={dashboardEditing(access, jar)}
        toggleEditing={toggleDashboardEdit}
      />
    </div>
  );
}
