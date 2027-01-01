import { contactLines, roomOf } from "../contact-lines";
import { ArrowUpRight, Contact } from "lucide-react";
import { requireStudent } from "@/lib/student-session";
import { getScheduleAccess } from "@/lib/schedule/access";
import { getStaffRows } from "@/lib/student-profile-data";
import { ProfileRow } from "@/components/people/profile-card";
import PageHeader from "@/components/shared/page-header";
import directory from "@/data/ruet-staff.json";
import StaffList from "./staff-list";

export const metadata = { title: "Staff" };

/** What somebody of this role can help with. */
const helps: [RegExp, string][] = [
  [/technician/i, "Machines and tools in the labs"],
  [/lab/i, "Lab keys and equipment"],
  [/officer|office/i, "Forms, certificates and notices"],
];
const helpOf = (role?: string | null) =>
  helps.find(([word]) => role && word.test(role))?.[1];

function normalized(value: string) {
  return value.toLowerCase().replace(/[.\s-]+/g, "");
}

export default async function FamilyStaffPage() {
  await requireStudent();
  const access = await getScheduleAccess();
  if (!access) return null;
  const rows = await getStaffRows();
  const local = rows.filter(
    (row) =>
      !directory.members.some(
        (member) =>
          normalized(row.name) === normalized(member.name) &&
          (!row.role || normalized(row.role) === normalized(member.role)) &&
          (!row.contact ||
            [member.email, member.phone, member.office].some(
              (value) => normalized(value) === normalized(row.contact!),
            )),
      ),
  );
  return (
    <div className="stack page-width">
      <PageHeader
        title="Who can help you?"
        detail="The office and the labs of the department. Press a name for the number and the address."
      />
      <StaffList
        groups={[
          {
            title: "Officers and staff",
            members: directory.members.map((member) => ({
              id: member.id,
              name: member.name,
              keywords: [
                helpOf(member.role),
                member.role,
                member.office,
                member.phone,
                member.email,
              ],
              person: (
                <ProfileRow
                  lead={helpOf(member.role)}
                  name={member.name}
                  photo={member.photo}
                  detail={member.role}
                  lines={contactLines(member)}
                  aside={roomOf(member.office)}
                  contacts="words"
                />
              ),
            })),
          },
          {
            title: "Additional staff",
            members: local.map((row) => ({
              id: row.id,
              name: row.name,
              keywords: [helpOf(row.role), row.role, row.contact],
              person: (
                <ProfileRow
                  lead={helpOf(row.role)}
                  name={row.name}
                  detail={row.role}
                  aside={row.contact || "Contact not listed"}
                  lines={[
                    {
                      icon: Contact,
                      label: "Contact",
                      text: row.contact || "Contact not listed",
                    },
                  ]}
                />
              ),
            })),
          },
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
