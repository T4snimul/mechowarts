import Link from "next/link";
import { Eye, MessageSquare, UserRoundPen } from "lucide-react";
import SendChallenge from "@/components/challenges/send-challenge";
import FriendButton from "@/components/people/friend-button";
import { ProfileRow, sharedParts } from "@/components/people/profile-card";
import PageHeader from "@/components/shared/page-header";
import WarmLink from "@/components/shared/warm-link";
import { Button } from "@/components/ui/button";
import { friendStates } from "@/lib/friends/data";
import { districtName } from "@/lib/districts";
import { requireStudent } from "@/lib/student-session";
import { getScheduleAccess } from "@/lib/schedule/access";
import { seriesOfStudents } from "@/lib/schedule/admin-data";
import { studentDirectory } from "@/lib/student-directory";
import {
  directoryRows,
  type ProfileFieldRow,
} from "@/lib/student-profile-data";
import { visibleDetails } from "@/lib/student-profile";
import { shownBadges } from "@/lib/badges/shown";
import { loadLevels } from "@/lib/xp/data";
import StudentList from "./student-list";

export const metadata = { title: "Students" };
export default async function FamilyStudentsPage() {
  await requireStudent();
  const access = await getScheduleAccess();
  if (!access) return null;
  const viewer = access.studentId.slice(8);
  const [{ people, incomplete }, rows, seriesOf, friends] = await Promise.all([
    studentDirectory(viewer),
    directoryRows(),
    seriesOfStudents(),
    friendStates(viewer),
  ]);
  const graduate = access.graduatedSeries.includes(access.ownSeries);
  const canPlay = access.ownSeriesConfigured && !graduate;
  const byRoll = new Map<string, ProfileFieldRow[]>();
  for (const row of rows) {
    const fields = byRoll.get(row.roll) ?? [];
    fields.push(row);
    byRoll.set(row.roll, fields);
  }
  const everyone = people.map((person) => ({
    ...person,
    fields: visibleDetails(byRoll.get(person.roll) ?? [], viewer, person.roll),
    series: person.roll.slice(0, 2),
    friend: friends.get(person.roll) ?? "none",
  }));
  type Student = (typeof everyone)[number];
  const asking = everyone.filter(({ friend }) => friend === "received");
  // Friends are here even when they share nothing or have graduated, so that
  // there is a place to find and remove them. Other graduates have their page.
  const listed = everyone.filter(
    ({ roll, fields, friend }) =>
      friend === "friends" ||
      friend === "sent" ||
      (fields && !access.graduatedSeries.includes(seriesOf(roll))),
  );
  const [levels, badges] = await Promise.all([
    loadLevels(listed.flatMap(({ roll, fields }) => (fields ? [roll] : []))),
    shownBadges(rows, viewer),
  ]);
  const series = [...new Set(listed.map((p) => p.series))].sort().reverse();

  const sharing = listed.filter(({ fields }) => fields).length;
  const sharesOwn = listed.some(({ roll }) => roll === viewer);
  const mayPlay = ({ roll, friend }: Student) =>
    canPlay &&
    roll !== viewer &&
    friend === "none" &&
    seriesOf(roll) === access.ownSeries;

  const buttons = (person: Student) => {
    const { roll, name, friend } = person;
    if (roll === viewer)
      return (
        <Button asChild variant="outline">
          <Link href="/dashboard/profile">
            <UserRoundPen aria-hidden /> Edit my profile
          </Link>
        </Button>
      );
    return (
      <>
        {/* Whoever asks to be friends gets an answer first. */}
        {friend !== "received" && (
          <Button asChild variant="outline">
            <WarmLink
              cold
              href={"/dashboard/chat?thread=" + roll}
              aria-label={"Message " + name}
            >
              <MessageSquare aria-hidden /> Message
            </WarmLink>
          </Button>
        )}
        {seriesOf(roll) !== access.ownSeries || friend !== "none" ? (
          <FriendButton roll={roll} name={name} state={friend} />
        ) : (
          mayPlay(person) && <SendChallenge rolls={[roll]} name={name} />
        )}
      </>
    );
  };
  /** The same as pictures, in the row of the table. */
  const tools = (person: Student) =>
    person.roll !== viewer && (
      <>
        <Button asChild variant="ghost" size="icon" title="Message">
          <WarmLink
            cold
            href={"/dashboard/chat?thread=" + person.roll}
            aria-label={"Message " + person.name}
          >
            <MessageSquare aria-hidden className="text-action size-5" />
          </WarmLink>
        </Button>
        {mayPlay(person) && (
          <SendChallenge
            rolls={[person.roll]}
            name={person.name}
            className="text-action border-transparent bg-transparent px-2.5 [&>span]:sr-only [&>svg]:size-5"
          />
        )}
      </>
    );

  return (
    <div className="stack page-width">
      <PageHeader
        title={
          sharing > 1
            ? `${sharing} students share their profile`
            : sharing
              ? "One student shares their profile"
              : listed.length
                ? "Your friends are here"
                : "No shared profiles yet"
        }
        detail={
          !series.length
            ? "Students appear here when they choose to share. You can be the first."
            : graduate || sharesOwn
              ? "Your friends and students who share their profile are here."
              : "Your profile is private, so only your friends find you here."
        }
        actions={
          series.length > 0 && (
            <>
              {!graduate && !sharesOwn && (
                <Button asChild variant="outline">
                  <Link href="/dashboard/profile#audience">
                    <Eye aria-hidden /> Share mine
                  </Link>
                </Button>
              )}
              {canPlay && <SendChallenge />}
            </>
          )
        }
      >
        {!series.length && (
          <>
            <Button asChild>
              <Link href="/dashboard/profile#audience">Share my profile</Link>
            </Button>
            {canPlay && <SendChallenge />}
          </>
        )}
      </PageHeader>
      {incomplete && (
        <p role="status" className="text-muted-foreground text-sm">
          Some profiles could not be loaded. Refresh to try again.
        </p>
      )}
      {asking.length > 0 && (
        <section aria-label="Friend requests" className="sheet py-1!">
          <ul className="divide-line divide-y">
            {asking.map((person) => (
              <li key={person.roll}>
                <ProfileRow
                  name={person.name}
                  say="wants to be friends"
                  photo={person.image}
                  detail={person.roll}
                  badges={badges.get(person.roll)}
                  empty="No other details shared yet."
                  {...sharedParts(person.fields ?? [])}
                  tools={buttons(person)}
                >
                  {buttons(person)}
                </ProfileRow>
              </li>
            ))}
          </ul>
        </section>
      )}
      {series.length > 0 && (
        <StudentList
          groups={series.map((code) => ({
            title: code + " Series",
            members: listed
              .filter((p) => p.series === code)
              .map((p) => {
                const fields = p.fields ?? [];
                const values = (key: string) =>
                  fields.flatMap((f) => (f.key === key ? [f.value] : []));
                const towns = values("hometown").map(districtName);
                return {
                  id: p.roll,
                  name: p.name,
                  image: p.image,
                  keywords: [
                    p.roll,
                    p.roll.replace(/^(\d{2})(\d{2})/, "$1-$2-"),
                    ...fields.map((field) => field.value),
                  ],
                  facets: {
                    blood: values("bloodGroup"),
                    hometown: towns,
                    studied: fields.flatMap(({ place }) => place ?? []),
                    friends: p.friend === "friends" ? ["My friends"] : [],
                  },
                  // Only what this viewer may see leaves the server.
                  ...(p.fields && {
                    fields: fields.map(({ key, label, value }) => ({
                      key,
                      label,
                      value,
                    })),
                    level: levels.get(p.roll) ?? 1,
                  }),
                  town: towns[0],
                  badges: badges.get(p.roll),
                  buttons: buttons(p),
                  tools: tools(p),
                };
              }),
          }))}
        />
      )}
    </div>
  );
}
