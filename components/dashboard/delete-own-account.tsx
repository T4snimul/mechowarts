"use client";

import { useState } from "react";
import { useClerk } from "@clerk/nextjs";
import { ChevronRight, Trash2 } from "lucide-react";
import ActionError from "@/components/schedule/action-error";
import type { ActionErrorState } from "@/components/schedule/use-schedule-action";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { deleteOwnAccount } from "@/lib/roll-actions";

type Props = { roll: string; className: string };

/** A row of the settings, and the last one: it ends every login they have. */
export default function DeleteOwnAccount({
  google,
  ...props
}: Props & { google: boolean }) {
  return google ? <WithGoogle {...props} /> : <Delete {...props} />;
}

function WithGoogle(props: Props) {
  const clerk = useClerk();
  return <Delete {...props} signOut={() => clerk.signOut()} />;
}

function Delete({
  roll,
  className,
  signOut,
}: Props & { signOut?: () => Promise<void> }) {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<ActionErrorState | null>(null);
  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      const result = await deleteOwnAccount(typed);
      if (!result.ok) {
        setError({ message: result.error ?? "Please try again." });
        setBusy(false);
        return;
      }
    } catch {
      setError({
        message:
          "We could not reach the server. Check your connection and try again.",
      });
      setBusy(false);
      return;
    }
    // The account is gone, so Google may not know this session any more.
    await signOut?.().catch(() => {});
    // A full load, so nothing of the account stays in the browser's memory.
    window.location.replace("/sign-in");
  };
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (busy) return;
        setOpen(next);
        setTyped("");
        setError(null);
      }}
    >
      <DialogTrigger asChild>
        <button type="button" className={className}>
          <Trash2 aria-hidden />
          <span className="text-danger flex-1 group-hover:underline">
            Delete account
          </span>
          <ChevronRight aria-hidden />
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete your account?</DialogTitle>
          <DialogDescription>
            This can’t be undone. Your login, profile, marks, progress,
            messages, notes and posts are erased, and courses you unlocked are
            locked again. Whoever paid for your notes can’t open them any more.
            Payments, questions you wrote and photos in the album stay without
            your name.
          </DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            void submit();
          }}
        >
          <Label htmlFor="delete-roll">Type {roll} to be sure</Label>
          <Input
            id="delete-roll"
            inputMode="numeric"
            autoComplete="off"
            required
            value={typed}
            onChange={({ target }) => setTyped(target.value)}
          />
          <Button
            variant="destructive"
            className="w-fit"
            disabled={busy || typed.trim() !== roll}
          >
            Delete my account
          </Button>
          <ActionError error={error} />
        </form>
      </DialogContent>
    </Dialog>
  );
}
