import Directory from "../directory";
import Link from "next/link";
import { MessageSquare, UserRoundPen } from "lucide-react";
import SendChallenge from "@/components/challenges/send-challenge";
import FriendButton from "@/components/people/friend-button";
import ProfileCard, { sharedParts } from "@/components/people/profile-card";
import EmptyNote from "@/components/shared/empty-note";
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

  const card = ({ roll, name, image, fields, friend }: Student) => (
    <ProfileCard
      name={name}
      photo={image}
      detail={roll + (fields ? ` · Level ${levels.get(roll) ?? 1}` : "")}
      badges={badges.get(roll)}
      empty="No other details shared yet."
      {...sharedParts(fields ?? [])}
    >
      {roll === viewer ? (
        <Button asChild variant="outline">
          <Link href="/dashboard/profile">
            <UserRoundPen aria-hidden /> Edit my profile
          </Link>
        </Button>
      ) : (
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
            canPlay && <SendChallenge rolls={[roll]} name={name} />
          )}
        </>
      )}
    </ProfileCard>
  );
  return (
    <div className="mx-auto flex max-w-[90rem] flex-col gap-6">
      <h1 className="sr-only">Students</h1>
      {incomplete && (
        <p role="status" className="text-muted-foreground text-sm">
          Some profiles could not be loaded. Refresh to try again.
        </p>
      )}
      {asking.length > 0 && (
        <section aria-labelledby="asking-title" className="grid gap-3">
          <h2 id="asking-title" className="text-section">
            Friend requests
          </h2>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-4">
            {asking.map((person) => (
              <li key={person.roll} className="min-w-0">
                {card(person)}
              </li>
            ))}
          </ul>
        </section>
      )}
      {!series.length ? (
        <EmptyNote
          title="No shared profiles yet"
          action={
            <div className="flex flex-wrap gap-2">
              <Button asChild>
                <Link href="/dashboard/profile#audience">Share my profile</Link>
              </Button>
              {canPlay && <SendChallenge />}
            </div>
          }
        >
          Students appear here when they choose to share. You can be the first.
        </EmptyNote>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <p className="text-muted-foreground max-w-prose text-base">
              Your friends and students who share their profile are here.
              {!graduate && !listed.some(({ roll }) => roll === viewer) && (
                <>
                  {" "}
                  <Link
                    href="/dashboard/profile#audience"
                    className="text-action underline max-lg:-my-2.5 max-lg:inline-block max-lg:py-2.5"
                  >
                    Share yours
                  </Link>
                </>
              )}
            </p>
            {canPlay && <SendChallenge />}
          </div>
          <Directory
            label="students"
            missing="Maybe they don’t share their profile. You can still find them in Chat."
            placeholder="Name, roll or school"
            orders={["Name, A to Z", "Roll number"]}
            orderBy="id"
            facets={[
              { key: "series", label: "Series", all: "Every series" },
              { key: "blood", label: "Blood group", all: "Any blood group" },
              { key: "hometown", label: "Hometown", all: "Any hometown" },
              { key: "studied", label: "Studied in", all: "Studied anywhere" },
              { key: "friends", label: "Friends", all: "Friends or not" },
            ]}
            groups={series.map((code) => ({
              title: code + " Series",
              members: listed
                .filter((p) => p.series === code)
                .map((p) => {
                  const fields = p.fields ?? [];
                  const values = (key: string) =>
                    fields.flatMap((f) => (f.key === key ? [f.value] : []));
                  return {
                    id: p.roll,
                    name: p.name,
                    keywords: [
                      p.roll,
                      p.roll.replace(/^(\d{2})(\d{2})/, "$1-$2-"),
                      ...fields.map((field) => field.value),
                    ],
                    facets: {
                      blood: values("bloodGroup"),
                      hometown: values("hometown").map(districtName),
                      studied: fields.flatMap(({ place }) => place ?? []),
                      friends: p.friend === "friends" ? ["My friends"] : [],
                    },
                    card: card(p),
                  };
                }),
            }))}
          />
        </>
      )}
    </div>
  );
}
