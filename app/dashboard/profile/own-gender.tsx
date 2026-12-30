"use client";

import { useRouter } from "next/navigation";
import { startTransition, useActionState } from "react";
import GenderChoice from "@/components/people/gender-choice";
import SignInAgain from "@/components/shared/sign-in-again";
import { Button } from "@/components/ui/button";
import { genderNames, type Gender } from "@/lib/gender";
import { PROFILE_SAVED } from "@/lib/student-profile";
import { saveOwnGender } from "@/lib/student-profile-actions";

/** Chosen once, because it decides whose pictures a student sees. */
export default function OwnGender({
  roll,
  gender,
}: {
  roll: string;
  gender: Gender | null;
}) {
  const router = useRouter();
  const [message, submit, pending] = useActionState(
    async (_previous: string, form: FormData) => {
      const result = await saveOwnGender(form).catch(
        () => "Could not save it. Please try again.",
      );
      if (result !== PROFILE_SAVED) return result;
      router.refresh();
      return "";
    },
    "",
  );
  if (gender)
    return (
      <section aria-labelledby="gender-title" className="grid gap-1">
        <h2 id="gender-title" className="text-section">
          Gender
        </h2>
        <p className="text-base">{genderNames[gender]}</p>
        <p className="text-muted-foreground text-base">
          You see the profile pictures of your own gender only. Ask the
          administrator if this is wrong.
        </p>
      </section>
    );
  return (
    <form
      className="grid max-w-sm gap-4"
      aria-busy={pending}
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        startTransition(() => submit(form));
      }}
    >
      <input type="hidden" name="roll" value={roll} />
      <GenderChoice />
      {message && (
        <div className="grid gap-2">
          <p role="alert" className="text-destructive text-sm">
            {message}
          </p>
          <SignInAgain message={message} />
        </div>
      )}
      <Button variant="outline" className="w-fit" disabled={pending}>
        {pending ? "Saving…" : "Save gender"}
      </Button>
    </form>
  );
}
