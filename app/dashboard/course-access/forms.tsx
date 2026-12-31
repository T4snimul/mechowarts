"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import ActionError from "@/components/schedule/action-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buyCourse, buySemester, checkCode } from "@/lib/course-access/actions";
import { withdrawDonation } from "@/lib/donations/actions";
import { taka } from "@/lib/notes/words";
import type { ActionResult } from "@/lib/schedule/types";

type Props = { course: string; amount: number };
export function Checkout({
  course,
  amount,
  number,
}: Props & { number: string }) {
  const [code, setCode] = useState("");
  const [price, set] = useState(amount);
  const [applied, apply] = useState("");
  const action = useScheduleAction(code);
  const changed = code.trim().toUpperCase() !== applied;
  return (
    <section className="border-line grid gap-5 border-t pt-5">
      <h2 className="text-section">
        Unlock {course} for {taka(price)}
      </h2>
      <form
        className="grid gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          void action.run(
            () => checkCode(course, code.trim()),
            (result) => {
              if (result) {
                set(result.amount);
                apply(result.discount ?? "");
              }
            },
          );
        }}
      >
        <Label htmlFor="discount">Discount code (optional)</Label>
        <div className="flex gap-2">
          <Input
            id="discount"
            maxLength={32}
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <Button variant="outline" disabled={!changed || action.pending}>
            Apply
          </Button>
        </div>
        {applied && (
          <p role="status">
            {applied} saves you {taka(amount - price)}.
          </p>
        )}
      </form>
      {changed ? (
        <p>Apply the code or restore the previous value before paying.</p>
      ) : (
        <PayForm
          amount={price}
          number={number}
          pay={(trx) => buyCourse(course, applied, price, trx)}
        />
      )}
      <ActionError error={action.error} />
    </section>
  );
}

/** All courses of a semester that this student does not have yet. */
export function SemesterCheckout({
  level,
  amount,
  number,
}: {
  level: string;
  amount: number;
  number: string;
}) {
  return (
    <section className="border-line grid gap-5 border-t pt-5">
      <h2 className="text-section">
        Unlock semester {level} for {taka(amount)}
      </h2>
      <PayForm
        amount={amount}
        number={number}
        pay={(trx) => buySemester(level, amount, trx)}
      />
    </section>
  );
}

/** Where to send the money, and a box for the transaction ID. */
export function PayForm({
  amount,
  number,
  pay,
}: {
  amount: number;
  number: string;
  pay: (transaction: string) => Promise<ActionResult<void>>;
}) {
  const [trx, enter] = useState("");
  const action = useScheduleAction(trx);
  return (
    <form
      className="grid gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        void action.run(() => pay(trx));
      }}
    >
      <p>
        Use bKash Send Money to send <strong>{taka(amount)}</strong> to{" "}
        <strong className="tabular-nums select-all">{number}</strong>. Enter the
        transaction ID from your receipt.
      </p>
      <Label htmlFor="transaction">Transaction ID</Label>
      <Input
        id="transaction"
        autoComplete="off"
        required
        value={trx}
        onChange={(e) => enter(e.target.value)}
      />
      <Button disabled={action.pending} className="w-fit">
        Verify payment
      </Button>
      <ActionError error={action.error} />
    </form>
  );
}

export function Pending({
  payment,
}: {
  payment: { id: string; trxId: string; amount: number };
}) {
  const action = useScheduleAction();
  const router = useRouter();
  return (
    <div className="grid gap-3">
      <p role="status">
        Waiting for verification of {taka(payment.amount)} · {payment.trxId}.
        Please don’t pay again.
      </p>
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => router.refresh()}>Check status</Button>
        <Button
          disabled={action.pending}
          variant="outline"
          onClick={() => void action.run(() => withdrawDonation(payment.id))}
        >
          Withdraw this submission
        </Button>
      </div>
      <ActionError error={action.error} />
    </div>
  );
}
