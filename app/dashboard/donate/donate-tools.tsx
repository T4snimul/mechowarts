"use client";

import { useId, useState } from "react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  sendDonation,
  voteForUpgrade,
  withdrawDonation,
} from "@/lib/donations/actions";
import CopyButton from "./copy-button";

/** What the student reads after they sent it. */
const answers = {
  arrived: {
    title: "It arrived. Thank you!",
    text: "You can now vote for what we upgrade first.",
  },
  message: {
    title: "Thank you!",
    text: "We are waiting for the bKash message. The bell tells you when your donation is confirmed, and then you can vote.",
  },
  approval: {
    title: "Waiting for approval",
    text: "Thank you! The administrator checks your donation in bKash. The bell tells you when it is approved, and then you can vote.",
  },
};

/** Where to send the money, and the form that says it was sent. */
export function Donate({ number }: { number: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ amount: "", trxId: "", hidden: false });
  const [answer, setAnswer] = useState<keyof typeof answers | null>(null);
  const action = useScheduleAction(JSON.stringify(form));
  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setAnswer(null);
      }}
    >
      <SheetTrigger asChild>
        <Button data-guide="donate">Donate</Button>
      </SheetTrigger>
      <SheetContent className="overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle>
            {answer ? answers[answer].title : "Donate with bKash"}
          </SheetTitle>
          <SheetDescription>
            {answer
              ? answers[answer].text
              : "Any amount helps. All of it pays for the services on this page."}
          </SheetDescription>
        </SheetHeader>
        {answer ? (
          <SheetBody>
            <Button className="self-start" onClick={() => setOpen(false)}>
              Done
            </Button>
          </SheetBody>
        ) : (
          <SheetBody asChild>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void action.run(
                  () => sendDonation(form),
                  (result) => {
                    setAnswer(
                      result?.verified
                        ? "arrived"
                        : result?.autoVerify === false
                          ? "approval"
                          : "message",
                    );
                    setForm({ ...form, amount: "", trxId: "" });
                  },
                );
              }}
            >
              <div className="grid gap-3">
                <h3 className="text-base font-semibold">1. Send the money</h3>
                <p className="text-base">
                  In your bKash app, choose Send Money and this number.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <strong className="text-section tabular-nums">
                    {number}
                  </strong>
                  <CopyButton text={number} label="Copy number" />
                </div>
              </div>
              <div className="grid gap-4">
                <h3 className="text-base font-semibold">2. Tell us about it</h3>
                <div className="grid gap-2">
                  <Label htmlFor={id + "amount"}>Amount in taka</Label>
                  <Input
                    id={id + "amount"}
                    inputMode="numeric"
                    autoComplete="off"
                    required
                    placeholder="100"
                    value={form.amount}
                    onChange={({ target }) =>
                      setForm({ ...form, amount: target.value })
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor={id + "trx"}>Transaction ID</Label>
                  <Input
                    id={id + "trx"}
                    aria-describedby={id + "where"}
                    autoComplete="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                    required
                    maxLength={20}
                    placeholder="BLP4X7K2QM"
                    value={form.trxId}
                    onChange={({ target }) =>
                      setForm({ ...form, trxId: target.value })
                    }
                  />
                  <p
                    id={id + "where"}
                    className="text-muted-foreground text-sm"
                  >
                    It is called TrxID in the message bKash sends you.
                  </p>
                </div>
                <div className="flex min-h-11 items-center gap-3">
                  <Checkbox
                    id={id + "hidden"}
                    checked={form.hidden}
                    onCheckedChange={(hidden) =>
                      setForm({ ...form, hidden: hidden === true })
                    }
                  />
                  <Label htmlFor={id + "hidden"}>
                    Don’t show others that I donated
                  </Label>
                </div>
              </div>
              <SheetFooter>
                <ActionError error={action.error} className="basis-full" />
                <Button disabled={action.pending}>
                  {action.pending ? "Checking…" : "I have sent it"}
                </Button>
              </SheetFooter>
            </form>
          </SheetBody>
        )}
      </SheetContent>
    </Sheet>
  );
}

export function Vote({
  upgrade,
  name,
  mine,
}: {
  upgrade: string;
  name: string;
  mine: boolean;
}) {
  const action = useScheduleAction();
  return (
    <>
      <Button
        variant="outline"
        aria-pressed={mine}
        aria-label={mine ? `Your vote is for ${name}` : `Vote for ${name}`}
        className={mine ? "border-action bg-selected text-action" : ""}
        disabled={action.pending}
        onClick={() => mine || void action.run(() => voteForUpgrade(upgrade))}
      >
        {mine ? "Your vote" : "Vote"}
      </Button>
      <ActionError error={action.error} className="basis-full" />
    </>
  );
}

export function Withdraw({ id }: { id: string }) {
  const action = useScheduleAction();
  return (
    <>
      <Button
        variant="ghost"
        disabled={action.pending}
        onClick={() => void action.run(() => withdrawDonation(id))}
      >
        Take back
      </Button>
      <ActionError error={action.error} />
    </>
  );
}
