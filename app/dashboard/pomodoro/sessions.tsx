"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition, type ReactElement } from "react";
import { BookOpen, Pencil, Plus, Trash2 } from "lucide-react";
import Choice from "@/components/shared/choice";
import CoursePart from "@/components/shared/course-part";
import ConfirmAction from "@/components/shared/confirm-action";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addSession, editSession, removeSession } from "@/lib/focus/actions";
import type { RecentSession, tags } from "@/lib/focus/data";
import {
  duration,
  keepsXp,
  LONGEST_ADDED,
  RECENT_DAYS,
} from "@/lib/focus/format";
import {
  addDays,
  formatDateLabel,
  formatTime12,
  timeInDhaka,
  todayInDhaka,
} from "@/lib/schedule/dates";
import type { CourseNames } from "./course-names";

type Courses = Awaited<ReturnType<typeof tags>>;
const FAILED = "Couldn’t save that. Check your connection and try again.";

function dayName(date: string, today: string) {
  if (date === today) return "Today";
  if (date === addDays(today, -1)) return "Yesterday";
  return formatDateLabel(date).replace(/ \d{4}$/, "");
}

/** The form of one session: a new one, or the `session` to correct. */
function SessionForm({
  roll,
  courses,
  session,
  children,
}: {
  roll: string;
  courses: Courses;
  session?: RecentSession;
  /** The button that opens it. */
  children: ReactElement;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  /** The change takes the XP of a session that the timer counted. */
  const [losesXp, setLosesXp] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const [pending, start] = useTransition();
  const read = () => {
    const data = new FormData(form.current!);
    const text = (name: string) => String(data.get(name));
    return {
      courseId: text("course") || null,
      minutes: Number(text("minutes")),
      date: text("date"),
      time: text("time"),
    };
  };
  function check(part?: { date: string }) {
    if (!session || session.manual) return;
    const { minutes, date, time } = { ...read(), ...part };
    const sameEnd = date === session.date && time === session.time;
    setLosesXp(!keepsXp(session.minutes, minutes, sameEnd));
  }
  function save() {
    const typed = read();
    start(async () => {
      const problem = await (
        session ? editSession(roll, session.id, typed) : addSession(roll, typed)
      ).catch(() => FAILED);
      setError(problem);
      if (problem) return;
      setOpen(false);
      router.refresh();
    });
  }
  // Only read while the dialog is open, so the server never needs the clock.
  const today = open ? todayInDhaka() : "";
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (pending) return;
        setError("");
        setLosesXp(false);
        setOpen(next);
      }}
    >
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {session ? "Edit this session" : "Add a focus session"}
          </DialogTitle>
          <DialogDescription>
            {session
              ? "Your stats change with it."
              : "For time you studied without the timer. It counts in your stats, but earns no XP."}
          </DialogDescription>
        </DialogHeader>
        {open && (
          <form
            ref={form}
            className="grid gap-4"
            onChange={() => check()}
            onSubmit={(event) => {
              event.preventDefault();
              save();
            }}
          >
            <div className="grid gap-1">
              <Label htmlFor="session-course">Course</Label>
              <Choice
                id="session-course"
                label="Course"
                name="course"
                className="w-full"
                defaultValue={session?.courseId ?? ""}
                options={[
                  ["", "General study"],
                  ...courses.map(({ id, code }) => [id, code] as const),
                  // It may be from the last semester.
                  ...(session?.courseId &&
                  !courses.some(({ id }) => id === session.courseId)
                    ? [[session.courseId, session.course ?? "Course"] as const]
                    : []),
                ]}
              />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="session-minutes">Minutes</Label>
              <Input
                id="session-minutes"
                name="minutes"
                type="number"
                inputMode="numeric"
                required
                min={1}
                max={LONGEST_ADDED}
                defaultValue={session?.minutes ?? 25}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-1">
                <Label htmlFor="session-date">Day</Label>
                <Choice
                  id="session-date"
                  label="Day"
                  name="date"
                  className="w-full"
                  defaultValue={session?.date ?? today}
                  // A menu is no field, so the form doesn't hear of it.
                  onChange={(date) => check({ date })}
                  options={Array.from({ length: RECENT_DAYS }, (_, i) => {
                    const date = addDays(today, -i);
                    return [date, dayName(date, today)] as const;
                  })}
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="session-time">Finished at</Label>
                <Input
                  id="session-time"
                  name="time"
                  type="time"
                  required
                  defaultValue={session?.time ?? timeInDhaka(new Date())}
                />
              </div>
            </div>
            {losesXp && (
              <p role="status" className="text-muted-foreground text-sm">
                With more minutes or another time, it counts as added by you and
                its XP is taken off.
              </p>
            )}
            {error && (
              <p role="alert" className="text-destructive text-sm">
                {error}
              </p>
            )}
            <Button disabled={pending}>
              {session
                ? pending
                  ? "Saving…"
                  : "Save changes"
                : pending
                  ? "Adding…"
                  : "Add session"}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

/** The part of a course, or a book for what belongs to none. */
export function StudyPart({
  code,
  names,
}: {
  code: string | null;
  names: CourseNames;
}) {
  if (code) return <CoursePart code={code} lab={names[code]?.lab} />;
  return (
    <span
      aria-hidden
      className="border-dash text-muted-foreground grid size-11 shrink-0 place-items-center rounded-md border-[1.5px]"
    >
      <BookOpen className="size-5" />
    </span>
  );
}

/** The sessions of the last seven days, and the way to correct them. */
export default function Sessions({
  roll,
  sessions,
  courses,
  names = {},
  today,
  note,
}: {
  roll: string;
  sessions: RecentSession[];
  courses: Courses;
  /** What the courses are called, by their codes. */
  names?: CourseNames;
  /** The date in Dhaka. */
  today: string;
  /** Stands beside the button that adds one. */
  note?: string;
}) {
  const router = useRouter();
  const [failed, setFailed] = useState(false);
  const [pending, start] = useTransition();
  function remove(id: string) {
    start(async () => {
      try {
        await removeSession(roll, id);
        setFailed(false);
        router.refresh();
      } catch {
        setFailed(true);
      }
    });
  }
  return (
    <div className="@container grid gap-3">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        {note && <p className="text-muted-foreground text-sm">{note}</p>}
        <SessionForm roll={roll} courses={courses}>
          <Button variant="outline">
            <Plus aria-hidden />
            Add session
          </Button>
        </SessionForm>
      </div>
      {failed && (
        <p role="alert" className="text-destructive text-sm">
          {FAILED}
        </p>
      )}
      {sessions.length ? (
        <ul className="border-line divide-line divide-y border-t tabular-nums">
          {sessions.map((session) => {
            const { id, course, minutes, date, time, manual } = session;
            const name = course ?? "General study";
            const when = dayName(date, today) + ", " + formatTime12(time);
            return (
              <li
                key={id}
                className="flex items-center gap-1 py-2 last:pb-0 @2xl:gap-3"
              >
                <span className="@max-xs:hidden">
                  <StudyPart code={course} names={names} />
                </span>
                <span className="grid min-w-0 flex-1 px-2 wrap-anywhere @2xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] @2xl:items-center @2xl:gap-x-6">
                  <span>
                    <span className="block text-base font-semibold">
                      {/* Where there is no room, only the code fits. */}
                      <span className="@2xl:hidden">{name}</span>
                      <span className="@max-2xl:hidden">
                        {names[name]?.title ?? name}
                      </span>
                    </span>
                    {names[name] && (
                      <span className="text-muted-foreground block text-sm @max-2xl:hidden">
                        {name}
                      </span>
                    )}
                  </span>
                  <span className="text-muted-foreground text-sm">
                    {when}
                    {manual && " · Added by you"}
                  </span>
                </span>
                <span className="text-ink shrink-0 text-sm @2xl:w-24 @2xl:text-base">
                  {duration(minutes)}
                </span>
                <SessionForm roll={roll} courses={courses} session={session}>
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={pending}
                    className="text-muted-foreground"
                    aria-label={`Edit ${name}, ${when}`}
                    title="Edit"
                  >
                    <Pencil aria-hidden />
                  </Button>
                </SessionForm>
                <ConfirmAction
                  title="Delete this session?"
                  description={
                    `${duration(minutes)} of ${name} will be taken off your totals` +
                    (manual ? "." : ", with the XP it earned.")
                  }
                  confirm="Delete session"
                  onConfirm={() => remove(id)}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={pending}
                    className="text-muted-foreground"
                    aria-label={`Delete ${name}, ${when}`}
                    title="Delete"
                  >
                    <Trash2 aria-hidden />
                  </Button>
                </ConfirmAction>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-muted-foreground text-base">
          No sessions in the last seven days.
        </p>
      )}
    </div>
  );
}
