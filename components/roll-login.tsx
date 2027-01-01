"use client";
import { useActionState, useState } from "react";
import Link from "next/link";
import { useSignIn } from "@clerk/nextjs";
import Brand from "@/components/shared/brand";
import { UserRound } from "lucide-react";
import { lookupRoll, rollLogin, type RollLookup } from "@/lib/roll-actions";
import GenderChoice from "@/components/people/gender-choice";
import { withWayBack } from "@/lib/way-back";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function GoogleButton({
  main = false,
  back,
}: {
  main?: boolean;
  back: string;
}) {
  const { signIn } = useSignIn();
  const [failed, setFailed] = useState(false);
  const [starting, setStarting] = useState(false);
  async function start() {
    setFailed(false);
    setStarting(true);
    try {
      const { error } = await signIn.sso({
        strategy: "oauth_google",
        redirectCallbackUrl: withWayBack("/sso-callback", back),
        redirectUrl: back,
      });
      if (error) setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      setStarting(false);
    }
  }
  return (
    <>
      <Button
        type="button"
        variant={main ? "default" : "outline"}
        className="w-full"
        onClick={start}
        disabled={starting}
      >
        <svg
          className={"size-4 " + (main ? "rounded-full bg-white p-px" : "")}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.99.66-2.25 1.05-3.72 1.05-2.86 0-5.29-1.93-6.16-4.53H2.16v2.84A11 11 0 0 0 12 23Z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.1A6.6 6.6 0 0 1 5.84 9.9V7.06H2.16A11 11 0 0 0 2.16 16.94Z"
          />
          <path
            fill="#EA4335"
            d="M12 5.37c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.56 10.56 0 0 0 12 1a11 11 0 0 0-9.84 6.06L5.84 9.9C6.71 7.3 9.14 5.37 12 5.37Z"
          />
        </svg>
        {starting ? "Opening Google…" : "Continue with Google"}
      </Button>
      {failed && (
        <p role="alert" className="text-destructive text-sm">
          Google sign in couldn’t start.{" "}
          <Link
            href={withWayBack("/sign-in/google", back)}
            className="underline"
          >
            Try the other sign in page
          </Link>
        </p>
      )}
    </>
  );
}
/** The cells and what is written under them stand on the same columns. */
const cells =
  "grid grid-cols-[repeat(2,1fr)_0.25fr_repeat(2,1fr)_0.25fr_repeat(3,1fr)]";

// What each kind of student reads once we know their roll number.
const steps = {
  password: { title: "Welcome back", note: "Enter your password to sign in." },
  google: {
    title: "Welcome back",
    note: "You use Google to sign in here. You can add a password in the settings of your profile.",
  },
  register: {
    title: "Create your account",
    note: "This roll number is new here. Your class representative or an administrator will check it is you before the dashboard opens.",
  },
  closed: {
    title: "Your series is not here yet",
    note: "An administrator has to add it first. You can still try your RUET Google account.",
  },
};

// Why a student who was signed in with a roll number landed here.
const endings = {
  removed:
    "Your request was not approved, or your account was removed. If that is a mistake, ask your class representative. Then enter your roll number to ask again.",
  ended:
    "Your sign in has ended, so please sign in again. If that doesn’t work, ask your class representative or an administrator.",
};

