"use client";

import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import ConfirmAction from "@/components/shared/confirm-action";
import EmptyNote from "@/components/shared/empty-note";
import { ListSection } from "@/components/shared/list-row";
import { Button } from "@/components/ui/button";
import { undoFix } from "@/lib/questions/community";
import { reasons, type Reason } from "@/lib/questions/marking";
import type { Mistakes } from "@/lib/questions/practice";
import Gist from "./gist";

/**
 * What students reported, first in the course that is open, and what was fixed
 * lately in all of them.
 */
export default function MistakeList({
  course: { code, title },
  open,
  fixes,
}: Mistakes & { course: { code: string; title: string } }) {
  const here = open.filter((question) => question.code === code);
  return (
    <>
      {here.length ? (
        <Reported
          fold="mistakes-here"
          title={"Reported in " + title}
          questions={here}
        />
      ) : (
        <div className="sheet">
          <EmptyNote title="No reports in this course">
            If a question looks wrong, report it from its page. Another student
            looks at it.
          </EmptyNote>
        </div>
      )}
      <Reported
        fold="mistakes-elsewhere"
        title="Reported in your other courses"
        questions={open.filter((question) => question.code !== code)}
        named
      />
      <Changes
        fold="mistakes-fixed"
        title="Fixed lately"
        changes={fixes.filter((fix) => fix.fixed)}
      />
      {/* Only for whoever looks after the course, who can undo them. */}
      <Changes
        fold="mistakes-changed"
        title="Changed lately"
        changes={fixes.filter((fix) => !fix.fixed)}
      />
    </>
  );
}

function Reported({
  title,
  fold,
  questions,
  named,
}: {
  title: string;
  /** The name of this part among the folds. */
  fold: string;
  questions: Mistakes["open"];
  /** Says which course each one is from. */
  named?: boolean;
}) {
  if (!questions.length) return null;
  return (
    <ListSection title={title} fold={fold} note={String(questions.length)}>
      {questions.map(({ id, body, course, reasons: wrong, yours }) => (
        <li
          key={id}
          className="hover:bg-muted relative grid gap-1 py-4 lg:px-2"
        >
          <Gist id={id} body={body} />
          <p className="text-muted-foreground text-sm">
            {[
              named && course,
              ...wrong.map((reason) => reasons[reason as Reason]),
              yours && "Reported by you",
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </li>
      ))}
    </ListSection>
  );
}

type Change = Mistakes["fixes"][number];

function Changes({
  title,
  fold,
  changes,
}: {
  title: string;
  fold: string;
  changes: Change[];
}) {
  if (!changes.length) return null;
  return (
    <ListSection title={title} fold={fold} note={String(changes.length)}>
      {changes.map((change) => (
        <Changed key={change.id} change={change} />
      ))}
    </ListSection>
  );
}

function Changed({ change: fix }: { change: Change }) {
  const action = useScheduleAction();
  return (
    <li className="hover:bg-muted relative flex items-center gap-4 py-4 lg:px-2">
      <div className="grid min-w-0 flex-1 gap-1">
        <Gist id={fix.questionId} body={fix.body} />
        <p className="text-muted-foreground text-sm wrap-anywhere">
          {[fix.course, fix.by, fix.note].filter(Boolean).join(" · ")}
          {fix.undone && " · Undone"}
        </p>
        <ActionError error={action.error} />
      </div>
      {fix.canUndo && (
        <ConfirmAction
          title={fix.fixed ? "Undo this fix?" : "Undo this change?"}
          description={
            fix.fixed
              ? "The question goes back to what it was, and the fix earns no XP. A report that it answered opens again."
              : "The question goes back to what it was."
          }
          confirm="Undo"
          onConfirm={() => void action.run(() => undoFix(fix.id))}
        >
          <Button
            variant="outline"
            size="sm"
            className="relative"
            disabled={action.pending}
          >
            Undo
          </Button>
        </ConfirmAction>
      )}
    </li>
  );
}
