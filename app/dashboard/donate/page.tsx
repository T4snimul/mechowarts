import { Suspense } from "react";
import Link from "next/link";
import { Check, Palette, Sparkles, Vote, type LucideIcon } from "lucide-react";
import { badgeIcons } from "@/components/shared/badge-icons";
import FoldSection, { FoldAll } from "@/components/shared/fold";
import { ListSection } from "@/components/shared/list-row";
import PageHeader from "@/components/shared/page-header";
import ProgressTrack from "@/components/shared/progress-track";
import { Skeleton } from "@/components/ui/skeleton";
import { progressWords } from "@/lib/donations/ask";
import {
  loadDonations,
  loadDonationWork,
  type Donations,
} from "@/lib/donations/data";
import {
  nextUpgrade,
  PRICES_FROM,
  services,
  upgradeOf,
  upgrades,
  type Upgrade,
} from "@/lib/donations/upgrades";
import { loadUsage } from "@/lib/donations/usage";
import { taka } from "@/lib/notes/words";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import { formatShortDate, todayInDhaka } from "@/lib/schedule/dates";
import { counted, listed } from "@/lib/schedule/names";
import { siteUrl } from "@/lib/site";
import { requireStudent } from "@/lib/student-session";
import AdminWork from "./admin-work";
import { Donate, Vote as VoteButton, Withdraw } from "./donate-tools";
import Meters from "./meters";

export const metadata = { title: "Donate" };

