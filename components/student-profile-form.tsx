"use client";
import {
  startTransition,
  useActionState,
  useEffect,
  useId,
  useState,
} from "react";
import { Globe, Lock, Users, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import DistrictInput from "@/components/people/district-input";
import { profileIcons } from "@/components/shared/profile-icons";
import Choice from "@/components/shared/choice";
import Block from "@/components/shared/block";
import SignInAgain from "@/components/shared/sign-in-again";
import {
  keepProfileDraft,
  readProfileDraft,
  type ProfileDraft,
} from "@/lib/profile-draft";
import { saveStudentProfile } from "@/lib/student-profile-actions";
import {
  BLOOD_GROUPS,
  PROFILE_FIELDS,
  PROFILE_FIELD_KEYS,
  PROFILE_SAVED,
  PROFILE_VISIBILITIES,
  audienceLabels,
  detailIssue,
  placeKeyOf,
  type ProfileDetails,
  type ProfileFieldKey,
  type ProfileVisibility,
} from "@/lib/student-profile";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/utils";

const audienceIcons = {
  private: Lock,
  series: Users,
  series_and_juniors: UsersRound,
  public: Globe,
};
/** An older answer that is not on the list stays there to choose. */
const bloodOptions = (saved: string | null) => [
  ["", "Not set"] as const,
  ...(saved && !BLOOD_GROUPS.includes(saved) ? [saved] : [])
    .concat(BLOOD_GROUPS)
    .map((group) => [group, group] as const),
];

const columns =
  "sm:grid sm:grid-cols-[9rem_minmax(0,1fr)_10.5rem] sm:items-center sm:gap-4";

type Props = {
  roll: string;
  initial: ProfileDetails;
  audience: ProfileVisibility;
};

/** Starts again once the browser can say what was left unsaved. */
export default function StudentProfileForm(props: Props) {
  return useHydrated() ? (
    <ProfileForm
      key="ready"
      {...props}
      draft={readProfileDraft(props.roll)}
      ready
    />
  ) : (
    <ProfileForm key="loading" {...props} />
  );
}

function ProfileForm({
  roll,
  initial,
  audience,
  draft,
  ready = false,
}: Props & { draft?: ProfileDraft; ready?: boolean }) {
  const field = useId();
  const [saved, setSaved] = useState({ scope: audience, details: initial });
  const [scope, setScope] = useState(draft?.scope ?? audience);
  const [details, setDetails] = useState({ ...initial, ...draft?.details });
  // Complaints wait until someone tries to save.
  const [checked, setChecked] = useState(false);
  const [message, submit, pending] = useActionState(
    async (previous: string, form: FormData) => {
      const result = await saveStudentProfile(previous, form);
      if (result === PROFILE_SAVED) setSaved({ scope, details });
      return result;
    },
    "",
  );
  const typed = (key: ProfileFieldKey) => details[key].value ?? "";
  const retyped = (key: ProfileFieldKey) =>
    typed(key).trim() !== (saved.details[key].value ?? "");
  const changed = PROFILE_FIELD_KEYS.filter(
    (key) =>
      details[key].visibility !== saved.details[key].visibility ||
      typed(key) !== (saved.details[key].value ?? ""),
  );
  const dirty = scope !== saved.scope || changed.length > 0;
  // What was saved before may stay as it is, even when it looks odd.
  const issue = (key: ProfileFieldKey) =>
    retyped(key) ? detailIssue(key, typed(key)) : "";
  const kept =
    dirty &&
    JSON.stringify({
      scope: scope === saved.scope ? undefined : scope,
      details: Object.fromEntries(
        changed.map((key) => [
          key,
          { value: typed(key), visibility: details[key].visibility },
        ]),
      ),
    });
  useEffect(() => {
    if (ready) keepProfileDraft(roll, kept);
  }, [ready, roll, kept]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = true;
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  return (
    <form
      className="stack"
      // A form `action` resets the form when it ends, which puts the radio
      // buttons back to the choice the page loaded with.
      onSubmit={(event) => {
        event.preventDefault();
        setChecked(true);
        const wrong = PROFILE_FIELDS.find(({ key }) => issue(key));
        if (wrong) {
          const box = document.getElementById(field + wrong.key);
          box?.focus();
          // The bar at the bottom would cover what is wrong.
          box?.scrollIntoView?.({ block: "center" });
          return;
        }
        const form = new FormData(event.currentTarget);
        startTransition(() => submit(form));
      }}
    >
      <input type="hidden" name="roll" value={roll} />
      <Block title="What others see">
        <fieldset id="audience" data-guide="audience" className="scroll-mt-4">
          <legend className="text-ink text-base font-semibold">
            Who can see your profile
          </legend>
          <p className="text-muted-foreground mb-3 text-base">
            {scope === "private"
              ? "Only your friends can find you on the Students page."
              : "They see your name, your roll and the details you share below."}
          </p>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {PROFILE_VISIBILITIES.map((option) => {
              const Icon = audienceIcons[option];
              return (
                <label
                  key={option}
                  className="border-line has-checked:border-action has-checked:bg-selected has-checked:text-action has-focus-visible:outline-ring hover:border-dash flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
                >
                  <input
                    type="radio"
                    name="audience-profile"
                    value={option}
                    checked={scope === option}
                    onChange={() => setScope(option)}
                    className="sr-only"
                  />
                  <Icon aria-hidden className="size-5 shrink-0" />
                  {audienceLabels[option]}
                </label>
              );
            })}
          </div>
        </fieldset>
        <p className="text-muted-foreground mt-6 text-base">
          You can share each detail with fewer people than your profile.
        </p>
        <div
          aria-hidden
          className={cn(
            columns,
            "text-muted-foreground border-ink mt-3 border-b pb-2 text-sm font-medium max-sm:hidden",
          )}
        >
          <span>Detail</span>
          <span>Yours</span>
          <span>Who sees it</span>
        </div>
        <div className="divide-line divide-y">
          {PROFILE_FIELDS.map(({ key, label, placeholder }) => {
            const Icon = profileIcons[key];
            const id = field + key;
            const wrong = checked && issue(key);
            const placeKey = placeKeyOf(key);
            const change = (value: string) =>
              setDetails({ ...details, [key]: { ...details[key], value } });
            return (
              <div
                key={key}
                className={cn(
                  columns,
                  "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 py-3",
                )}
              >
                <Label htmlFor={id} className="text-base">
                  <Icon aria-hidden className="text-muted-foreground size-5" />
                  {label}
                </Label>
                <Choice
                  label={label + " visibility"}
                  name={"audience-" + key}
                  value={details[key].visibility}
                  options={PROFILE_VISIBILITIES.map(
                    (option) => [option, audienceLabels[option]] as const,
                  )}
                  onChange={(visibility) =>
                    setDetails({
                      ...details,
                      [key]: {
                        ...details[key],
                        visibility: visibility as ProfileVisibility,
                      },
                    })
                  }
                  className="text-muted-foreground hover:text-ink border-0 px-0 max-sm:justify-self-end sm:order-3"
                />
                <div className="grid min-w-0 gap-2 max-sm:col-span-2 lg:auto-cols-fr lg:grid-flow-col">
                  {key === "bloodGroup" ? (
                    <Choice
                      id={id}
                      label={label}
                      name={key}
                      value={typed(key)}
                      options={bloodOptions(saved.details[key].value)}
                      onChange={change}
                      className="w-full text-base md:text-sm"
                    />
                  ) : (
                    <Input
                      id={id}
                      name={key}
                      maxLength={160}
                      placeholder={placeholder}
                      inputMode={
                        key === "whatsapp"
                          ? "tel"
                          : key === "facebook"
                            ? "url"
                            : "text"
                      }
                      autoComplete={key === "whatsapp" ? "tel" : "off"}
                      value={typed(key)}
                      onChange={(e) => change(e.target.value)}
                      aria-invalid={!!wrong}
                      aria-describedby={wrong ? id + "issue" : undefined}
                    />
                  )}
                  {placeKey && (
                    <DistrictInput
                      name={placeKey}
                      aria-label={label + " location"}
                      placeholder="Location, such as Rajshahi"
                      value={typed(placeKey)}
                      onChange={(e) =>
                        setDetails({
                          ...details,
                          [placeKey]: {
                            ...details[placeKey],
                            value: e.target.value,
                          },
                        })
                      }
                    />
                  )}
                  {wrong && (
                    <p
                      id={id + "issue"}
                      role="alert"
                      className="text-danger text-sm lg:col-start-1 lg:row-start-2"
                    >
                      {wrong}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Block>
      {(dirty || pending || message) && (
        <div className="bg-sheet border-line shadow-overlay sticky bottom-0 flex min-h-16 flex-wrap items-center justify-end gap-2 rounded-xl border p-3">
          <p
            role="status"
            className={cn(
              "text-muted-foreground min-w-24 flex-1 text-sm",
              // A reason is too long to stand beside the buttons on a phone.
              message && message !== PROFILE_SAVED && "max-sm:basis-full",
            )}
          >
            {pending
              ? ""
              : dirty && (!message || message === PROFILE_SAVED)
                ? checked && changed.some((key) => issue(key))
                  ? "Correct the marked details first."
                  : "Unsaved changes"
                : message}
          </p>
          {!pending && <SignInAgain message={message} />}
          {dirty && !pending && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setScope(saved.scope);
                setDetails(saved.details);
                setChecked(false);
              }}
            >
              Discard
            </Button>
          )}
          {(dirty || pending) && (
            <Button disabled={pending}>
              {pending ? "Saving…" : "Save profile"}
            </Button>
          )}
        </div>
      )}
    </form>
  );
}
