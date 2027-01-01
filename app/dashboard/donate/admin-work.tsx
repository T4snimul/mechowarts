"use client";

import Link from "next/link";
import { useState } from "react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import Choice from "@/components/shared/choice";
import ConfirmAction from "@/components/shared/confirm-action";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isDeletedRoll } from "@/lib/deleted-roll";
import { addDonationCost, removeDonationCost } from "@/lib/donations/actions";
import type { Donations, DonationWork } from "@/lib/donations/data";
import { upgradeOf, upgrades } from "@/lib/donations/upgrades";
import { taka } from "@/lib/notes/words";
import { checkNote } from "./check-note";
import {
  AutoVerify,
  CheckAgain,
  Fold,
  Unclaimed,
  WaitingList,
} from "./payment-work";
import SetupGuide, { type Connected } from "./setup-guide";

/** Payments to check and how it is all set up, for the administrator only. */
export default function AdminWork({
  work,
  address,
  connected,
  costs,
}: {
  work: DonationWork;
  address: string;
  connected: Connected;
  costs: Donations["costs"];
}) {
  const { waiting, decided, messages, heardAt, number, autoVerify } = work;
  return (
    <section
      aria-labelledby="work"
      className="sheet grid gap-4"
      data-guide="donation-work"
    >
      <div className="grid gap-1">
        <h2 id="work" className="text-section">
          For the administrator
        </h2>
        <p className="text-muted-foreground max-w-prose text-base">
          {waiting.length
            ? checkNote(work)
            : "Nothing to check. Only you see this part, while admin editing is on."}
        </p>
      </div>
      <Link
        href="/dashboard/course-access/manage"
        className="section-link w-fit"
      >
        Course payments, prices and discounts
      </Link>
      <AutoVerify on={autoVerify} />
      <WaitingList rows={waiting} />
      <div className="border-line divide-line divide-y border-t">
        <Fold title="Setup guide" open={!number || !heardAt}>
          <SetupGuide work={work} address={address} connected={connected} />
        </Fold>
        <Unclaimed messages={messages} />
        {!!decided.length && (
          <Fold title="Decided by hand">
            <ul className="divide-line divide-y">
              {decided.map((row) => (
                <Decided key={row.id} row={row} />
              ))}
            </ul>
          </Fold>
        )}
        <Fold title="Write down what was paid">
          <Costs costs={costs} />
        </Fold>
      </div>
    </section>
  );
}

function Decided({ row }: { row: DonationWork["decided"][number] }) {
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
      <div className="min-w-0 flex-1 basis-64 text-base">
        {taka(row.amount)} from {row.name}
        <span className="text-muted-foreground block text-sm">
          {row.state === "verified" ? "Arrived" : "Not found"}, {row.trxId}
        </span>
      </div>
      {!isDeletedRoll(row.roll) && <CheckAgain id={row.id} />}
    </li>
  );
}

function Costs({ costs }: { costs: Donations["costs"] }) {
  const [upgrade, setUpgrade] = useState<string>(upgrades[0].id);
  const [amount, setAmount] = useState("");
  const action = useScheduleAction(upgrade + amount);
  return (
    <div className="grid gap-4">
      <p className="text-muted-foreground max-w-prose text-base">
        After you buy an upgrade, write it here. It leaves the vote, everyone
        sees where the money went, and it is taken from what is left.
      </p>
      <form
        className="flex flex-wrap items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          void action.run(
            () => addDonationCost({ upgrade, amount }),
            () => setAmount(""),
          );
        }}
      >
        <Choice
          label="Upgrade"
          options={upgrades.map(({ id, name }) => [id, name] as const)}
          value={upgrade}
          onChange={setUpgrade}
        />
        <Input
          aria-label="Taka paid"
          placeholder="Taka paid"
          inputMode="numeric"
          required
          className="w-32"
          value={amount}
          onChange={({ target }) => setAmount(target.value)}
        />
        <Button variant="outline" disabled={action.pending}>
          Save
        </Button>
        <ActionError error={action.error} className="basis-full" />
      </form>
      {!!costs.length && (
        <ul className="divide-line divide-y">
          {costs.map((cost) => (
            <li
              key={cost.id}
              className="flex items-center justify-between gap-4 py-2 text-base"
            >
              {upgradeOf(cost.upgrade)?.name}, {taka(cost.amount)}
              <ConfirmAction
                title="Take this payment away?"
                description="The money counts as left again, and the upgrade can get votes."
                confirm="Take away"
                onConfirm={() =>
                  void action.run(() => removeDonationCost(cost.id))
                }
              >
                <Button
                  variant="ghost"
                  className="text-danger"
                  disabled={action.pending}
                >
                  Take away
                </Button>
              </ConfirmAction>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
