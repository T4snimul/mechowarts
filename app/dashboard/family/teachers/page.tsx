import faculty from "@/data/ruet-faculty.json";
import directory from "@/data/ruet-teacher-contacts.json";
import { ArrowUpRight, Globe } from "lucide-react";
import ProfileCard, {
  ProfileRow,
  type Profile,
} from "@/components/people/profile-card";
import { CourseTag } from "@/components/shared/course-part";
import PageHeader from "@/components/shared/page-header";
import { getScheduleAccess } from "@/lib/schedule/access";
import { getSemesterOptions, loadSemesterData } from "@/lib/schedule/queries";
import { requireStudent } from "@/lib/student-session";
import { contactLines, roomOf } from "../contact-lines";
import TeacherList from "./teacher-list";

export const metadata = { title: "Teachers" };
const contacts = new Map(
  directory.members.map((member) => [member.profile, member]),
);
type Teacher = (typeof faculty)[number] &
  Partial<(typeof directory.members)[number]>;
const everyone: Teacher[] = faculty.map((t) => ({
  ...t,
  ...contacts.get(t.profile),
}));
const teachers = everyone.filter((t) => t.department === "MTE");
// RUET lists who leads the department on its own page, not beside the rank.
const HEAD = { title: "Head", profile: "https://www.ruet.ac.bd/mfa_mte" };
const ranks = [
  "Professor",
  "Associate Professor",
  "Assistant Professor",
  "Lecturer",
];
const groups = [...new Set(teachers.map((t) => t.designation))].sort((a, b) => {
  const order = (role: string) =>
    ranks.includes(role) ? ranks.indexOf(role) : ranks.length;
  return order(a) - order(b) || a.localeCompare(b);
});

/** "Head, Associate Professor" */
const rankOf = (t: Pick<Teacher, "profile" | "designation">) =>
  (t.profile === HEAD.profile ? HEAD.title + ", " : "") + t.designation;

const profileOf = (t: Teacher): Profile => ({
  name: t.fullName,
  photo: t.photo,
  detail:
    rankOf(t) + (t.department === "MTE" ? "" : `, ${t.department} department`),
  lines: contactLines(t),
  links: [
    {
      icon: Globe,
      label: "RUET profile",
      text: t.profile.replace("https://www.", ""),
      href: t.profile,
    },
  ],
});

/** Who teaches the student now, with the codes of their courses. */
async function ownTeachers(series: string) {
  const active = (await getSemesterOptions(series, false)).find(
    ({ state }) => state === "active",
  );
  if (!active) return [];
  const { courses } = await loadSemesterData(active, null, true);
  const own = new Map<string, { photo?: string; codes: Set<string> }>();
  for (const { code, teachers } of courses)
    for (const { teacherName, photo } of teachers) {
      const known = own.get(teacherName) ?? { photo, codes: new Set<string>() };
      known.codes.add(code);
      own.set(teacherName, known);
    }
  return [...own].map(([name, { photo, codes }]) => ({
    name,
    photo,
    codes: [...codes],
    known: everyone.find(({ fullName }) => fullName === name),
  }));
}

export default async function FamilyTeachersPage() {
  await requireStudent();
  const access = await getScheduleAccess();
  if (!access) return null;
  const own = access.ownSeriesConfigured
    ? await ownTeachers(access.ownSeries)
    : [];
  return (
    <div className="stack page-width">
      <PageHeader
        title={
          own.length > 1
            ? `Your ${own.length} teachers come first`
            : own.length
              ? "Your teacher comes first"
              : "Teachers of the department"
        }
        detail={
          (own.length ? "Then everyone else in the department. " : "") +
          "Press a name for the number, the address and the office."
        }
      />
      <TeacherList
        groups={[
          {
            title: "Your teachers",
            members: own.map(({ name, photo, codes, known }) => ({
              id: known?.profile ?? name,
              name,
              own: true,
              keywords: [
                ...codes,
                known && rankOf(known),
                known?.office,
                known?.phone,
                known?.email,
              ],
              person: (
                <ProfileCard
                  {...(known ? profileOf(known) : { name, photo })}
                  tags={
                    <span className="mt-2 flex flex-wrap gap-1.5">
                      {codes.map((code) => (
                        <CourseTag key={code} code={code} />
                      ))}
                    </span>
                  }
                />
              ),
            })),
          },
          // The head is a teacher of a rank too, and is in both.
          ...[HEAD.title, ...groups].map((role) => ({
            title: role,
            members: teachers
              .filter((t) =>
                role === HEAD.title
                  ? t.profile === HEAD.profile
                  : t.designation === role,
              )
              .map((t) => ({
                id: t.profile,
                name: t.fullName,
                keywords: [rankOf(t), t.office, t.phone, t.email],
                person: (
                  <ProfileRow
                    {...profileOf(t)}
                    aside={roomOf(t.office)}
                    contacts="icons"
                  />
                ),
              })),
          })),
        ]}
      />
      <a
        href={directory.source}
        target="_blank"
        rel="noreferrer"
        className="section-link w-fit"
      >
        RUET directory <ArrowUpRight aria-hidden className="size-4" />
      </a>
    </div>
  );
}
