"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import ConfirmAction from "@/components/shared/confirm-action";
import FilterPills from "@/components/shared/filter-pills";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { newDonationSecret, saveDonationNumber } from "@/lib/donations/actions";
import type { DonationWork } from "@/lib/donations/data";
import { SECRET_HEADER, TEST_MESSAGE } from "@/lib/donations/rules";
import CopyButton from "./copy-button";
import { when } from "./when";

export type Connected = { vercel: boolean; neon: boolean };

const Code = ({ children }: { children: ReactNode }) => (
  <code className="bg-muted rounded-xs px-1 text-sm break-all">{children}</code>
);

/** Each app fills in the sender and the message in its own way. */
const apps = [
  {
    value: "sms-forwarder",
    label: "SMS Forwarder",
    body: '{"from":"%from%","text":"%text%"}',
    steps: [
      "Install an SMS Forwarder app that can send to a webhook, and let it read your messages.",
      "Add a rule for the sender bKash. Write the name exactly like this.",
      "Choose Webhook or URL as where it goes, with the method POST and the address below.",
      "Add the header below, and the text below as the body, if the app asks for one.",
    ],
  },
  {
    value: "macrodroid",
    label: "MacroDroid",
    body: '{"from":"[sms_number]","text":"[sms_message]"}',
    steps: [
      "Add a macro with the trigger SMS Received, from the sender bKash.",
      "Add the action HTTP Request, with the method POST and the address below.",
      "Under Header Params, add the header below.",
      "Under Content Body, choose application/json and paste the text below.",
    ],
  },
  {
    value: "tasker",
    label: "Tasker",
    body: '{"from":"%SMSRF","text":"%SMSRB"}',
    steps: [
      "Add a profile with Event, Phone, Received Text and the sender bKash.",
      "Add the task Net, HTTP Request, with the method POST and the address below.",
      "Put the header below into Headers, as name:secret.",
      "Paste the text below into Body.",
    ],
  },
];

function Step({
  number,
  title,
  done,
  children,
}: {
  number: number;
  title: string;
  done?: boolean;
  children: ReactNode;
}) {
  return (
    <li className="grid gap-3">
      <h3 className="text-base font-semibold">
        {number}. {title}
        {done && (
          <span className="text-muted-foreground font-normal"> Done</span>
        )}
      </h3>
      {children}
    </li>
  );
}

function CopyLine({ name, text }: { name: string; text: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <span className="min-w-0 flex-1 basis-64 text-base">
        {name}: <Code>{text}</Code>
      </span>
      <CopyButton text={text} />
    </div>
  );
}

