"use client";

import { useState } from "react";

import ConfirmAction from "@/components/shared/confirm-action";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { savedTest } from "@/lib/schedule/class-tests";
import type { ClassTestView } from "@/lib/schedule/types";
import type { useScheduleEdit } from "./use-schedule-draft";

/** Calls a class test off. It stays with its topics and can come back. */
export default function CancelTest({
  test,
  quiz = false,
  published,
  action,
  close,
}: {
  test: ClassTestView;
  quiz?: boolean;
  /** Students see the class tests. */
  published: boolean;
  action: ReturnType<typeof useScheduleEdit>;
  close: () => void;
}) {
  const [reason, setReason] = useState("");
  const name = quiz ? "quiz" : "test";
  return (
    <ConfirmAction
      title={quiz ? "Cancel this lab quiz?" : "Cancel this class test?"}
      description={
        (quiz || published ? "Students are told when you save. " : "") +
        "It stays in the class tests with its topics, crossed out, and you can restore it."
      }
      fields={
        <div className="space-y-1.5">
          <Label htmlFor="cancel-reason">Reason (optional)</Label>
          <Input
            id="cancel-reason"
            maxLength={200}
            value={reason}
            placeholder="The teacher is away"
            onChange={(event) => setReason(event.target.value)}
          />
        </div>
      }
      confirm={"Cancel " + name}
      keep={"Keep " + name}
      onConfirm={() =>
        action.run(
          "saveTest",
          {
            ...savedTest(test),
            state: "cancelled",
            cancellationNotice: reason.trim() || null,
          },
          close,
        )
      }
    >
      <Button variant="ghost" className="text-danger">
        {"Cancel " + name}
      </Button>
    </ConfirmAction>
  );
}
