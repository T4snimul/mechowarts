import Link from "next/link";
import {
  Building2,
  GraduationCap,
  MapPin,
  MessageSquare,
  Plus,
} from "lucide-react";
import EmptyNote from "@/components/shared/empty-note";
import WarmLink from "@/components/shared/warm-link";
import FriendButton from "@/components/people/friend-button";
import ProfileCard, {
  ProfileRow,
  sharedParts,
} from "@/components/people/profile-card";
import Block from "@/components/shared/block";
import PageHeader from "@/components/shared/page-header";
import ViewLinks from "@/components/shared/view-links";
import { Button } from "@/components/ui/button";
import { loadGraduates, type Graduate } from "@/lib/alumni/data";
import { ALUMNI, jobLine, MARK_SERIES, placeLine } from "@/lib/alumni/words";
import { friendStates } from "@/lib/friends/data";
import type { FriendState } from "@/lib/friends/rules";
import { getScheduleAccess } from "@/lib/schedule/access";
import { counted } from "@/lib/schedule/names";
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
  const [{ graduates, incomplete }, friends] = await Promise.all([
    loadGraduates(access, roll),
    friendStates(roll),
  ]);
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
              row={map}
              viewer={roll}
              admin={access.isAdmin}
              friend={
                person.account && person.series !== access.ownSeries
                  ? (friends.get(person.roll) ?? "none")
                  : undefined
              }
            />
          ),
        })),
    }));
  const working = graduates.flatMap(({ work }) => work ?? []);
  const countries = new Set(working.map(({ country }) => country)).size;
  const missing = graduates.length - working.length;
  const header = (
    <PageHeader
      title={
        !working.length
          ? "Where our graduates work"
          : countries > 1
            ? `From Rajshahi to ${countries} countries`
            : `${counted(working.length, "graduate")} on the map`
      }
      detail={
        working.length
          ? `${counted(working.length, "graduate")} put their work on the map.` +
            (missing ? ` ${missing} more did not yet.` : "")
          : "Graduates add their workplace themselves."
      }
    >
      <ViewLinks
        label="Show graduates"
        links={[
          { label: "Map", href: ALUMNI, open: map },
          { label: "People", href: ALUMNI + "?view=people", open: !map },
        ]}
      />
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
      {access.isAdmin && (
        <WorkplaceForm>
          <Button variant={me && !me.work ? "outline" : "default"}>
            <Plus aria-hidden />
            Add a graduate
          </Button>
        </WorkplaceForm>
      )}
    </PageHeader>
  );
  return (
    <div className={map ? "stack" : "stack page-width"}>
      {incomplete && (
        <p role="status" className="text-muted-foreground text-sm">
          Some profiles could not be loaded. Refresh to try again.
        </p>
      )}
      {!map && !graduates.length ? (
        <>
          {header}
          <Block>
            <EmptyNote title="No graduates to show yet">
              They appear here when they share their profile or add where they
              work.
            </EmptyNote>
          </Block>
        </>
      ) : (
        <AlumniView
          key={String(map)}
          groups={groups}
          map={map}
          header={header}
        />
      )}
    </div>
  );
}

function GraduateCard({
  person,
  row,
  viewer,
  admin,
  friend,
}: {
  person: Graduate;
  /** One line of the list beside the map. */
  row: boolean;
  viewer: string;
  admin: boolean;
  /** Missing for those they cannot ask. */
  friend?: FriendState;
}) {
  const { roll, name, series, work, fields, account } = person;
  const own = roll === viewer;
  const { lines, ...shared } = sharedParts(fields);
  const Person = row ? ProfileRow : ProfileCard;
  return (
    <Person
      name={name}
      photo={person.image}
      badges={person.badges}
      detail={
        <>
          {work && (
            <span className="text-ink block font-medium">{jobLine(work)}</span>
          )}
          {row && work ? placeLine(work) : `${series} Series · ${roll}`}
        </>
      }
      lines={[
        ...(work
          ? [{ icon: Building2, label: "Works in", text: placeLine(work) }]
          : []),
        // The row has no room for these.
        ...(row
          ? [
              {
                icon: GraduationCap,
                label: "Series",
                text: `${series}, ${roll}`,
              },
            ]
          : []),
        ...lines,
      ]}
      {...shared}
    >
      {((account && !own) || own || admin) && (
        <>
          {/* Whoever asks to be friends gets an answer first. */}
          {account && !own && friend !== "received" && (
            <Button asChild variant="outline">
              <WarmLink
                cold
                href={"/dashboard/chat?thread=" + roll}
                aria-label={"Message " + name}
              >
                <MessageSquare aria-hidden />
                Message
              </WarmLink>
            </Button>
          )}
          {friend && <FriendButton roll={roll} name={name} state={friend} />}
          {(own || admin) && (
            <WorkplaceForm person={person} own={own}>
              <Button variant="outline">
                <MapPin aria-hidden />
                {work ? "Change the workplace" : "Add the workplace"}
              </Button>
            </WorkplaceForm>
          )}
        </>
      )}
    </Person>
  );
}
