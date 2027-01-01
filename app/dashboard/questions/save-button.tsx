"use client";

import { Bookmark } from "lucide-react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import { Button } from "@/components/ui/button";
import { saveQuestion } from "@/lib/questions/community";
import type { PracticeQuestion } from "@/lib/questions/practice";
import { cn } from "@/lib/utils";

/** Keeps a question to come back to. Nobody else sees what is saved. */
export default function SaveButton({
  question: { id, saved },
  small = false,
}: {
  question: Pick<PracticeQuestion, "id" | "saved">;
  /** Only the picture, beside the question. */
  small?: boolean;
}) {
  const action = useScheduleAction();
  return (
    <>
      <Button
        variant="ghost"
        size={small ? "icon" : "default"}
        aria-label={small ? (saved ? "Saved" : "Save") : undefined}
        title={small ? "Save" : undefined}
        aria-pressed={saved}
        disabled={action.pending}
        data-guide="save"
        onClick={() =>
          void action.run(() => saveQuestion({ id, saved: !saved }))
        }
      >
        <Bookmark
          aria-hidden
          className={cn(saved && "text-action fill-current")}
        />
        {!small && (saved ? "Saved" : "Save")}
      </Button>
      <ActionError error={action.error} />
    </>
  );
}
