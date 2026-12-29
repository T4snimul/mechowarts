"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarSync, ChevronRight } from "lucide-react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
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
import {
  removeCalendarAddress,
  saveCalendarAddress,
} from "@/lib/google-calendar/actions";
import type { CalendarSetting } from "@/lib/google-calendar/data";

/** A row of the settings. Shares the class calendar with a Google address. */
export default function CalendarAddress({
  setting,
  className,
}: {
  setting: CalendarSetting;
  className: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [changing, setChanging] = useState(false);
  /** What an action answered, until the page has it too. */
  const [answer, setAnswer] = useState<CalendarSetting | null>(null);
  const [typed, setTyped] = useState("");
  const action = useScheduleAction(typed);
  const { email, link, refused, on } = answer ?? setting;
  const asks = on && (!email || refused || changing);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (action.pending) return;
        action.setError(null);
        setChanging(false);
        setTyped((next && email) || "");
        // Google may have shared it since the page was loaded.
        if (next && email && !link) {
          setAnswer(null);
          router.refresh();
        }
        setOpen(next);
      }}
    >
      <DialogTrigger asChild>
        <button type="button" className={className}>
          <CalendarSync aria-hidden />
          <span className="min-w-0 flex-1 py-2">
            <span className="group-hover:underline">Google Calendar</span>
            <span
              role="status"
              className="text-muted-foreground block text-sm wrap-anywhere"
            >
              {!email
                ? "See your classes, tests and exams there too"
                : refused
                  ? "Google can’t use this address"
                  : link
                    ? "Shared with " + email
                    : "Waiting for Google"}
            </span>
          </span>
          <ChevronRight aria-hidden />
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Google Calendar</DialogTitle>
          <DialogDescription>
            The classes, labs, tests, exams and vacations of your half. When
            something changes here, it changes there.
          </DialogDescription>
        </DialogHeader>
        {asks ? (
          <form
            className="grid gap-3"
            aria-busy={action.pending}
            onSubmit={(event) => {
              event.preventDefault();
              void action.run(
                () => saveCalendarAddress(typed),
                (saved) => {
                  setAnswer(saved ?? null);
                  setChanging(false);
                },
              );
            }}
          >
            <Label htmlFor="calendar-email">Your Google address</Label>
            <Input
              id="calendar-email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
              placeholder="name@gmail.com"
              aria-describedby="calendar-email-note"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
            />
            <p
              id="calendar-email-note"
              className="text-muted-foreground text-sm"
            >
              {refused
                ? `Google can’t share with ${email}. Use another address.`
                : "Gmail or your RUET address, whichever has the calendar you look at. Classmates can’t see it."}
            </p>
            <Button disabled={action.pending}>
              {action.pending ? "Asking Google…" : "Save address"}
            </Button>
          </form>
        ) : link ? (
          <div className="grid gap-3">
            <p className="text-base wrap-anywhere">
              It is shared with <strong>{email}</strong>. Add it once, while you
              are signed in to Google with that address.
            </p>
            <Button asChild>
              <a href={link} target="_blank" rel="noreferrer">
                Add to Google Calendar
              </a>
            </Button>
            <p className="text-muted-foreground text-sm">
              If Google can’t find the calendar, check the address above.
            </p>
          </div>
        ) : (
          <p className="text-base wrap-anywhere">
            {on
              ? `Google has not shared it with ${email} yet. You don’t have to do anything. It is tried again by itself.`
              : `Your series has no Google calendar now. ${email} is still saved for when it has one.`}
          </p>
        )}
        <ActionError error={action.error} />
        {email && (
          <div className="flex flex-wrap items-center gap-2">
            {!asks && on && (
              <Button
                type="button"
                variant="outline"
                disabled={action.pending}
                onClick={() => setChanging(true)}
              >
                Change address
              </Button>
            )}
            <Button
              type="button"
              variant="ghost"
              className="text-destructive hover:text-destructive first:-ml-4"
              disabled={action.pending}
              onClick={() =>
                void action.run(removeCalendarAddress, () => {
                  setAnswer({ email: null, link: null, refused: false, on });
                  setTyped("");
                  setChanging(false);
                })
              }
            >
              Remove address
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
