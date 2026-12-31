"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import ConfirmAction from "@/components/shared/confirm-action";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { purchaseName } from "@/lib/course-access/rules";
import {
  decideDonation,
  reopenDonation,
  setAutoVerify,
} from "@/lib/donations/actions";
import type { DonationWork } from "@/lib/donations/data";
import { taka } from "@/lib/notes/words";
import { confirmed } from "./check-note";
import { when } from "./when";

/* What the administrator does with money, on Donate and on the page of the
 * course payments. */

export function AutoVerify({ on: saved }: { on: boolean }) {
  const [on, setOn] = useState(saved);
  const action = useScheduleAction();
  const change = async (next: boolean) => {
    setOn(next);
    if (!(await action.run(() => setAutoVerify(next)))) setOn(!next);
  };
  return (
    <div className="grid max-w-prose gap-2">
      <Label className="min-h-11 justify-between gap-4 text-base font-normal">
        <span>
          Auto verification
          <span className="text-muted-foreground block text-sm">
            {on
              ? "A payment counts as soon as a bKash message proves it."
              : "Every payment waits for your approval, also when a bKash message proves it."}
          </span>
        </span>
        <Switch
          checked={on}
          disabled={action.pending}
          onCheckedChange={(next) => void change(next)}
        />
      </Label>
      <ActionError error={action.error} />
    </div>
  );
}

export function Fold({
  title,
  open = false,
  children,
}: {
  title: string;
  open?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Collapsible defaultOpen={open}>
      <CollapsibleTrigger className="group hover:bg-muted flex min-h-12 w-full items-center justify-between gap-4 py-3 text-left text-base font-semibold lg:px-2">
        {title}
        <ChevronDown
          aria-hidden
          className="size-4 shrink-0 transition-transform group-data-[state=open]:rotate-180"
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="pb-6 lg:px-2">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}

function WaitingRow({ row }: { row: DonationWork["waiting"][number] }) {
  const action = useScheduleAction();
  const { id, name, roll, amount, trxId, at, poisha } = row;
  const decide = (received: boolean) =>
    void action.run(() => decideDonation(id, received));
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4 lg:px-2">
      <div className="min-w-0 flex-1 basis-64 wrap-anywhere">
        <p className="text-base font-semibold tabular-nums">
          {taka(amount)} from {name} · {purchaseName(row) ?? "Donation"}
        </p>
        <p className="text-muted-foreground text-sm tabular-nums">
          {roll}, {trxId}, {when(at)}
        </p>
        {confirmed(row) ? (
          <p className="text-base">bKash says the same amount.</p>
        ) : (
          poisha !== null && (
            <p className="text-danger text-base">
              bKash says {taka(poisha / 100)}.{" "}
              {purchaseName(row)
                ? "Check the price before approving."
                : "That amount will count."}
            </p>
          )
        )}
      </div>
      <div className="flex flex-wrap gap-2">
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
        <Button
          variant="outline"
          disabled={action.pending}
          onClick={() => decide(true)}
        >
          It arrived
        </Button>
      </div>
      <ActionError error={action.error} className="basis-full" />
    </li>
  );
}

/** The administrator decided it, and may have pressed the wrong button. */
export function CheckAgain({ id }: { id: string }) {
  const action = useScheduleAction();
  return (
    <>
      <Button
        variant="ghost"
        disabled={action.pending}
        onClick={() => void action.run(() => reopenDonation(id))}
      >
        Check again
      </Button>
      <ActionError error={action.error} className="basis-full" />
    </>
  );
}

export function WaitingList({ rows }: { rows: DonationWork["waiting"] }) {
  return (
    !!rows.length && (
      <ul className="border-line divide-line divide-y border-y">
        {rows.map((row) => (
          <WaitingRow key={row.id} row={row} />
        ))}
      </ul>
    )
  );
}

export function Unclaimed({
  messages,
}: {
  messages: DonationWork["messages"];
}) {
  return (
    !!messages.length && (
      <Fold title={`Money nobody has written down (${messages.length})`}>
        <p className="text-muted-foreground max-w-prose pb-3 text-base">
          It arrived in bKash, but no payment has its transaction ID. When it
          matches one above that has a typing mistake, press It arrived there.
        </p>
        <ul className="divide-line divide-y">
          {messages.map(({ trxId, poisha, phone, at }) => (
            <li
              key={trxId}
              className="flex flex-wrap justify-between gap-x-4 py-3 text-base tabular-nums"
            >
              <span>
                {taka(poisha / 100)} from a number that ends in {phone}
              </span>
              <span className="text-muted-foreground">
                {trxId}, {when(at)}
              </span>
            </li>
          ))}
        </ul>
      </Fold>
    )
  );
}
