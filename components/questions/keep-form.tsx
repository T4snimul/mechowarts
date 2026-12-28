"use client";

import { useId } from "react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { SheetFooter } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { keepQuestion } from "@/lib/questions/community";

/** Answers the reports about a question that was right after all. */
export default function KeepForm({
  id,
  onDone,
  onBack,
}: {
  id: string;
  onDone: () => void;
  /** Back to what the panel showed before, when this took its place. */
  onBack?: () => void;
}) {
  const action = useScheduleAction();
  const field = useId();
  return (
    <form
      className="flex flex-1 flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        const reply = String(new FormData(event.currentTarget).get("reply"));
        void action.run(() => keepQuestion({ id, reply }), onDone);
      }}
    >
      <div className="grid grid-cols-1 gap-2">
        <Label htmlFor={field}>Why is it right?</Label>
        <Textarea
          id={field}
          name="reply"
          required
          minLength={10}
          maxLength={500}
          aria-describedby={field + "help"}
        />
        <p id={field + "help"} className="text-muted-foreground text-sm">
          Whoever reported it gets this answer. No XP for this one.
        </p>
      </div>
      <SheetFooter>
        <ActionError error={action.error} className="w-full" />
        <Button disabled={action.pending}>
          {action.pending ? "Sending…" : "Send answer"}
        </Button>
        {onBack && (
          <Button type="button" variant="ghost" onClick={onBack}>
            Back
          </Button>
        )}
      </SheetFooter>
    </form>
  );
}
