"use client";
import ConfirmAction from "@/components/shared/confirm-action";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Coffee,
  Lock,
  Pause,
  Play,
  Share2,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Choice from "@/components/shared/choice";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { changeFocus } from "@/lib/focus/change";
import { prepareChime } from "@/lib/focus/chime";
import { countdown, duration } from "@/lib/focus/format";
import {
  BREAK_MS,
  LENGTHS,
  restoreChoice,
  useFocus,
  useFocusSession,
  type FocusChoice,
} from "@/lib/focus/store";
import type {
  activeTimer,
  FocusPerson,
  focusToday,
  tags,
} from "@/lib/focus/data";
import { useFocusPeople } from "@/lib/focus/use-people";
import { cn } from "@/lib/utils";
import { FOCUS_XP_LIMIT } from "@/lib/xp/levels";
import People, { Faces, namesOf } from "./people";

const TICKS = 60;
const PILL =
  "hover:border-dash border-line rounded-full px-4 text-base font-medium";

/** A dial with sixty marks. They go out one by one as the time runs down. */
function Dial({ share }: { share: number }) {
  const left = Math.ceil(share * TICKS);
  return (
    <svg
      viewBox="0 0 200 200"
      className="absolute inset-0 size-full"
      strokeLinecap="round"
      aria-hidden
    >
      {Array.from({ length: TICKS }, (_, i) => (
        <line
          key={i}
          x1="100"
          x2="100"
          y1="3"
          y2={i % 5 ? 11 : 16}
          strokeWidth="2"
          transform={`rotate(${(i * 360) / TICKS} 100 100)`}
          className={
            "transition-colors duration-300 " +
            (i < left ? "stroke-action" : "stroke-line")
          }
        />
      ))}
    </svg>
  );
}

/** The one big round button of the timer, with its name under it. */
function RoundButton({
  icon: Icon,
  label,
  ...props
}: { icon: LucideIcon; label: string } & Pick<
  React.ComponentProps<"button">,
  "disabled" | "onClick"
>) {
  return (
    <button
      type="button"
      data-guide="timer"
      className="group text-ink flex flex-col items-center gap-2 rounded-xl text-base font-semibold disabled:opacity-60"
      {...props}
    >
      <span className="bg-action text-on-action group-hover:bg-primary-hover grid size-18 place-items-center rounded-full transition-colors">
        <Icon aria-hidden className="size-7 fill-current" />
      </span>
      {label}
    </button>
  );
}

