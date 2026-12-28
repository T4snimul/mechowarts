import Link from "next/link";
import {
  Briefcase,
  Building2,
  IdCard,
  MapPin,
  MessageSquare,
  Plus,
} from "lucide-react";
import EmptyNote from "@/components/shared/empty-note";
import PersonCard from "@/components/shared/person-card";
import PersonDetails, {
  type PersonLine,
} from "@/components/shared/person-details";
import { profileIcons } from "@/components/shared/profile-icons";
import ViewLinks from "@/components/shared/view-links";
import { Button } from "@/components/ui/button";
import { loadGraduates, type Graduate } from "@/lib/alumni/data";
import { ALUMNI, jobLine, MARK_SERIES, placeLine } from "@/lib/alumni/words";
import { contactLink } from "@/lib/contact-links";
import { getScheduleAccess } from "@/lib/schedule/access";
import { requireStudent } from "@/lib/student-session";
import AlumniView from "./alumni-view";
import WorkplaceForm from "./workplace-form";

export const metadata = { title: "Alumni" };

export default async function AlumniPage({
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
  if (!access.graduatedSeries.length)
    return (
      <EmptyNote
        level="h1"
        title="No series has graduated yet"
        action={
          access.isAdmin && (
            <Button asChild>
              <Link href={MARK_SERIES}>Mark a series as graduated</Link>
            </Button>
          )
        }
      >
        Graduates will be here, on a map of where they work. The administrator
        marks a series when it finishes.
      </EmptyNote>
    );

  const roll = access.studentId.slice(8);
  const { graduates, incomplete } = await loadGraduates(access, roll);
  const me = graduates.find((person) => person.roll === roll);
  const map = view !== "people";
  const groups = access.graduatedSeries
    .toSorted((a, b) => b.localeCompare(a))
    .map((code) => ({
      title: code + " Series",
      members: graduates
        .filter(({ series }) => series === code)
        .map((person) => ({
          id: person.roll,
          name: person.name,
          image: person.image,
          work: person.work,
          keywords: [
            person.roll,
            code + " series",
            person.work?.company,
            person.work?.job,
            person.work?.city,
            person.work?.country,
            ...person.fields.map(({ value }) => value),
          ],
          card: (
            <GraduateCard
              person={person}
              viewer={roll}
              admin={access.isAdmin}
            />
          ),
        })),
    }));
  return (
    <div className="mx-auto flex max-w-[90rem] flex-col gap-5">
      <h1 className="sr-only">Alumni</h1>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ViewLinks
          label="Show graduates"
          guide="alumni-view"
          links={[
            { label: "Map", href: ALUMNI, open: map },
            { label: "People", href: ALUMNI + "?view=people", open: !map },
          ]}
        />
        <div className="flex flex-wrap gap-2">
          {access.isAdmin && (
            <WorkplaceForm>
              <Button variant={me && !me.work ? "outline" : "default"}>
                <Plus aria-hidden />
                Add a graduate
              </Button>
            </WorkplaceForm>
          )}
          {me && (
            <WorkplaceForm person={me} own>
              <Button
                data-guide="my-work"
                variant={me.work ? "outline" : "default"}
              >
                <MapPin aria-hidden />
                {me.work ? "Change my workplace" : "Add my workplace"}
              </Button>
            </WorkplaceForm>
          )}
        </div>
      </div>
      {incomplete && (
        <p role="status" className="text-muted-foreground text-sm">
          Some profiles could not be loaded. Refresh to try again.
        </p>
      )}
      {!map && !graduates.length ? (
        <EmptyNote title="No graduates to show yet">
          They appear here when they share their profile or add where they work.
        </EmptyNote>
      ) : (
        <AlumniView key={String(map)} groups={groups} map={map} />
      )}
    </div>
  );
}

function GraduateCard({
  person,
  viewer,
  admin,
}: {
  person: Graduate;
  viewer: string;
  admin: boolean;
}) {
  const { roll, name, series, work, fields, account } = person;
  const own = roll === viewer;
  const lines: PersonLine[] = [
    ...(work
      ? [
          { icon: Building2, label: "Works at", text: work.company },
          ...(work.job
            ? [{ icon: Briefcase, label: "Job", text: work.job }]
            : []),
          { icon: MapPin, label: "City", text: placeLine(work) },
        ]
      : []),
    { icon: IdCard, label: "Roll number", text: roll },
    ...fields.map(({ key, label, value }) => ({
      icon: profileIcons[key],
      label,
      text: value,
      href: contactLink(key, value),
    })),
  ];
  return (
    <PersonCard
      name={name}
      photo={person.image}
      detail={
        work ? (
          <>
            {jobLine(work)}
            <span className="block">
              {placeLine(work)}, {series} Series
            </span>
          </>
        ) : (
          series + " Series"
        )
      }
      actions={
        ((account && !own) || own || admin) && (
          <>
            {account && !own && (
              <Button asChild>
                <Link href={"/dashboard/chat?thread=" + roll}>
                  <MessageSquare aria-hidden />
                  Message
                </Link>
              </Button>
            )}
            {(own || admin) && (
              <WorkplaceForm person={person} own={own}>
                <Button variant="outline">
                  <MapPin aria-hidden />
                  {work ? "Change the workplace" : "Add the workplace"}
                </Button>
              </WorkplaceForm>
            )}
          </>
        )
      }
    >
      <PersonDetails lines={lines} />
    </PersonCard>
  );
}
