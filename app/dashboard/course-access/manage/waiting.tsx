"use client";

import { Check } from "lucide-react";
import { confirmed } from "@/app/dashboard/donate/check-note";
import CopyButton from "@/app/dashboard/donate/copy-button";
import { when } from "@/app/dashboard/donate/when";
import ActionError from "@/components/schedule/action-error";
import TeacherAvatar from "@/components/schedule/teacher-avatar";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import ConfirmAction from "@/components/shared/confirm-action";
import { Button } from "@/components/ui/button";
import { purchaseName } from "@/lib/course-access/rules";
import { decideDonation } from "@/lib/donations/actions";
import type { DonationWork } from "@/lib/donations/data";
import { taka } from "@/lib/notes/words";
import { cn } from "@/lib/utils";

const columns =
  "@4xl:grid @4xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_6rem_minmax(0,1.5fr)_7.5rem_14rem] @4xl:items-center @4xl:gap-4";

/** Payments that no bKash message proved, for the administrator to decide. */
export default function WaitingPayments({
  rows,
}: {
  rows: DonationWork["waiting"];
}) {
  return (
    <div className="@container">
      <div
        aria-hidden
        className={cn(
          columns,
          "text-muted-foreground border-ink border-b px-3 pb-2 text-sm font-medium @max-4xl:hidden",
        )}
      >
        <span>From</span>
        <span>For</span>
        <span className="text-right">Amount</span>
        <span>Transaction ID</span>
        <span>Sent</span>
      </div>
      <ul className="divide-line divide-y">
        {rows.map((row) => (
          <Waiting key={row.id} row={row} />
        ))}
      </ul>
    </div>
  );
}

function Waiting({ row }: { row: DonationWork["waiting"][number] }) {
  const action = useScheduleAction();
  const { id, name, roll, amount, trxId, at, poisha } = row;
  const decide = (received: boolean) =>
    void action.run(() => decideDonation(id, received));
  return (
    <li
      className={cn(
        columns,
        "flex flex-wrap items-center gap-x-4 gap-y-2 py-3 text-base tabular-nums @4xl:px-3",
      )}
    >
      <div className="flex w-full min-w-0 items-center gap-3">
        <TeacherAvatar size="md" name={name} />
        <p className="min-w-0 wrap-anywhere">
          <span className="text-ink block leading-snug font-semibold">
            {name}
          </span>
          <span className="text-muted-foreground block text-sm">{roll}</span>
        </p>
      </div>
      <p>{purchaseName(row) ?? "Donation"}</p>
      <p className="text-ink font-semibold @4xl:text-right">{taka(amount)}</p>
      <div className="flex min-w-0 flex-wrap items-center gap-2 @max-4xl:w-full">
        <span className="min-w-0 wrap-anywhere">{trxId}</span>
        <CopyButton text={trxId} />
      </div>
      <p className="text-muted-foreground text-sm">{when(at)}</p>
      <div className="flex flex-wrap gap-2 @max-4xl:w-full @4xl:justify-end">
        <Button
          variant="outline"
          disabled={action.pending}
          onClick={() => decide(true)}
        >
          <Check aria-hidden /> It arrived
        </Button>
        <ConfirmAction
          title="This payment did not arrive?"
          description={`Look for ${trxId} in the bKash app first. ${name} is told that we did not find it, and can send it again.`}
          confirm="Not found"
          onConfirm={() => decide(false)}
        >
          <Button
            variant="ghost"
            className="text-danger"
            disabled={action.pending}
          >
            Not found
          </Button>
        </ConfirmAction>
      </div>
      {confirmed(row) ? (
        <p className="col-span-full w-full">bKash says the same amount.</p>
      ) : (
        poisha !== null && (
          <p className="text-danger col-span-full w-full">
            bKash says {taka(poisha / 100)}. Check the price before approving.
          </p>
        )
      )}
      <ActionError error={action.error} className="col-span-full w-full" />
    </li>
  );
}
