"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PASSWORD_LENGTH } from "@/lib/roll-rules";

/** A new password, typed twice. */
export default function NewPasswordForm({
  save,
  onSaved,
  onBusy,
  label,
  least = PASSWORD_LENGTH,
  children,
}: {
  /** Answers with what went wrong, or with nothing. */
  save: (form: FormData) => Promise<string>;
  onSaved: () => void;
  onBusy?: (busy: boolean) => void;
  label: string;
  /** The fewest characters it may have. */
  least?: number;
  /** Hidden fields that say whose password it is. */
  children?: ReactNode;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const working = (now: boolean) => {
    setBusy(now);
    onBusy?.(now);
  };
  const field = {
    type: "password",
    autoComplete: "new-password",
    minLength: least,
    maxLength: 128,
    required: true,
  };
  return (
    <form
      className="grid gap-3"
      aria-busy={busy}
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        working(true);
        try {
          const message = await save(form);
          setError(message);
          if (!message) onSaved();
        } catch {
          setError("Could not reach the server.");
        } finally {
          working(false);
        }
      }}
    >
      {children}
      <Label htmlFor="password">New password</Label>
      <Input
        {...field}
        id="password"
        name="password"
        aria-describedby="password-rule"
      />
      <p id="password-rule" className="text-muted-foreground text-sm">
        At least {least} characters. A longer one is harder to guess.
      </p>
      <Label htmlFor="confirm">Confirm new password</Label>
      <Input {...field} id="confirm" name="confirm" />
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}
      <Button disabled={busy}>{busy ? "Saving…" : label}</Button>
    </form>
  );
}
