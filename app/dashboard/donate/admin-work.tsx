"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import Choice from "@/components/shared/choice";
import ConfirmAction from "@/components/shared/confirm-action";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  addDonationCost,
  decideDonation,
  removeDonationCost,
  reopenDonation,
  setAutoVerify,
} from "@/lib/donations/actions";
import type { Donations, DonationWork } from "@/lib/donations/data";
import { upgradeOf, upgrades } from "@/lib/donations/upgrades";
import { taka } from "@/lib/notes/words";
import { counted } from "@/lib/schedule/names";
import SetupGuide, { type Connected } from "./setup-guide";
import { when } from "./when";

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
      className="grid gap-4"
      data-guide="donation-work"
    >
      <div className="grid gap-1">
        <h2 id="work" className="text-section">
          For the administrator
        </h2>
        <p className="text-muted-foreground max-w-prose text-base">
          {waiting.length
            ? `${counted(waiting.length, "payment")} to check. ${
                autoVerify && !waiting.some(confirmed)
                  ? "No bKash message with the same transaction ID and amount has arrived."
                  : "Each one waits for your approval."
              }`
            : "Nothing to check. Only you see this part, while admin editing is on."}
        </p>
      </div>
      <Link href="/dashboard/course-access" className="section-link w-fit">
        Course prices and discount codes
      </Link>
      <AutoVerify on={autoVerify} />
      {!!waiting.length && (
        <ul className="border-line divide-line divide-y border-y">
          {waiting.map((row) => (
            <Waiting key={row.id} row={row} />
          ))}
        </ul>
      )}
      <div className="border-line divide-line divide-y border-y">
        <Fold title="Setup guide" open={!number || !heardAt}>
          <SetupGuide work={work} address={address} connected={connected} />
        </Fold>
        {!!messages.length && (
          <Fold title={`Money nobody has written down (${messages.length})`}>
            <p className="text-muted-foreground max-w-prose pb-3 text-base">
              It arrived in bKash, but no payment has its transaction ID. When
              it matches one above that has a typing mistake, press It arrived
              there.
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
        )}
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

/** bKash said the same amount, but auto verification was off. */
const confirmed = ({ poisha, amount }: DonationWork["waiting"][number]) =>
  poisha === amount * 100;

function AutoVerify({ on: saved }: { on: boolean }) {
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

function Fold({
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

function Waiting({ row }: { row: DonationWork["waiting"][number] }) {
  const action = useScheduleAction();
  const { id, name, roll, amount, trxId, at, poisha } = row;
  const decide = (received: boolean) =>
    void action.run(() => decideDonation(id, received));
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4 lg:px-2">
      <div className="min-w-0 flex-1 basis-64 wrap-anywhere">
        <p className="text-base font-semibold tabular-nums">
          {taka(amount)} from {name} · {row.course ?? "Donation"}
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
              {row.course
                ? "Check the course price before approving."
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

function Decided({ row }: { row: DonationWork["decided"][number] }) {
  const action = useScheduleAction();
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
      <div className="min-w-0 flex-1 basis-64 text-base">
        {taka(row.amount)} from {row.name} · {row.course ?? "Donation"}
        <span className="text-muted-foreground block text-sm">
          {row.state === "verified" ? "Arrived" : "Not found"}, {row.trxId}
        </span>
      </div>
      <Button
        variant="ghost"
        disabled={action.pending}
        onClick={() => void action.run(() => reopenDonation(row.id))}
      >
        Check again
      </Button>
      <ActionError error={action.error} className="basis-full" />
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