export default function SetupGuide({
  work: { number, secretEnd, heardAt, autoVerify },
  address,
  connected,
}: {
  work: DonationWork;
  address: string;
  /** Left out where the limits of the services are not the subject. */
  connected?: Connected;
}) {
  const router = useRouter();
  const [typed, setTyped] = useState(number);
  const [secret, setSecret] = useState<string | null>(null);
  const [app, setApp] = useState(apps[0].value);
  const saving = useScheduleAction(typed);
  const making = useScheduleAction();
  const { steps, body } = apps.find(({ value }) => value === app)!;
  const make = () =>
    void making.run(newDonationSecret, (made) =>
      setSecret(made?.secret ?? null),
    );
  return (
    <ol className="grid max-w-prose gap-8">
      <Step number={1} title="The number that gets the money" done={!!number}>
        <form
          className="flex flex-wrap items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            void saving.run(() => saveDonationNumber(typed));
          }}
        >
          <Input
            aria-label="bKash number"
            inputMode="tel"
            autoComplete="off"
            placeholder="01712345678"
            className="w-44"
            value={typed}
            onChange={({ target }) => setTyped(target.value)}
          />
          <Button
            variant="outline"
            disabled={saving.pending || typed === number}
          >
            Save
          </Button>
          <ActionError error={saving.error} className="basis-full" />
        </form>
        <p className="text-muted-foreground text-sm">
          Every signed in student sees it. Leave it empty to close donations and
          course payments.
        </p>
      </Step>

      <Step number={2} title="A secret for the phone" done={!!secretEnd}>
        <p className="text-base">
          The phone sends it with every message, so nobody else can say that
          money arrived.
        </p>
        {secret ? (
          <div className="grid gap-2" role="status">
            <CopyLine name="Your secret" text={secret} />
            <p className="text-base">
              Copy it now. It is not shown again, and only a scrambled copy is
              kept.
            </p>
          </div>
        ) : secretEnd ? (
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-base">
              The one in use ends in <Code>{secretEnd}</Code>
            </p>
            <ConfirmAction
              title="Make a new secret?"
              description="The old one stops at once. Until you put the new one into the phone, you check every payment by hand."
              confirm="Make a new one"
              onConfirm={make}
            >
              <Button variant="outline" disabled={making.pending}>
                Make a new one
              </Button>
            </ConfirmAction>
          </div>
        ) : (
          <Button
            variant="outline"
            className="justify-self-start"
            disabled={making.pending}
            onClick={make}
          >
            Make a secret
          </Button>
        )}
        <ActionError error={making.error} />
      </Step>

      <Step number={3} title="Set up the phone with the bKash SIM">
        <p className="text-base">
          It has to be an Android phone. If it already sends its messages to
          Itqan, keep that and add a second rule for this address.
        </p>
        <FilterPills
          label="App on the phone"
          options={apps.map(({ value, label }) => ({ value, label }))}
          value={app}
          onChange={setApp}
        />
        <ol className="list-[lower-alpha] space-y-1 pl-5 text-base">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
          <li>
            Turn off battery saving for the app, or Android stops it while the
            screen is off.
          </li>
        </ol>
        <CopyLine name="Address" text={address} />
        <CopyLine
          name="Header"
          text={`${SECRET_HEADER}: ${secret ?? "your secret"}`}
        />
        <CopyLine name="Body" text={body} />
      </Step>

      <Step number={4} title="Try it" done={!!heardAt}>
        <p className="text-base">
          Press Test in the app. Some let you write the message: use the sender
          bKash and this text. It is never counted as a donation.
        </p>
        <CopyLine name="Message" text={TEST_MESSAGE} />
        <div className="flex flex-wrap items-center gap-3">
          <p role="status" className="text-base">
            {heardAt
              ? `The phone last called on ${when(heardAt)}.`
              : "The phone has not called yet."}
          </p>
          <Button variant="outline" onClick={() => router.refresh()}>
            Look again
          </Button>
        </div>
        <p className="text-base">
          Then send 10 taka from another bKash account, and donate it here.{" "}
          {autoVerify
            ? "It should arrive within a minute."
            : "Auto verification is off, so it waits for your approval. Within a minute it should say that bKash has the same amount."}
        </p>
      </Step>

      {connected && (
        <Step
          number={5}
          title="Live numbers of Vercel and Neon"
          done={connected.vercel && connected.neon}
        >
          <p className="text-base">
            Clerk, Cloudflare and the size of the database need nothing. The
            other two need a key, saved in Vercel under Environment Variables.
            They start to work with the next deployment.
          </p>
          <ul className="list-disc space-y-2 pl-5 text-base">
            <li>
              <strong>Vercel{connected.vercel && ", connected"}:</strong> in
              Account Settings, Tokens, make a token for only your team, with
              all its projects. One for a single project can’t read the usage.
              Save it as <Code>USAGE_VERCEL_TOKEN</Code>, and the Team ID from
              the team’s settings as <Code>USAGE_VERCEL_TEAM</Code>. The token
              can also change your projects, so never show it to anybody.
            </li>
            <li>
              <strong>Neon{connected.neon && ", connected"}:</strong> in the
              organization’s settings, API keys, make a key for only this
              project. Save it as <Code>USAGE_NEON_KEY</Code>, and the Project
              ID from the project’s settings as <Code>USAGE_NEON_PROJECT</Code>.
            </li>
          </ul>
        </Step>
      )}
    </ol>
  );
}
