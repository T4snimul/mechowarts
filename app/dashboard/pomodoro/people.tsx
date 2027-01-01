"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";
import PersonAvatar from "@/components/schedule/teacher-avatar";
import { Button } from "@/components/ui/button";
import { SheetBody, SheetFooter } from "@/components/ui/sheet";
import type { FocusPerson } from "@/lib/focus/data";
import { minutesLeft, SHORTEST } from "@/lib/focus/format";
import { andOthers } from "@/lib/schedule/names";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/** The pictures of a few people, one over the other, and how many more. */
export function Faces({ people }: { people: FocusPerson[] }) {
  const shown = people.slice(0, people.length > 3 ? 2 : 3);
  const more = people.length - shown.length;
  const ring = "ring-sheet ring-2";
  return (
    <span className="flex -space-x-2" aria-hidden>
      {shown.map(({ roll, name, image }) => (
        <PersonAvatar
          key={roll}
          name={name}
          photo={image ?? undefined}
          className={ring}
        />
      ))}
      {more > 0 && (
        <span
          className={cn(
            "bg-sheet text-ink z-10 grid size-8 place-items-center rounded-full text-sm font-semibold tabular-nums",
            ring,
          )}
        >
          +{more}
        </span>
      )}
    </span>
  );
}

export const namesOf = (people: FocusPerson[]) =>
  andOthers(people.map(({ name }) => name));

function List({
  label,
  people,
  detail,
  onJoin,
  disabled,
}: {
  label: string;
  people: FocusPerson[];
  detail: (person: FocusPerson) => string;
  /** Without it there is nothing to press, as while a timer runs. */
  onJoin?: (person: FocusPerson) => void;
  disabled?: boolean;
}) {
  if (!people.length) return null;
  return (
    <section className="grid gap-1">
      <h2 className="text-section">{label}</h2>
      <ul className="divide-line divide-y">
        {people.map((person) => (
          <li key={person.roll} className="flex min-h-16 items-center gap-3">
            <PersonAvatar
              size="md"
              name={person.name}
              photo={person.image ?? undefined}
            />
            <span className="min-w-0 flex-1 py-2 wrap-anywhere">
              <span className="block text-base">{person.name}</span>
              <span className="text-muted-foreground block text-sm tabular-nums">
                {detail(person)}
              </span>
            </span>
            {onJoin && (
              <Button
                variant="outline"
                aria-label={"Join " + person.name}
                disabled={disabled}
                onClick={() => onJoin(person)}
              >
                Join
              </Button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

const courseOf = ({ course }: FocusPerson) => course ?? "General study";

/** Everyone of the series who is focusing now, and the way to join them. */
export default function People({
  people,
  now,
  series,
  active,
  end,
  open,
  pending,
  onJoin,
  onOpen,
  inPanel,
}: {
  people: FocusPerson[];
  now: number;
  series: string;
  /** The student's own timer runs or is paused, so there is nobody to join. */
  active: boolean;
  /** When their own timer ends. Whoever ends then too is with them. */
  end?: number;
  /** Others can see and join their timer. */
  open: boolean;
  pending: boolean;
  onJoin: (person: FocusPerson) => void;
  /** They let others join, or not any more. */
  onOpen: (open: boolean) => void;
  /** It fills a side panel, as on phones. */
  inPanel?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const left = (person: FocusPerson) => minutesLeft(person.endsAt, now);
  const together = people.filter((person) => person.endsAt === end);
  const others = people.filter((person) => person.endsAt !== end);
  const joinable = others.filter((person) => left(person) >= SHORTEST);
  const ending = others.filter((person) => left(person) < SHORTEST);
  // The time stays on one line when the column is narrow.
  const detail = (person: FocusPerson) =>
    `${courseOf(person)} · ${left(person)}\u00a0min\u00a0left`;
  async function invite() {
    const url = location.origin + "/dashboard/pomodoro";
    try {
      if (navigator.share)
        await navigator.share({
          title: "Focus timer",
          text: "Study with me. My timer is running now.",
          url,
        });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
      }
    } catch {
      // They closed the list of apps, or the browser doesn't allow it.
    }
  }
  const Body = inPanel ? SheetBody : "div";
  const Foot = inPanel ? SheetFooter : "div";
  return (
    <Body className={cn("text-base", !inPanel && "grid gap-5")}>
      <List label="With you" people={together} detail={courseOf} />
      {active ? (
        <List
          label={together.length ? "Also focusing" : "Focusing now"}
          people={others}
          detail={detail}
        />
      ) : (
        <>
          <List
            label="Focusing now"
            people={joinable}
            detail={detail}
            onJoin={onJoin}
            disabled={pending}
          />
          <List label="Nearly done" people={ending} detail={detail} />
        </>
      )}
      <div className="grid justify-items-start gap-3">
        {!people.length && (
          <h2 className="text-section">Nobody else is focusing now</h2>
        )}
        {!inPanel && (
          <Label
            data-guide="who-can-join"
            className="border-line min-h-11 w-full justify-between gap-4 border-t pt-3 text-base font-normal"
          >
            Let your series join you
            <Switch
              checked={open}
              disabled={pending}
              onCheckedChange={onOpen}
            />
          </Label>
        )}
        <p className="text-muted-foreground text-sm">
          {open
            ? `While your timer runs, ${series} Series sees your name, course and time left, and can join you.`
            : "Only you can see your timer" +
              (inPanel
                ? `. To let others join, change “Just me” to “${series} Series”.`
                : ".")}
        </p>
      </div>
      {open && (
        <Foot className={inPanel ? undefined : "-mt-3"}>
          <Button variant="outline" onClick={() => void invite()}>
            <Share2 aria-hidden />
            <span aria-live="polite">{copied ? "Link copied" : "Invite"}</span>
          </Button>
        </Foot>
      )}
    </Body>
  );
}