export default function LoginForm({
  rejected,
  ended = null,
  back = "/dashboard",
}: {
  rejected: boolean;
  ended?: keyof typeof endings | null;
  /** The page to open afterwards, from `wayBack`. */
  back?: string;
}) {
  const [roll, setRoll] = useState("");
  const [student, setStudent] = useState<RollLookup | null>(null);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");
  const [active, setActive] = useState(-1);

  async function check(form: HTMLFormElement) {
    if (!/^[0-9]{2}08[0-9]{3}$/.test(roll)) {
      form.querySelector("input")?.focus();
      setError("Enter a seven digit Mechatronics roll number, like 2408001.");
      return;
    }
    setError("");
    setChecking(true);
    const found = await lookupRoll(roll).catch(() => null);
    setChecking(false);
    if (found) setStudent(found);
    else setError("We couldn’t check your roll number. Please try again.");
  }

  const next = student?.next;
  const known = next === "password" || next === "google";
  return (
    <section className="w-full max-w-sm">
      <Link
        href="/"
        className="flex min-h-11 w-fit items-center gap-2 text-base font-semibold"
      >
        <Brand />
      </Link>
      <h1 className="text-title mt-10">
        {next ? steps[next].title : "What is your roll number?"}
        {known && student?.name && ", " + student.name}
      </h1>
      <p className="text-muted-foreground mt-2 text-base">
        {next
          ? steps[next].note
          : "It is all we need to find your series and your account."}
      </p>
      {next && (
        <div className="sheet mt-6 flex items-center gap-3 px-4 py-3">
          <Avatar size="lg">
            {student?.image && <AvatarImage src={student.image} alt="" />}
            <AvatarFallback aria-hidden="true">
              {student?.name ? (
                student.name.charAt(0).toUpperCase()
              ) : (
                <UserRound className="size-5" />
              )}
            </AvatarFallback>
          </Avatar>
          <p className="min-w-0 flex-1 text-base tabular-nums">
            <span className="text-ink block font-semibold">Roll {roll}</span>
            <span className="text-muted-foreground block text-sm">
              {roll.slice(0, 2)} Series, Mechatronics
            </span>
          </p>
          <Button
            variant="link"
            className="px-0 max-sm:h-11"
            onClick={() => setStudent(null)}
          >
            Change
          </Button>
        </div>
      )}
      {rejected && !next && (
        <p className="text-destructive mt-4" role="alert">
          That Google account is not a RUET Mechatronics one. Choose your
          student account.
        </p>
      )}
      {ended && !rejected && !next && (
        <p className="sheet mt-6 px-4 py-3" role="status">
          {endings[ended]}
        </p>
      )}
      {!next && (
        <form
          className="mt-6"
          aria-busy={checking}
          onSubmit={(e) => {
            e.preventDefault();
            void check(e.currentTarget);
          }}
        >
          <Label htmlFor="roll" className="sr-only">
            Roll number
          </Label>
          <div className="relative">
            <input
              className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
              id="roll"
              name="roll"
              inputMode="numeric"
              autoComplete="username"
              value={roll}
              aria-invalid={!!error}
              aria-describedby={error ? "roll-error" : "roll-hint"}
              onChange={(e) => {
                const digits = e.target.value
                  .replace(/[^0-9]/g, "")
                  .slice(0, 7);
                setRoll(digits);
                setActive(Math.min(digits.length, 6));
                setError("");
              }}
              onSelect={(e) =>
                setActive(Math.min(e.currentTarget.selectionStart ?? 0, 6))
              }
              onFocus={() => setActive(Math.min(roll.length, 6))}
              onBlur={() => setActive(-1)}
              onClick={(e) => {
                const box = e.currentTarget.getBoundingClientRect();
                const pos = Math.min(
                  roll.length,
                  Math.floor(((e.clientX - box.left) / box.width) * 7),
                );
                e.currentTarget.setSelectionRange(pos, pos + 1);
                setActive(Math.min(pos, 6));
              }}
            />
            <div aria-hidden="true" className={cells + " gap-x-1.5"}>
              {[0, 1, -1, 2, 3, -1, 4, 5, 6].map((i, n) =>
                i < 0 ? (
                  <span key={n} />
                ) : (
                  <span
                    key={n}
                    className={
                      "bg-sheet text-ink grid h-14 place-items-center rounded-md border text-xl font-semibold tabular-nums " +
                      (active === i
                        ? "border-action ring-action ring-1"
                        : "border-input")
                    }
                  >
                    {roll[i]}
                  </span>
                ),
              )}
            </div>
          </div>
          <div
            aria-hidden="true"
            className={
              cells +
              " text-muted-foreground mt-2 gap-x-1.5 text-sm tabular-nums"
            }
          >
            <span className="col-span-2">
              {/^\d\d/.test(roll) ? roll.slice(0, 2) + " Series" : "Series"}
            </span>
            <span className="col-span-2 col-start-4">
              {roll.slice(2, 4) === "08" ? "Mechatronics" : "Department"}
            </span>
            <span className="col-span-3 col-start-7">You</span>
          </div>
          <p
            id="roll-hint"
            className="text-muted-foreground mt-3 text-sm tabular-nums"
          >
            Seven digits, like 2408001
          </p>
          {error && (
            <p
              role="alert"
              id="roll-error"
              className="text-destructive mt-2 text-sm"
            >
              {error}
            </p>
          )}
          <Button className="mt-6 w-full" type="submit" disabled={checking}>
            {checking ? "Checking…" : "Continue"}
          </Button>
        </form>
      )}
      {(next === "password" || next === "register") && (
        <Credentials roll={roll} register={next === "register"} back={back} />
      )}
      {next === "google" || next === "closed" ? (
        <div className="mt-4 grid gap-2">
          <GoogleButton main back={back} />
          {next === "google" && (
            <Button
              variant="link"
              onClick={() =>
                setStudent({ next: "register", name: null, image: null })
              }
            >
              Use a password instead
            </Button>
          )}
        </div>
      ) : (
        <>
          <div className="text-muted-foreground before:bg-line after:bg-line my-5 flex items-center gap-3 text-sm before:h-px before:flex-1 after:h-px after:flex-1">
            or
          </div>
          <GoogleButton back={back} />
        </>
      )}
      <p className="text-muted-foreground mt-8 text-sm">
        {!next && "New here? Type your roll, and we will set you up. "}
        <Link
          href="/privacy"
          className="text-action inline-flex items-center underline max-sm:min-h-11"
        >
          Privacy
        </Link>
      </p>
    </section>
  );
}
function Credentials({
  roll,
  register,
  back,
}: {
  roll: string;
  register: boolean;
  back: string;
}) {
  const [message, submit, pending] = useActionState(rollLogin, "");
  return (
    <form action={submit} className="mt-4 grid gap-2" aria-busy={pending}>
      <input
        type="hidden"
        name="mode"
        value={register ? "register" : "login"}
      />
      <input type="hidden" name="roll" value={roll} autoComplete="username" />
      <input type="hidden" name="back" value={back} />
      {register && (
        <>
          <Label htmlFor="fullName">Full name</Label>
          <Input
            autoFocus
            id="fullName"
            name="fullName"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            className="mb-2"
          />
          <div className="mb-2">
            <GenderChoice />
          </div>
        </>
      )}
      <Label htmlFor="password">
        {register ? "Choose a password" : "Password"}
      </Label>
      <Input
        type="password"
        autoFocus={!register}
        id="password"
        name="password"
        autoComplete={register ? "new-password" : "current-password"}
        required
        minLength={4}
        maxLength={128}
        aria-describedby={register ? "password-rule" : undefined}
      />
      {register && (
        <p id="password-rule" className="text-muted-foreground text-sm">
          At least 4 characters. A longer one is harder to guess.
        </p>
      )}
      {message && (
        <p role="alert" className="text-destructive text-sm">
          {message}
        </p>
      )}
      <Button className="mt-4" disabled={pending}>
        {pending ? "Please wait…" : register ? "Ask for approval" : "Sign in"}
      </Button>
      <p className="text-muted-foreground text-sm">
        {register
          ? "Marks belong to your roll number. A Google sign in with the same roll shows them too."
          : "Forgot it? Sign in with Google and choose a new one in your profile, or ask an administrator."}
      </p>
    </form>
  );
}
