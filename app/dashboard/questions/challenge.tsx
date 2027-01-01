import Link from "next/link";
import PersonAvatar from "@/components/schedule/teacher-avatar";
import ListRow, { ListSection } from "@/components/shared/list-row";
import { foldName } from "@/components/shared/fold-cookie";
import Block from "@/components/shared/block";
import CoursePart from "@/components/shared/course-part";
import PageHeader from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import {
  challengeHref,
  explain,
  headline,
  SIZES,
  withWhom,
  type ChallengeView,
} from "@/lib/challenges/rules";
import { testHref } from "@/lib/questions/marking";
import { counted } from "@/lib/schedule/names";
import { cn } from "@/lib/utils";
import { PaperPage } from "./paper-page";
import {
  CallOff,
  KeepFresh,
  PlayAgain,
  SayNo,
  StartChallenge,
} from "./challenge-buttons";

type Player = ChallengeView["players"][number];

/** How far one player is, or their marks when this student may see them. */
const progress = ({ state, marks }: Player, count: number) =>
  ({
    waiting: "Not started",
    playing: "Answering now",
    done: marks === null ? "Finished" : `${marks} out of ${count}`,
    declined: "Not now",
    missed: "Did not play",
  })[state];

/** Everyone in a challenge, the best on top. */
export function Players({ view }: { view: ChallengeView }) {
  return (
    <Block title="Players" guide="challenge-players">
      <ul className="divide-line divide-y">
        {view.players.map((player) => (
          <li
            key={player.roll}
            className={cn(
              "flex min-h-16 items-center gap-3 rounded-sm px-2 py-2 text-base",
              player.me && "bg-selected font-semibold",
            )}
          >
            <PersonAvatar
              size="md"
              name={player.name}
              photo={player.image ?? undefined}
            />
            <span className="min-w-0 flex-1 wrap-anywhere">
              {player.me ? "You" : player.name}
            </span>
            <span
              className={cn(
                "shrink-0 text-right tabular-nums",
                player.marks === null && "text-muted-foreground text-sm",
              )}
            >
              {progress(player, view.count)}
            </span>
          </li>
        ))}
      </ul>
    </Block>
  );
}

/** One challenge: what it is about, who plays, and what to do now. */
export default function Challenge({
  view,
  now,
}: {
  view: ChallengeView;
  now: number;
}) {
  const { id, state, over, byMe, test, course, topics, players } = view;
  const others = players.filter(({ me }) => !me);
  const again = (
    <PlayAgain
      challenge={{
        course: course.code,
        topics,
        // One on few questions still asks for the size they chose.
        count: SIZES.find((size) => size >= view.count) ?? SIZES[0],
        rolls: others.map(({ roll }) => roll),
      }}
    />
  );
  return (
    <PaperPage>
      <PageHeader
        eyebrow={
          <span className="flex items-center gap-2">
            <CoursePart code={course.code} size="sm" />
            {"Challenge on " + course.title}
          </span>
        }
        title={headline(view)}
        detail={explain(view, now)}
      >
        {!over && state === "waiting" && <StartChallenge id={id} />}
        {!over && state === "playing" && (
          <Button asChild>
            <Link href={testHref(test!)}>Go on answering</Link>
          </Button>
        )}
        {over && again}
        {state === "done" && test && (
          <Button asChild variant={over ? "outline" : "default"}>
            <Link href={testHref(test)}>See your answers</Link>
          </Button>
        )}
        {!over && state === "waiting" && !byMe && (
          <SayNo id={id} from={view.from} />
        )}
        {!over && byMe && view.untouched && <CallOff id={id} />}
      </PageHeader>
      <Players view={view} />
      {state === "done" && !over && (
        <KeepFresh
          often={others.some((player) => player.state === "playing")}
        />
      )}
    </PaperPage>
  );
}

/** Whether this student still has to answer. */
export const isTurn = ({ over, state }: ChallengeView) =>
  !over && (state === "waiting" || state === "playing");

/** Every challenge of a student, those to answer on top. */
export function ChallengeList({ views }: { views: ChallengeView[] }) {
  if (!views.length)
    return (
      <p className="sheet text-muted-foreground text-base">
        Challenge classmates, and you all get the same questions. Each of you
        answers when it suits you, and nobody sees any marks before their own.
      </p>
    );
  const parts: [string, ChallengeView[]][] = [
    ["Your turn", views.filter(isTurn)],
    ["Waiting for others", views.filter((v) => !v.over && !isTurn(v))],
    ["Finished", views.filter(({ over }) => over)],
  ];
  return parts.map(
    ([title, shown]) =>
      !!shown.length && (
        <ListSection
          key={title}
          title={title}
          fold={foldName("challenges", title)}
          note={String(shown.length)}
        >
          {shown.map((view) => (
            <ListRow
              picture={<CoursePart code={view.course.code} />}
              key={view.id}
              href={challengeHref(view.id)}
              title={withWhom(view)}
              detail={`${counted(view.count, "question")} on ${view.about}`}
              aside={<Aside view={view} />}
            />
          ))}
        </ListSection>
      ),
  );
}

function Aside({ view }: { view: ChallengeView }) {
  if (isTurn(view))
    return (
      <span className="text-action font-semibold">
        {view.state === "playing" ? "Go on" : "Start"}
      </span>
    );
  const own = view.players.find(({ me }) => me)!;
  return (
    <>
      {view.over && (
        <span className="block font-semibold">{headline(view)}</span>
      )}
      {view.state === "done" && (
        <span className="text-muted-foreground">
          {view.held ? "Marks at 10 PM" : progress(own, view.count)}
        </span>
      )}
    </>
  );
}

/** One line on the question bank, so an invitation is not missed. */
export function Invitations({ views }: { views: ChallengeView[] }) {
  const waiting = views.filter(
    (view) => !view.byMe && isTurn(view) && view.state === "waiting",
  );
  const [first] = waiting;
  if (!first) return null;
  const link = "text-action underline";
  return (
    <p className="sheet border-l-action border-l-4 text-base">
      {waiting.length === 1 ? (
        <>
          <span className="font-semibold">{first.from}</span> challenges you to{" "}
          {counted(first.count, "question")} on {first.about}.{" "}
          <Link href={challengeHref(first.id)} className={link}>
            Open it
          </Link>
        </>
      ) : (
        <>
          <span className="font-semibold">{waiting.length} challenges</span>{" "}
          wait for you.{" "}
          <Link href="/dashboard/questions?view=challenges" className={link}>
            See them
          </Link>
        </>
      )}
    </p>
  );
}
