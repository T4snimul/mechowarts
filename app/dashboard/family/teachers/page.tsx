import Directory from "../directory";
import faculty from "@/data/ruet-faculty.json";
import directory from "@/data/ruet-teacher-contacts.json";
import { requireStudent, getStudentSession } from "@/lib/student-session";
import ProfileCard from "@/components/people/profile-card";
import { ArrowUpRight, Globe } from "lucide-react";
import { contactLines } from "../contact-lines";

export const metadata = { title: "Teachers" };
const contacts = new Map(
  directory.members.map((member) => [member.profile, member]),
);
const teachers = faculty
  .filter((t) => t.department === "MTE")
  .map((t) => ({ ...t, ...contacts.get(t.profile) }));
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
const rankOf = (t: { profile: string; designation: string }) =>
  (t.profile === HEAD.profile ? HEAD.title + ", " : "") + t.designation;

export default async function FamilyTeachersPage() {
  await requireStudent();
  if ((await getStudentSession())?.pendingApproval) return null;
  return (
    <div className="mx-auto flex max-w-[90rem] flex-col gap-6">
      <h1 className="sr-only">Teachers</h1>
      <Directory
        label="teachers"
        placeholder="Search teachers"
        // The head is a teacher of a rank too, and is in both.
        groups={[HEAD.title, ...groups].map((role) => ({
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
              card: (
                <ProfileCard
                  name={t.fullName}
                  photo={t.photo}
                  detail={rankOf(t)}
                  lines={contactLines(t)}
                  links={[
                    {
                      icon: Globe,
                      label: "RUET profile",
                      text: t.profile.replace("https://www.", ""),
                      href: t.profile,
                    },
                  ]}
                />
              ),
            })),
        }))}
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
