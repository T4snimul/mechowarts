"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import ActionError from "@/components/schedule/action-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  buyCourse,
  checkCode,
  setDiscount,
  setPrice,
} from "@/lib/course-access/actions";
import { withdrawDonation } from "@/lib/donations/actions";
import { taka } from "@/lib/notes/words";

type Props = { course: string; amount: number };
export function Checkout({
  course,
  amount,
  number,
}: Props & { number: string }) {
  const [code, setCode] = useState("");
  const [price, set] = useState(amount);
  const [applied, apply] = useState("");
  const [trx, enter] = useState("");
  const action = useScheduleAction(code + trx);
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
        <form
          className="grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            void action.run(() => buyCourse(course, applied, price, trx));
          }}
        >
          <p>
            Use bKash Send Money to send <strong>{taka(price)}</strong> to{" "}
            <strong className="tabular-nums select-all">{number}</strong>. Enter
            the transaction ID from your receipt.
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
        </form>
      )}
      <ActionError error={action.error} />
    </section>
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

export function Pricing({
  course,
  amount,
  standard,
  discounts,
}: Props & {
  standard: number;
  discounts: { code: string; percent: number }[];
}) {
  const action = useScheduleAction();
  const [status, saved] = useState("");
  return (
    <section className="border-line grid gap-5 border-t pt-5">
      <h2 className="text-section">Price and discounts</h2>
      <form
        className="grid gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          void action.run(
            () => setPrice(course, Number(data.get("price"))),
            () => saved("Price saved."),
          );
        }}
      >
        <Label htmlFor="price">Price in taka</Label>
        <Input
          id="price"
          name="price"
          type="number"
          required
          min={1}
          max={100000}
          defaultValue={amount}
        />
        <div className="flex flex-wrap gap-2">
          <Button disabled={action.pending}>Save price</Button>
          <Button
            type="button"
            variant="outline"
            disabled={action.pending}
            onClick={() =>
              void action.run(
                () => setPrice(course, null),
                () => saved("Default price restored."),
              )
            }
          >
            Use default ({taka(standard)})
          </Button>
        </div>
      </form>
      <form
        className="grid gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const data = new FormData(form);
          void action.run(
            () =>
              setDiscount(
                course,
                String(data.get("code")),
                Number(data.get("percent")),
              ),
            () => {
              form.reset();
              saved("Discount saved.");
            },
          );
        }}
      >
        <Label htmlFor="code">Reusable code for {course}</Label>
        <Input id="code" name="code" required minLength={3} maxLength={32} />
        <Label htmlFor="percent">Percent off</Label>
        <Input
          id="percent"
          name="percent"
          type="number"
          required
          min={1}
          max={99}
        />
        <Button variant="outline" className="w-fit" disabled={action.pending}>
          Save discount
        </Button>
      </form>
      <ul className="divide-line divide-y">
        {discounts.map((d) => (
          <li
            key={d.code}
            className="flex flex-wrap items-center justify-between gap-3 py-2"
          >
            <span>
              {d.code} · {d.percent}% off
            </span>
            <Button
              disabled={action.pending}
              variant="ghost"
              onClick={() =>
                void action.run(
                  () => setDiscount(course, d.code, null),
                  () => saved("Discount removed."),
                )
              }
            >
              Remove {d.code}
            </Button>
          </li>
        ))}
      </ul>
      {status && <p role="status">{status}</p>}
      <ActionError error={action.error} />
    </section>
  );
}
