"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlarmClockPlus,
  Coffee,
  History,
  Lock,
  Pause,
  Play,
  Share2,
  Square,
  Timer,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Bench from "@/components/shared/bench";
import Choice from "@/components/shared/choice";
import CoursePart from "@/components/shared/course-part";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { changeFocus } from "@/lib/focus/change";
import { prepareChime } from "@/lib/focus/chime";
import {
  countdown,
  duration,
  LONGEST_BREAK,
  minutesLeft,
  SHORTEST_BREAK,
} from "@/lib/focus/format";
import {
  BREAKS,
  extraMinutes,
  LENGTHS,
  restoreChoice,
  restoreSettings,
  useFocus,
  useFocusSession,
  type FocusChoice,
} from "@/lib/focus/store";
import type {
  activeTimer,
  FocusPerson,
  focusToday,
  RecentSession,
  tags,
} from "@/lib/focus/data";
import { useFocusPeople } from "@/lib/focus/use-people";
import { formatTime12, timeInDhaka } from "@/lib/schedule/dates";
import { useNow } from "@/lib/use-now";
import { cn } from "@/lib/utils";
import CourseList from "./course-list";
import type { CourseNames } from "./course-names";
import Dial from "./dial";
import ExtraTime from "./extra-time";
import People, { Faces, namesOf } from "./people";
import Sessions from "./sessions";
import Week from "./week";

const PILL = "rounded-full px-4 text-base font-medium";

const LENGTH =
  "text-ink enabled:hover:border-dash border-line aria-pressed:border-action aria-pressed:bg-sheet h-11 rounded-full border px-2.5 text-base whitespace-nowrap min-[25rem]:px-4";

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

/** A quiet button beside the round one, with its name on the same line. */
function SideButton({
  icon: Icon,
  label,
  ...props
}: { icon: LucideIcon; label: string } & React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      className="text-muted-foreground hover:text-ink flex flex-col items-center justify-self-center rounded-xl text-sm font-medium transition-colors disabled:opacity-60"
      {...props}
    >
      <span className="grid size-11 place-items-center">
        <Icon aria-hidden className="size-5" />
      </span>
      {label}
    </button>
  );
}