export default function FocusTimer({
  roll,
  courses,
  initial,
  selected,
  today,
  series,
  people: initialPeople,
  serverNow,
}: {
  roll: string;
  courses: Awaited<ReturnType<typeof tags>>;
  initial: Awaited<ReturnType<typeof activeTimer>>["session"];
  selected?: string;
  /** Sessions finished today. */
  today: Awaited<ReturnType<typeof focusToday>>;
  /** The series the student studies with. */
  series: string;
  /** Who else of it is focusing now. */
  people: FocusPerson[];
  serverNow: number;
}) {
  const router = useRouter();
  const session = useFocusSession({ session: initial, now: serverNow });
  const {
    guess,
    breakEndsAt,
    finished,
    endedId,
    choice,
    setBreak,
    choose,
    sync,
  } = useFocus();
  const rest = session ? null : breakEndsAt;
  // The course in the address comes first, until another one is chosen.
  const [linked, setLinked] = useState(selected);
  const last = linked ?? choice?.courseId;
  const tag = courses.find((c) => c.id === last)?.id ?? null;
  const length = choice?.minutes ?? 25;
  const chosen = { minutes: length, courseId: tag, open: !!choice?.open };
  const pick = (part: Partial<FocusChoice>) => {
    setLinked(undefined);
    choose({ ...chosen, ...part });
  };
  const open = session ? session.open : chosen.open;
  const {
    people,
    now: seenAt,
    look,
  } = useFocusPeople(initialPeople, serverNow);
  const [showing, setShowing] = useState(false);
  const minutes = session?.minutes ?? length;
  const course = session ? (session.courseId ?? "none") : (tag ?? "none");
  const [now, setNow] = useState(serverNow);
  const pending = !!guess;
  const [error, setError] = useState("");
  // Until the server has counted the session, its XP is not known.
  const earned = today.lastId && today.lastId === endedId ? today.lastXp : 0;
  const limit =
    today.minutes >= FOCUS_XP_LIMIT
      ? " You have earned all the focus XP for today."
      : "";
  const notice =
    error ||
    (finished === "focus"
      ? "Focus complete." +
        (earned
          ? ` You earned ${earned} XP.`
          : " Your study time has been recorded.") +
        limit
      : finished === "break"
        ? "Break over. Ready to focus?"
        : "");
  const end = session?.endsAt?.getTime() ?? rest;
  const total = rest ? BREAK_MS : minutes * 60000;
  const left =
    session?.pausedMs ??
    (end ? Math.min(total, Math.max(0, end - now)) : total);
  useEffect(restoreChoice, []);
  useEffect(
    () => sync({ session: initial, now: serverNow }),
    [initial, serverNow, sync],
  );
  // FocusClock in the layout ends the session. This only redraws the dial.
  useEffect(() => {
    if (!end) return;
    const tick = () => setNow(Date.now());
    const timer = setInterval(tick, 250);
    tick();
    return () => clearInterval(timer);
  }, [end]);
  async function run(
    action: Parameters<typeof changeFocus>[1],
    joinedEnd?: number,
  ) {
    if (pending) return;
    setError("");
    setNow(Date.now());
    const result = await changeFocus(roll, action, joinedEnd);
    if (!result) setError("Couldn’t update the timer. Refresh and try again.");
    else if (!result.session) {
      if (action.type === "join") {
        setError("That session is over. Join someone else, or start your own.");
        void look();
      } else router.refresh();
    }
  }
  const active = !!session || !!rest;
  function startFocus() {
    pick({});
    void run({ type: "start", ...chosen });
  }
  function join({ id, endsAt }: FocusPerson) {
    setShowing(false);
    setBreak(null);
    // The next session is open too, so they can go on together. It isn't saved:
    // after a reload the student's own choice is back.
    useFocus.setState({ choice: { ...chosen, open: true } });
    void run({ type: "join", id, courseId: tag }, endsAt);
  }
  const together = people.filter((person) => person.endsAt === end);
  const faces = session ? together : people;
  const list = (inPanel?: boolean) => (
    <People
      inPanel={inPanel}
      people={people}
      now={seenAt}
      series={series}
      active={!!session}
      end={session?.endsAt?.getTime()}
      open={open}
      pending={pending}
      onJoin={join}
    />
  );
  function startBreak() {
    prepareChime();
    setError("");
    const time = Date.now();
    setNow(time);
    setBreak(time + BREAK_MS);
  }
  const breakFirst = finished === "focus";
  return (
    <div className="mx-auto grid min-h-full max-w-6xl content-center lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-x-8 xl:grid-cols-[1fr_22rem_1fr]">
      <section className="mx-auto flex w-full max-w-sm min-w-0 flex-col items-center gap-6 xl:col-start-2">
        <h1 className="sr-only">Focus timer</h1>
        <div className="flex max-w-full justify-center gap-2">
          <Choice
            label="Studying for"
            className={PILL}
            value={course}
            onChange={(id) => pick({ courseId: id === "none" ? null : id })}
            disabled={active || pending}
            options={[
              ["none", "General study"],
              ...courses.map((c) => [c.id, c.code + " · " + c.title] as const),
            ]}
          />
          <Choice
            label="Who can join"
            className={cn(PILL, "shrink-0")}
            value={open ? "open" : "alone"}
            onChange={(value) => {
              pick({ open: value === "open" });
              if (session)
                void run({
                  type: "share",
                  id: session.id,
                  open: value === "open",
                });
            }}
            disabled={pending}
            options={[
              ["alone", "Just me", <Lock key="icon" aria-hidden />],
              ["open", series + " Series", <Users key="icon" aria-hidden />],
            ]}
          />
        </div>
        <div className="@container relative grid aspect-square w-full max-w-[clamp(12rem,calc(100dvh-30rem),24rem)] place-items-center">
          <Dial share={Math.min(1, left / total)} />
          <div className="text-center">
            <p className="text-muted-foreground text-base">
              {rest ? "Short break" : session?.pausedMs ? "Paused" : "Focus"}
            </p>
            <div
              role="timer"
              className="text-[clamp(3.25rem,min(17vw,11dvh),5.5rem)] leading-none font-semibold tracking-tight tabular-nums"
            >
              {countdown(left)}
            </div>
            {/* Room for the faces, so the time never moves when they come. Wide
              screens have the list beside the dial instead. */}
            <div className="mt-1 grid h-8 place-items-center">
              <Sheet open={showing} onOpenChange={setShowing}>
                {(!!faces.length || open) && (
                  <SheetTrigger asChild>
                    <button
                      type="button"
                      aria-label={
                        faces.length
                          ? (session ? "With " : "Focusing now: ") +
                            namesOf(faces) +
                            ". Show everyone"
                          : "Invite others"
                      }
                      className="text-muted-foreground relative flex items-center gap-2 rounded-full text-sm after:absolute after:-inset-1.5 lg:hidden"
                    >
                      {faces.length ? (
                        <>
                          <Faces people={faces} />
                          <span className="hidden @xs:inline">
                            {session ? "with you" : "focusing now"}
                          </span>
                        </>
                      ) : (
                        <>
                          <Share2 aria-hidden className="size-4" />
                          Invite
                        </>
                      )}
                    </button>
                  </SheetTrigger>
                )}
                <SheetContent className="lg:hidden">
                  <SheetHeader>
                    <SheetTitle>Study together</SheetTitle>
                    <SheetDescription>
                      Join someone and you both finish at the same time.
                    </SheetDescription>
                  </SheetHeader>
                  {list(true)}
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
        {/* Hidden rather than removed, so the dial never jumps. */}
        <div
          role="group"
          aria-label="Session length"
          className={"flex gap-2 " + (active ? "invisible" : "")}
        >
          {LENGTHS.map((m) => (
            <button
              type="button"
              key={m}
              aria-pressed={minutes === m}
              disabled={active || pending}
              onClick={() => pick({ minutes: m })}
              className="text-muted-foreground aria-pressed:bg-selected aria-pressed:text-action hover:text-ink h-11 rounded-full px-4 text-base aria-pressed:font-semibold"
            >
              {m} min
            </button>
          ))}
        </div>
        <div className="flex min-h-36 flex-col items-center gap-2">
          {session ? (
            <>
              <RoundButton
                icon={session.endsAt ? Pause : Play}
                label={session.endsAt ? "Pause" : "Resume"}
                disabled={pending}
                onClick={() =>
                  run({
                    type: session.endsAt ? "pause" : "resume",
                    id: session.id,
                  })
                }
              />
              <ConfirmAction
                title="Reset this focus session?"
                description="This stops the timer. Time from an unfinished session won’t count toward your study totals."
                confirm="Reset timer"
                onConfirm={() => void run({ type: "cancel", id: session.id })}
              >
                <Button
                  disabled={pending}
                  variant="ghost"
                  className="text-muted-foreground text-base"
                >
                  Reset
                </Button>
              </ConfirmAction>
            </>
          ) : rest ? (
            <Button
              size="lg"
              variant="outline"
              className="text-base"
              onClick={() => setBreak(null)}
            >
              End break
            </Button>
          ) : (
            <>
              <RoundButton
                icon={breakFirst ? Coffee : Play}
                label={breakFirst ? "5 min break" : "Start focus"}
                disabled={pending}
                onClick={breakFirst ? startBreak : startFocus}
              />
              <Button
                variant="ghost"
                className="text-muted-foreground text-base"
                disabled={pending}
                onClick={breakFirst ? startFocus : startBreak}
              >
                {breakFirst ? "Start focus" : "5 min break"}
              </Button>
            </>
          )}
        </div>
        <p
          role="status"
          className="text-muted-foreground text-center text-base"
        >
          {notice ||
            (session && together.length
              ? `With ${namesOf(together)}.`
              : today.count
                ? duration(today.minutes) +
                  " today in " +
                  today.count +
                  (today.count === 1 ? " session." : " sessions.") +
                  limit
                : "Only finished sessions count toward your totals.")}
        </p>
      </section>
      <aside
        aria-label="Study together"
        // It starts beside the top of the dial and stays there as people come.
        className="border-line mt-16 self-start border-l pl-6 max-lg:hidden xl:max-w-80"
      >
        {list()}
      </aside>
    </div>
  );
}
