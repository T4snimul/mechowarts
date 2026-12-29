"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Plus, Trash2 } from "lucide-react";
import Choice from "@/components/shared/choice";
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
import { addSession, removeSession } from "@/lib/focus/actions";
import type { RecentSession, tags } from "@/lib/focus/data";
import { duration, LONGEST_ADDED, RECENT_DAYS } from "@/lib/focus/format";
import {
  addDays,
  formatDateLabel,
  formatTime12,
  timeInDhaka,
  todayInDhaka,
} from "@/lib/schedule/dates";

type Courses = Awaited<ReturnType<typeof tags>>;
const FAILED = "Couldn’t save that. Check your connection and try again.";

function dayName(date: string, today: string) {
  if (date === today) return "Today";
  if (date === addDays(today, -1)) return "Yesterday";
  return formatDateLabel(date).replace(/ \d{4}$/, "");
}

function AddSession({ roll, courses }: { roll: string; courses: Courses }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  function add(form: FormData) {
    const text = (name: string) => String(form.get(name));
    start(async () => {
      const problem = await addSession(roll, {
        courseId: text("course") || null,
        minutes: Number(text("minutes")),
        date: text("date"),
        time: text("time"),
      }).catch(() => FAILED);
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
        setOpen(next);
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline">
          <Plus aria-hidden />
          Add session
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a focus session</DialogTitle>
          <DialogDescription>
            For time you studied without the timer. It counts in your stats, but
            earns no XP.
          </DialogDescription>
        </DialogHeader>
        {open && (
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              add(new FormData(event.currentTarget));
            }}
          >
            <div className="grid gap-1">
              <Label htmlFor="session-course">Course</Label>
              <Choice
                id="session-course"
                label="Course"
                name="course"
                className="w-full"
                options={[
                  ["", "General study"],
                  ...courses.map(({ id, code }) => [id, code] as const),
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
                defaultValue={25}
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
                  defaultValue={today}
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
                  defaultValue={timeInDhaka(new Date())}
                />
              </div>
            </div>
            {error && (
              <p role="alert" className="text-destructive text-sm">
                {error}
              </p>
            )}
            <Button disabled={pending}>
              {pending ? "Adding…" : "Add session"}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

/** The sessions of the last seven days, and the way to correct them. */
export default function Sessions({
  roll,
  sessions,
  courses,
  today,
}: {
  roll: string;
  sessions: RecentSession[];
  courses: Courses;
  /** The date in Dhaka. */
  today: string;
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
    <div className="grid justify-items-start gap-4">
      <AddSession roll={roll} courses={courses} />
      {failed && (
        <p role="alert" className="text-destructive text-sm">
          {FAILED}
        </p>
      )}
      {sessions.length ? (
        <ul className="border-line divide-line w-full divide-y border-y tabular-nums">
          {sessions.map(({ id, course, minutes, date, time, manual }) => {
            const name = course ?? "General study";
            const when = dayName(date, today) + ", " + formatTime12(time);
            return (
              <li key={id} className="flex items-center gap-3 py-2">
                <span className="min-w-0 flex-1 wrap-anywhere">
                  <span className="block text-base">{name}</span>
                  <span className="text-muted-foreground block text-sm">
                    {when}
                    {manual && " · Added by you"}
                  </span>
                </span>
                <span className="shrink-0 text-sm">{duration(minutes)}</span>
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