export default function FocusTimer({
  roll,
  courses,
  names = {},
  initial,
  selected,
  today,
  sessions,
  date,
  series,
  people: initialPeople,
  serverNow,
}: {
  roll: string;
  courses: Awaited<ReturnType<typeof tags>>;
  /** What they are called, by their codes. */
  names?: CourseNames;
  initial: Awaited<ReturnType<typeof activeTimer>>["session"];
  selected?: string;
  /** Sessions finished today. */
  today: ReturnType<typeof focusToday>;
  /** The ones of the last seven days, which can be corrected. */
  sessions: RecentSession[];
  /** Today in Dhaka. */
  date: string;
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
    endedExtra,
    mode,
    choice,
    settings,
    startBreak,
    endBreak,
    setMode,
    choose,
    set,
    sync,
  } = useFocus();
  const rest = session ? null : breakEndsAt;
  /** The dial is about the break: one that runs, or the next one. */
  const resting = !session && (!!rest || mode === "break");
  const { breakMinutes } = settings;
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
  /** The extra time of the session that runs, or of the next one. */
  const extra = session ? session.extra : extraMinutes(settings);
  const minutes = session ? session.minutes - session.extra : length;
  const course = session ? (session.courseId ?? "none") : (tag ?? "none");
  const [now, setNow] = useState(serverNow);
  const pending = !!guess;
  /** What the last press led to, when it is not what one would expect. */
  const [message, setMessage] = useState("");
  // Until the server has counted the session, its XP is not known.
  const earned = today.lastId && today.lastId === endedId ? today.lastXp : 0;
  const limit = today.full
    ? " You have earned all the focus XP for today."
    : "";
  const notice =
    message ||
    (finished === "focus"
      ? (endedExtra
          ? `The timer stopped after ${duration(endedExtra)} of extra time.`
          : "Focus complete.") +
        (earned
          ? ` You earned ${earned} XP.`
          : " Your study time has been recorded.") +
        limit
      : finished === "break"
        ? "Break over. Ready to focus?"
        : "");
  const end = session?.endsAt?.getTime() ?? rest;
  const planned = (resting ? breakMinutes : minutes) * 60000;
  /** Until it ends by itself, so with the extra time. */
  const untilEnd = session?.pausedMs ?? (end ? Math.max(0, end - now) : null);
  const extraMs = (session?.extra ?? 0) * 60000;
  /** Below zero the time is up, and it is the extra time so far. */
  const left =
    untilEnd === null ? planned : Math.min(planned, untilEnd - extraMs);
  const over = !!extraMs && left < 0;
  // In extra time the dial shows how much of that is left.
  const total = over ? extraMs : planned;
  useEffect(restoreChoice, []);
  useEffect(restoreSettings, []);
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
    setMessage("");
    setNow(Date.now());
    const result = await changeFocus(roll, action, joinedEnd);
    if (!result)
      setMessage("Couldn’t update the timer. Refresh and try again.");
    else if (!result.session) {
      if (action.type === "join") {
        setMessage(
          "That session is over. Join someone else, or start your own.",
        );
        void look();
        return;
      }
      if (result.counted !== undefined)
        setMessage(
          result.counted
            ? `Stopped. ${duration(result.counted)} counted.`
            : "Stopped before the first full minute, so nothing was counted.",
        );
      router.refresh();
    }
  }
  const active = !!session || !!rest;
  const minute = useNow(serverNow);
  /** When the time is up. A paused timer doesn't know. */
  const doneAt = session?.pausedMs
    ? null
    : active
      ? end && end - extraMs
      : minute + planned;
  function startFocus() {
    pick({});
    void run({ type: "start", ...chosen, extra });
  }
  function join({ id, endsAt }: FocusPerson) {
    setShowing(false);
    endBreak();
    // The next session is open too, so they can go on together. It isn't saved:
    // after a reload the student's own choice is back.
    useFocus.setState({ choice: { ...chosen, open: true } });
    void run({ type: "join", id, courseId: tag, extra }, endsAt);
  }
  // Their own extra time comes after the end they share.
  const sharedEnd = session?.endsAt
    ? session.endsAt.getTime() - extraMs
    : undefined;
  const together = people.filter((person) => person.endsAt === sharedEnd);
  const faces = session ? together : people;
  /** Lets the series see the timer that runs, and the next ones, or not. */
  function share(open: boolean) {
    pick({ open });
    if (session) void run({ type: "share", id: session.id, open });
  }
  const list = (inPanel?: boolean) => (
    <People
      inPanel={inPanel}
      people={people}
      now={seenAt}
      series={series}
      active={!!session}
      end={sharedEnd}
      open={open}
      pending={pending}
      onJoin={join}
      onOpen={share}
    />
  );
  function rests() {
    prepareChime();
    setMessage("");
    setNow(Date.now());
    startBreak();
  }
  function turnTo(next: typeof mode) {
    setMessage("");
    setMode(next);
  }
  const setLength = (m: number) =>
    resting ? set({ breakMinutes: m }) : pick({ minutes: m });
  const paused = !!session && !session.endsAt;
  const pauseOrResume = {
    icon: paused ? Play : Pause,
    label: paused ? "Resume" : "Pause",
    disabled: pending,
    onClick: () =>
      void run({ type: paused ? "resume" : "pause", id: session!.id }),
  };
  // It doesn't ask first: the time so far is kept.
  const stop = {
    icon: Square,
    label: "Stop",
    disabled: pending,
    onClick: () => void run({ type: "stop", id: session!.id }),
  };
  return (
    // The whole page is the bench, so it takes the padding of the page too.
    <Bench
      as="div"
      className="-mx-4.5 -mt-6 -mb-[calc(1.5rem+var(--timer-room))] grid min-h-[calc(100%+3rem+var(--timer-room))] content-center rounded-none px-4.5 py-5 sm:px-4.5 sm:py-5 lg:-mx-7.5 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-x-8 lg:px-7.5 xl:grid-cols-[16.5rem_minmax(0,1fr)_17.5rem]"
    >
      <CourseList
        courses={courses}
        names={names}
        value={session ? session.courseId : tag}
        onChange={(courseId) => pick({ courseId })}
        disabled={active || pending}
        className="max-xl:hidden"
      />
      {/* The rows keep their height, so the dial never jumps. */}
      <section className="relative mx-auto grid w-full max-w-sm min-w-0 grid-cols-[minmax(0,1fr)] grid-rows-[auto_auto_minmax(2.75rem,auto)_6.5rem_minmax(1.5rem,auto)] justify-items-center gap-y-3 self-center lg:max-w-[26rem]">
        <h1 className="sr-only">Focus timer</h1>
        <div className="flex max-w-full justify-center gap-2 xl:hidden">
          <Choice
            label="Studying for"
            className={PILL}
            value={course}
            onChange={(id) => pick({ courseId: id === "none" ? null : id })}
            disabled={active || pending}
            options={[
              ["none", "General study"],
              ...courses.map(
                ({ id, code }) =>
                  [
                    id,
                    code,
                    <CoursePart
                      key="part"
                      code={code}
                      lab={names[code]?.lab}
                      size="xs"
                    />,
                  ] as const,
              ),
            ]}
          />
          <Choice
            label="Who can join"
            className={cn(PILL, "shrink-0 lg:hidden")}
            value={open ? "open" : "alone"}
            onChange={(value) => share(value === "open")}
            disabled={pending}
            options={[
              ["alone", "Just me", <Lock key="icon" aria-hidden />],
              ["open", series + " Series", <Users key="icon" aria-hidden />],
            ]}
          />
        </div>
        {/* As large as the screen has room for, so that nobody has to scroll. A
            phone has its tabs below too. */}
        <div className="@container relative grid aspect-square w-full max-w-[clamp(12rem,calc(100dvh-28rem),24rem)] place-items-center lg:max-w-[clamp(12rem,calc(100dvh-24rem),26rem)] xl:row-span-2 xl:row-start-1 xl:max-w-[clamp(12rem,calc(100dvh-20rem),26rem)]">
          <Dial
            left={(over ? extraMs + left : left) / 60000}
            total={total / 60000}
            onTurn={active || pending ? undefined : setLength}
            {...(resting && {
              label: "Break time",
              min: SHORTEST_BREAK,
              max: LONGEST_BREAK,
            })}
          />
          <div className="text-center">
            <p className="text-muted-foreground text-base">
              {resting
                ? "Break"
                : paused
                  ? "Paused"
                  : over
                    ? "Extra time"
                    : "Focus"}
            </p>
            <div
              role="timer"
              className={cn(
                "leading-none font-semibold tracking-tight tabular-nums",
                // It stays clear of the marks. The second ring, and a third
                // figure for the minutes, leave less room.
                total <= 60 * 60000 && !over
                  ? "text-[clamp(1.75rem,21cqw,5.5rem)]"
                  : left > 99 * 60000
                    ? "text-[clamp(1.75rem,16cqw,5.5rem)]"
                    : "text-[clamp(1.75rem,19cqw,5.5rem)]",
              )}
            >
              {countdown(left)}
            </div>
            <p className="text-muted-foreground mt-1 h-5 text-sm tabular-nums">
              {!over &&
                !!doneAt &&
                "done at " + formatTime12(timeInDhaka(new Date(doneAt)))}
            </p>
            {/* Room for the faces, so the time never moves when they come. Wide
              screens have the list beside the dial instead. */}
            <div className="grid h-8 place-items-center lg:hidden">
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
        <div
          role="group"
          aria-label={resting ? "Break length" : "Session length"}
          className={cn(
            "col-start-1 row-start-3 flex gap-1 min-[25rem]:gap-2",
            active && "invisible",
          )}
        >
          {(resting ? BREAKS : LENGTHS).map((m) => (
            <button
              type="button"
              key={m}
              aria-pressed={(resting ? breakMinutes : minutes) === m}
              disabled={active || pending}
              onClick={() => setLength(m)}
              className={cn(LENGTH, "aria-pressed:font-semibold")}
            >
              {m} min
            </button>
          ))}
          {!resting && (
            <Sheet>
              <SheetTrigger asChild>
                <button
                  type="button"
                  disabled={active || pending}
                  aria-label={
                    extra ? `Extra time, up to ${extra} minutes` : "Extra time"
                  }
                  className={cn(
                    LENGTH,
                    "flex items-center gap-1.5",
                    extra && "border-action bg-sheet font-semibold",
                  )}
                >
                  <AlarmClockPlus aria-hidden className="size-4 shrink-0" />
                  {extra ? "+" + extra : "Extra"}
                </button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Extra time</SheetTitle>
                  <SheetDescription>
                    When your time is up, the timer can go on and count until
                    you stop it.
                  </SheetDescription>
                </SheetHeader>
                <ExtraTime />
              </SheetContent>
            </Sheet>
          )}
        </div>
        <div className="col-start-1 row-start-4 grid w-full grid-cols-[1fr_auto_1fr] items-end gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <SideButton icon={History} label="Your sessions" />
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Your sessions</SheetTitle>
                <SheetDescription>
                  The last seven days. Add what the timer missed, or correct
                  what is wrong.
                </SheetDescription>
              </SheetHeader>
              <SheetBody>
                <Sessions
                  names={names}
                  roll={roll}
                  sessions={sessions}
                  courses={courses}
                  today={date}
                />
              </SheetBody>
            </SheetContent>
          </Sheet>
          {session ? (
            <>
              {/* Once the time is up, stopping is what comes next. */}
              <RoundButton {...(over ? stop : pauseOrResume)} />
              <SideButton {...(over ? pauseOrResume : stop)} />
            </>
          ) : rest ? (
            <Button
              size="lg"
              variant="outline"
              className="self-center text-base"
              onClick={endBreak}
            >
              End break
            </Button>
          ) : (
            <>
              <RoundButton
                icon={resting ? Coffee : Play}
                label={resting ? "Start break" : "Start focus"}
                disabled={pending}
                onClick={resting ? rests : startFocus}
              />
              {/* It only turns the dial to the other one. */}
              <SideButton
                icon={resting ? Timer : Coffee}
                label={resting ? "Focus" : "Break"}
                disabled={pending}
                onClick={() => turnTo(resting ? "focus" : "break")}
              />
            </>
          )}
        </div>
        <p
          role="status"
          className={cn(
            "text-muted-foreground col-start-1 text-center text-base",
            // While it runs there are no lengths to choose, so it takes their place.
            active ? "row-start-3 self-center" : "row-start-5",
          )}
        >
          {notice ||
            (over
              ? `It stops by itself in ${duration(
                  minutesLeft(extraMs + left, 0),
                )}.`
              : session && together.length
                ? `With ${namesOf(together)}.`
                : today.count
                  ? duration(today.minutes) +
                    " today in " +
                    today.count +
                    (today.count === 1 ? " session." : " sessions.") +
                    limit
                  : active
                    ? ""
                    : "Turn the dial to set your time.")}
        </p>
      </section>
      <aside
        aria-label="Study together"
        // It starts beside the top of the dial and stays there as people come.
        className="grid gap-8 self-start max-xl:mt-14 max-lg:hidden"
      >
        {list()}
        <Week sessions={sessions} today={date} />
      </aside>
    </Bench>
  );
}