export default async function DonatePage() {
  await requireStudent();
  const access = await getDashboardAccess();
  if (!access) return null;
  const [data, work] = await Promise.all([
    loadDonations(access),
    access.isAdmin ? loadDonationWork() : null,
  ]);
  const paid = data.costs.map(({ upgrade }) => upgrade);
  const next = nextUpgrade(data.votes, paid);
  const people = data.donors.length + data.unnamed;
  return (
    <div className="mx-auto flex max-w-[70rem] flex-col gap-10">
      <div className="flex flex-col gap-4">
        <PageHeader
          title={headline(data, next)}
          detail="Mechowarts runs on four free plans, and each has a limit. Donations pay for the next step, and everyone who gave votes on which one comes first."
          actions={data.number && <Donate number={data.number} />}
        />
        {next && data.left > 0 && (
          <div className="max-w-prose">
            <ProgressTrack
              plain
              done={Math.min(data.left, next.cost)}
              total={next.cost}
            />
          </div>
        )}
        <p className="text-base tabular-nums">
          <strong>{taka(data.given)}</strong> donated so far
          {people > 0 && ` by ${counted(people, "person", "people")}`}
          {data.given > data.left &&
            `, and ${taka(data.given - data.left)} spent on upgrades`}
          .
        </p>
        {!data.number && (
          <p className="text-muted-foreground text-base">
            Donations are not open yet.
          </p>
        )}
      </div>

      {!!data.own.length && (
        <Own rows={data.own} autoVerify={data.autoVerify} />
      )}

      <FoldSection
        name="donate-perks"
        title={data.perks ? "Yours, with our thanks" : "What you get"}
      >
        <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(({ icon: Icon, name, text, own }) => (
            <li key={name} className="flex gap-3">
              <Icon
                aria-hidden
                className="text-muted-foreground mt-0.5 size-5 shrink-0"
              />
              <div className="grid content-start gap-1">
                <h3 className="text-base font-semibold">{name}</h3>
                <p className="text-muted-foreground text-base">{text}</p>
                {data.perks && own && (
                  <Link
                    href={own.href}
                    className="text-action text-base underline max-lg:py-2.5"
                  >
                    {own.label}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </FoldSection>

      <section aria-labelledby="services" className="grid gap-3">
        <div className="grid gap-1" data-guide="services">
          <div className="flex items-center justify-between gap-4">
            <h2 id="services" className="text-section">
              What the app runs on
            </h2>
            <FoldAll names={services.map(serviceFold)} />
          </div>
          <p className="text-muted-foreground max-w-prose text-base">
            All of it together would cost about {taka(all("month"))} a month and{" "}
            {taka(all("year"))} a year.{" "}
            {data.perks
              ? "You have one vote, and can change it at any time."
              : "Any donation gives you one vote for what comes first."}
          </p>
        </div>
        <ul className="border-line divide-line divide-y border-y">
          {services.map((service) => (
            <li key={service.id} className="py-2">
              <FoldSection
                name={serviceFold(service)}
                title={service.name}
                look="part"
                className="grid gap-x-12 gap-y-6 pt-0 pb-4 lg:grid-cols-2"
              >
                <div className="flex flex-col gap-4">
                  <p className="text-muted-foreground text-base">
                    {service.does}
                  </p>
                  <Suspense fallback={<Skeleton className="h-16 w-full" />}>
                    <Meters
                      usage={loadUsage(service.id)}
                      period={service.period}
                    />
                  </Suspense>
                  <p className="text-base">{service.full}</p>
                </div>
                <ul className="grid content-start gap-6">
                  {upgrades
                    .filter((upgrade) => upgrade.service === service.id)
                    .map((upgrade) => (
                      <UpgradeItem
                        key={upgrade.id}
                        upgrade={upgrade}
                        data={data}
                        first={upgrade === next && !!data.votes[upgrade.id]}
                        paid={paid.includes(upgrade.id)}
                      />
                    ))}
                </ul>
              </FoldSection>
            </li>
          ))}
        </ul>
        <p className="text-muted-foreground max-w-prose text-sm">
          Prices are rounded, from {PRICES_FROM}, on the pages of{" "}
          {services.map(({ id, name, pricing }, i) => (
            <span key={id}>
              {i > 0 && (i === services.length - 1 ? " and " : ", ")}
              <a
                href={pricing}
                target="_blank"
                rel="noreferrer"
                className="text-primary underline"
              >
                {name}
              </a>
            </span>
          ))}
          .
        </p>
      </section>

      {!!data.costs.length && (
        <ListSection title="Where the money went" fold="donate-costs">
          {data.costs.map(({ id, upgrade, amount, createdAt }) => (
            <li
              key={id}
              className="flex justify-between gap-4 py-4 text-base lg:px-2"
            >
              <span>
                {upgradeOf(upgrade)?.name ?? "Another service"}
                <span className="text-muted-foreground block text-sm">
                  {formatShortDate(todayInDhaka(createdAt))}
                </span>
              </span>
              <span className="tabular-nums">{taka(amount)}</span>
            </li>
          ))}
        </ListSection>
      )}

      {people > 0 && (
        <FoldSection
          name="donate-donors"
          title="Thank you"
          note={counted(people, "person", "people")}
        >
          <p className="max-w-prose text-base wrap-anywhere">
            {listed([
              ...data.donors,
              ...(data.unnamed
                ? [
                    counted(data.unnamed, "person", "people") +
                      " who gave without a name",
                  ]
                : []),
            ])}
            .
          </p>
        </FoldSection>
      )}

      {work && (
        <AdminWork
          work={work}
          address={new URL("/api/bkash", siteUrl).href}
          connected={{
            vercel:
              !!process.env.USAGE_VERCEL_TOKEN &&
              !!process.env.USAGE_VERCEL_TEAM,
            neon:
              !!process.env.USAGE_NEON_KEY && !!process.env.USAGE_NEON_PROJECT,
          }}
          costs={data.costs}
        />
      )}
    </div>
  );
}

const serviceFold = ({ id }: (typeof services)[number]) => "donate-" + id;

/** What a donor gets. The links are for whoever has it. */
const perks: {
  icon: LucideIcon;
  name: string;
  text: string;
  own?: { label: string; href: string };
}[] = [
  {
    icon: Vote,
    name: "A vote",
    text: "Say which upgrade below comes first.",
  },
  {
    icon: badgeIcons.supporter,
    name: "The Supporter badge",
    text: "On your profile, and with your name on Students.",
    own: { label: "See your badges", href: "/dashboard/profile#badges" },
  },
  {
    icon: Palette,
    name: "Your own colours",
    text: "Five more sets of colours for the whole app.",
    own: { label: "Choose colours", href: "/dashboard/profile#colours" },
  },
  {
    icon: Sparkles,
    name: "More is coming soon",
    text: "We are working on more ways to say thank you.",
  },
];

/** What matters most now: how far it is to the next upgrade. */
function headline({ given, left }: Donations, next: Upgrade | undefined) {
  if (!next) return "Everything is paid for";
  if (!given) return "Help keep Mechowarts running";
  if (left >= next.cost) return `There is enough for ${next.goal}`;
  return progressWords({ ...next, left: Math.max(0, left) });
}

function UpgradeItem({
  upgrade: { id, name, cost, every, gets, note },
  data,
  first,
  paid,
}: {
  upgrade: Upgrade;
  data: Donations;
  first: boolean;
  paid: boolean;
}) {
  const votes = data.votes[id] ?? 0;
  return (
    <li className="flex flex-col gap-3">
      <div>
        <h4 className="text-base font-semibold">{name}</h4>
        <p className="text-base tabular-nums">
          About {taka(cost)} a {every}
        </p>
      </div>
      <ul className="grid gap-1.5">
        {gets.map((get) => (
          <li key={get} className="flex gap-2 text-base">
            <Check aria-hidden className="mt-1 size-4 shrink-0" />
            {get}
          </li>
        ))}
      </ul>
      {note && <p className="text-muted-foreground text-sm">{note}</p>}
      <div className="flex flex-wrap items-center gap-3">
        {paid ? (
          <p className="text-base font-semibold">Paid for by donations</p>
        ) : (
          <>
            {data.perks && (
              <VoteButton upgrade={id} name={name} mine={data.vote === id} />
            )}
            <p className="text-muted-foreground text-base tabular-nums">
              {votes ? counted(votes, "vote") : "No votes yet"}
              {first && ", comes first"}
            </p>
          </>
        )}
      </div>
    </li>
  );
}

/** What every upgrade together costs. */
const all = (every: Upgrade["every"]) =>
  upgrades
    .filter((upgrade) => upgrade.every === every)
    .reduce((sum, { cost }) => sum + cost, 0);

function Own({
  rows,
  autoVerify,
}: {
  rows: Donations["own"];
  autoVerify: boolean;
}) {
  const states = {
    waiting: autoVerify ? "Being checked" : "Waiting for approval",
    verified: "Arrived",
    refused: "Not found",
  };
  return (
    <ListSection
      title="Your donations"
      fold="donate-own"
      note={counted(rows.length, "donation")}
    >
      {rows.map(({ id, amount, trxId, state, at }) => (
        <li
          key={id}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 lg:px-2"
        >
          <div className="min-w-0 flex-1 basis-56">
            <p className="text-base font-semibold tabular-nums">
              {taka(amount)}
            </p>
            <p className="text-muted-foreground text-sm">
              {trxId}, {formatShortDate(todayInDhaka(at))}
              {state === "refused" &&
                ". Check the transaction ID and send it again."}
            </p>
          </div>
          <p className="text-base">{states[state]}</p>
          {state === "waiting" && <Withdraw id={id} />}
        </li>
      ))}
    </ListSection>
  );
}
