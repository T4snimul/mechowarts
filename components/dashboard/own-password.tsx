"use client";

import { useState } from "react";
import { ChevronRight, KeyRound } from "lucide-react";
import NewPasswordForm from "@/components/new-password-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { setOwnPassword } from "@/lib/roll-actions";

/** A row of the settings. Lets a Google student sign in with their roll too. */
export default function OwnPassword({
  roll,
  chosen,
  admin,
  className,
}: {
  roll: string;
  /** They have a password already. */
  chosen: boolean;
  admin: boolean;
  className: string;
}) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const change = chosen || saved;
  return (
    <Dialog open={open} onOpenChange={(next) => !busy && setOpen(next)}>
      <DialogTrigger asChild>
        <button type="button" className={className}>
          <KeyRound aria-hidden />
          <span className="flex-1 py-2">
            <span className="group-hover:underline">
              {change ? "Change your password" : "Set a password"}
            </span>
            <span role="status" className="text-muted-foreground block text-sm">
              {saved
                ? "Saved. You can sign in with it now."
                : change
                  ? "You can sign in with Google or with your roll number"
                  : "To sign in with your roll number too"}
            </span>
          </span>
          <ChevronRight aria-hidden />
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {change ? "Change your password" : "Set a password"}
          </DialogTitle>
          <DialogDescription>
            {change
              ? "Every device that signed in with the old one has to sign in again."
              : `Next time you can enter ${roll} and this password. Google keeps working too.`}
            {admin &&
              " The Admin pages open only after signing in with Google."}
          </DialogDescription>
        </DialogHeader>
        <NewPasswordForm
          label="Save password"
          save={setOwnPassword}
          onBusy={setBusy}
          onSaved={() => {
            setSaved(true);
            setOpen(false);
          }}
        >
          {/* The browser remembers the password for this name. */}
          <input
            type="text"
            name="username"
            autoComplete="username"
            value={roll}
            readOnly
            hidden
          />
        </NewPasswordForm>
      </DialogContent>
    </Dialog>
  );
}
