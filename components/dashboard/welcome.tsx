"use client";

import { useRouter } from "next/navigation";
import {
  startTransition,
  useActionState,
  useEffect,
  useId,
  useState,
  type ReactNode,
} from "react";
import { busy } from "@/components/guide/busy";
import DistrictInput from "@/components/people/district-input";
import GenderChoice from "@/components/people/gender-choice";
import Choice from "@/components/shared/choice";
import SignInAgain from "@/components/shared/sign-in-again";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  audienceLabels,
  BLOOD_GROUPS,
  PROFILE_FIELDS,
  PROFILE_SAVED,
  PROFILE_VISIBILITIES,
  type ShownFieldKey,
} from "@/lib/student-profile";
import { saveWelcome } from "@/lib/student-profile-actions";
import { LATER_DAYS, WELCOME_COOKIE, type WelcomeAsks } from "./welcome-rules";

const LOOK_MS = 400;
const fields = Object.fromEntries(
  PROFILE_FIELDS.map((field) => [field.key, field]),
) as Record<ShownFieldKey, (typeof PROFILE_FIELDS)[number]>;

function later() {
  document.cookie = `${WELCOME_COOKIE}=1; path=/dashboard; max-age=${LATER_DAYS * 86_400}; samesite=lax`;
}

/**
 * Asks a new student about themselves on their first visit. They can do it
 * later, and then it asks again after some days.
 */
export default function Welcome({
  roll,
  asks,
}: {
  roll: string;
  asks: WelcomeAsks;
}) {
  const id = useId();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [audience, setAudience] = useState("series");
  const [message, submit, pending] = useActionState(
    async (previous: string, form: FormData) => {
      const result = await saveWelcome(previous, form).catch(
        () => "Could not save it. Please try again.",
      );
      if (result !== PROFILE_SAVED) return result;
      setDone(true);
      setOpen(false);
      router.refresh();
      return "";
    },
    "",
  );
  useEffect(() => {
    if (done) return;
    // Never over something else, such as a running test.
    const timer = setInterval(() => {
      if (
        busy() ||
        document.querySelector("[data-test-running]") ||
        // The same questions are on this page.
        window.location.pathname === "/dashboard/profile"
      )
        return;
      clearInterval(timer);
      setOpen(true);
    }, LOOK_MS);
    return () => clearInterval(timer);
  }, [done]);

  const field = (key: ShownFieldKey, input: (id: string) => ReactNode) => (
    <div className="grid content-start gap-2">
      <Label htmlFor={id + key}>{fields[key].label}</Label>
      {input(id + key)}
    </div>
  );
  const text = (key: ShownFieldKey, box: string) => (
    <Input
      id={box}
      name={key}
      maxLength={160}
      autoComplete="off"
      inputMode={key === "whatsapp" ? "tel" : "text"}
      placeholder={fields[key].placeholder}
    />
  );
  const placed = (key: "school" | "college") =>
    field(key, (box) => (
      <>
        {text(key, box)}
        <DistrictInput
          name={key + "District"}
          aria-label={fields[key].label + " location"}
          placeholder="Location, such as Rajshahi"
        />
      </>
    ));
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next || pending) return;
        later();
        setOpen(false);
      }}
    >
      <DialogContent className={asks.details ? "sm:max-w-2xl" : undefined}>
        <DialogHeader>
          <DialogTitle className="text-title">
            {asks.details ? "Tell others about you" : "One question"}
          </DialogTitle>
          <DialogDescription className="text-base">
            {asks.details
              ? "It goes on your card in Students. Leave out what you don’t want to say. You can change it on your profile."
              : "We need this to know whose profile pictures you can see."}
          </DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-6"
          aria-busy={pending}
          // A form `action` would empty the boxes after a mistake.
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            startTransition(() => submit(form));
          }}
        >
          <input type="hidden" name="roll" value={roll} />
          {asks.gender && <GenderChoice />}
          {asks.details && (
            <>
              <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                {field("bloodGroup", (box) => (
                  <Choice
                    id={box}
                    label="Blood group"
                    name="bloodGroup"
                    options={[
                      ["", "Not set"],
                      ...BLOOD_GROUPS.map((group) => [group, group] as const),
                    ]}
                    className="w-full"
                  />
                ))}
                {field("hometown", (box) => (
                  <DistrictInput
                    id={box}
                    name="hometown"
                    placeholder={fields.hometown.placeholder}
                  />
                ))}
                {placed("school")}
                {placed("college")}
                {field("whatsapp", (box) => text("whatsapp", box))}
                {field("facebook", (box) => text("facebook", box))}
              </div>
              <div className="grid gap-2">
                <Label htmlFor={id + "audience"}>Who can see this</Label>
                <Choice
                  id={id + "audience"}
                  label="Who can see this"
                  value={audience}
                  onChange={setAudience}
                  options={PROFILE_VISIBILITIES.map(
                    (option) => [option, audienceLabels[option]] as const,
                  )}
                  className="w-full sm:w-72"
                />
                <p className="text-muted-foreground text-sm">
                  You can choose it for each detail on your profile.
                </p>
              </div>
              {["profile", ...PROFILE_FIELDS.map(({ key }) => key)].map(
                (key) => (
                  <input
                    key={key}
                    type="hidden"
                    name={"audience-" + key}
                    value={audience}
                  />
                ),
              )}
            </>
          )}
          {message && (
            <div className="grid gap-2">
              <p role="alert" className="text-destructive text-base">
                {message}
              </p>
              <SignInAgain message={message} />
            </div>
          )}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={pending}
              onClick={() => {
                later();
                setOpen(false);
              }}
            >
              Do this later
            </Button>
            <Button disabled={pending}>{pending ? "Saving…" : "Save"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
