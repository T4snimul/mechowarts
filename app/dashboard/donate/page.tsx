import { Suspense } from "react";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  Flag,
  Palette,
  Sparkles,
  Vote,
  type LucideIcon,
} from "lucide-react";
import PersonAvatar from "@/components/schedule/teacher-avatar";
import { badgeIcons } from "@/components/shared/badge-icons";
import Bench from "@/components/shared/bench";
import Block from "@/components/shared/block";
import PageHeader from "@/components/shared/page-header";
import Tag from "@/components/shared/tag";
import { Skeleton } from "@/components/ui/skeleton";
import {
  loadDonations,
  loadDonationWork,
  type Donations,
} from "@/lib/donations/data";
import {
  nextUpgrade,
  PRICES_FROM,
  services,
  costName,
  renewal,
  upgrades,
  type Upgrade,
} from "@/lib/donations/upgrades";
import { clerkDevelopment, loadUsage } from "@/lib/donations/usage";
import { taka } from "@/lib/notes/words";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import { formatShortDate, todayInDhaka } from "@/lib/schedule/dates";
import { counted, listed } from "@/lib/schedule/names";
import { siteUrl } from "@/lib/site";
import { requireStudent } from "@/lib/student-session";
import { cn } from "@/lib/utils";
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
    <div className="stack page-width">
      <PageHeader
        title={headline(data, next)}
        detail="Donations pay for our domain and service upgrades. Everyone who gives can vote on what to fund next."
      />
      <Bench>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p className="text-base tabular-nums">
            <strong className="text-title text-ink">{taka(data.given)}</strong>{" "}
            donated so far
            {people > 0 && ` by ${counted(people, "person", "people")}`}
            {data.given > data.left &&
              `, and ${taka(data.given - data.left)} spent`}
          </p>
          {data.number ? (
            <Donate number={data.number} />
          ) : (
            <p className="text-muted-foreground text-base">
              Donations are not open yet.
            </p>
          )}
        </div>
        {paid.includes("address") && !paid.includes(renewal.id) && (
          <p className="mt-3 text-base">
            Renewing mechowarts.top will cost {taka(renewal.cost)} on{" "}
            {renewal.due}.
          </p>
        )}
        <Steps data={data} paid={paid} />
      </Bench>

      <div className="rail">
        <div className="stack">
          <Block title="Free plans and usage" guide="services">
            <ul className="border-line divide-line divide-y border-t">
              {services.map(({ id, name, does, full, period }) => (
                <li
                  key={id}
                  className="grid gap-x-8 gap-y-3 py-4 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)]"
                >
                  <div className="grid content-start gap-1">
                    <h3 className="text-ink text-base font-semibold">{name}</h3>
                    <p className="text-muted-foreground text-base">{does}</p>
                    <p className="text-muted-foreground text-sm">
                      {id === "clerk" && clerkDevelopment()
                        ? "We’re using Clerk’s development instance. "
                        : ""}
                      {full}
                    </p>
                  </div>
                  {id === "render" ? (
                    <p className="text-base">
                      {period}. If we use up the free allowance, the site can
                      pause until the next billing cycle.
                    </p>
                  ) : id === "clerk" && !clerkDevelopment() ? (
                    <p className="text-base">
                      Clerk counts people who return at least 24 hours after
                      signing up.
                    </p>
                  ) : (
                    <Suspense fallback={<Skeleton className="h-16 w-full" />}>
                      <Meters usage={loadUsage(id)} period={period} />
                    </Suspense>
                  )}
                </li>
              ))}
            </ul>
            <p className="border-line text-muted-foreground border-t pt-4 text-sm">
              Prices are rounded, from {PRICES_FROM}, on the pages of{" "}
              {services.map(({ id, name, pricing }, i) => (
                <span key={id}>
                  {i > 0 && (i === services.length - 1 ? " and " : ", ")}
                  <a
                    href={pricing}
                    target="_blank"
                    rel="noreferrer"
                    className="text-action underline"
                  >
                    {name}
                  </a>
                </span>
              ))}
              .
            </p>
          </Block>
          {!!data.own.length && (
            <Own rows={data.own} autoVerify={data.autoVerify} />
          )}
          {!!data.costs.length && (
            <Block title="Where the money went">
              <ul className="divide-line divide-y">
                {data.costs.map(({ id, upgrade, amount, createdAt }) => (
                  <li
                    key={id}
                    className="flex justify-between gap-4 py-3 text-base"
                  >
                    <span>
                      {costName(upgrade)}
                      <span className="text-muted-foreground block text-sm">
                        {formatShortDate(todayInDhaka(createdAt))}
                      </span>
                    </span>
                    <span className="shrink-0 tabular-nums">
                      {taka(amount)}
                    </span>
                  </li>
                ))}
              </ul>
            </Block>
          )}
        </div>
        <div className="stack">
          <Block title="What should come first?">
            <p className="text-muted-foreground text-sm">
              {data.perks
                ? "You have one vote, and can change it at any time."
                : "Any donation gives you one vote."}{" "}
              All of it together would cost about {taka(all("month"))} a month
              and {taka(all("year"))} a year.
            </p>
            <ul className="divide-line divide-y">
              {upgrades
                .toSorted(
                  (a, b) => (data.votes[b.id] ?? 0) - (data.votes[a.id] ?? 0),
                )
                .map((upgrade) => (
                  <UpgradeItem
                    key={upgrade.id}
                    upgrade={upgrade}
                    data={data}
                    paid={paid.includes(upgrade.id)}
                  />
                ))}
            </ul>
          </Block>
          <Block title={data.perks ? "Yours, with our thanks" : "What you get"}>
            <ul className="grid gap-4">
              {perks.map(({ icon: Icon, name, text, own }) => (
                <li key={name} className="flex gap-3">
                  <Icon
                    aria-hidden
                    className="text-muted-foreground mt-0.5 size-5 shrink-0"
                  />
                  <div className="grid content-start">
                    <h3 className="text-base font-semibold">{name}</h3>
                    <p className="text-muted-foreground text-sm">{text}</p>
                    {data.perks && own && (
                      <Link
                        href={own.href}
                        className="text-action text-sm underline max-lg:py-3"
                      >
                        {own.label}
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Block>
          {people > 0 && (
            <Block title="Thank you" aside={people}>
              <ul className="grid gap-3">
                {data.donors.slice(0, FACES).map((name, i) => (
                  <li key={i} className="flex items-center gap-3 text-base">
                    <PersonAvatar name={name} />
                    <span className="min-w-0 wrap-anywhere">{name}</span>
                  </li>
                ))}
              </ul>
              {people > Math.min(FACES, data.donors.length) && (
                <p className="text-muted-foreground mt-3 text-base wrap-anywhere">
                  {data.donors.length > 0 && "And "}
                  {listed([
                    ...data.donors.slice(FACES),
                    ...(data.unnamed
                      ? [
                          counted(data.unnamed, "person", "people") +
                            " who gave without a name",
                        ]
                      : []),
                  ])}
                  .
                </p>
              )}
            </Block>
          )}
        </div>
      </div>

      {work && (
        <AdminWork
          work={work}
          address={new URL("/api/bkash", siteUrl).href}
          connected={{
            neon:
              !!process.env.USAGE_NEON_KEY && !!process.env.USAGE_NEON_PROJECT,
          }}
          costs={data.costs}
        />
      )}
    </div>
  );
}

/** So many donors have a line of their own. */
const FACES = 6;

/** The next upgrades on one line, filled as far as the money goes. */
function Steps({ data, paid }: { data: Donations; paid: string[] }) {
  const steps = upgrades
    .filter(({ id }) => !paid.includes(id))
    .toSorted((a, b) => (data.votes[b.id] ?? 0) - (data.votes[a.id] ?? 0))
    .slice(0, 3);
  // What is there when it is the turn of each one.
  const before = steps.map((_, i) =>
    steps.slice(0, i).reduce((sum, { cost }) => sum + cost, 0),
  );
  if (!steps.length) return null;
  return (
    <ol className="mt-7 grid gap-y-5 @2xl:grid-cols-3">
      {steps.map(({ id, name, cost, every }, i) => {
        const there = Math.min(cost, Math.max(0, data.left - before[i]));
        const full = there >= cost;
        return (
          <li key={id} className="grid content-start gap-3">
            <span aria-hidden className="relative flex items-center">
              <span className="bg-steel h-3 flex-1 overflow-hidden">
                <span
                  className="bg-earned block h-full"
                  style={{ width: (there * 100) / cost + "%" }}
                />
              </span>
              <span
                className={cn(
                  "-ml-px grid size-8 shrink-0 place-items-center rounded-full border-[1.5px]",
                  full
                    ? "border-earned bg-earned text-on-action"
                    : i
                      ? "border-dash"
                      : "border-earned text-ink",
                )}
              >
                {full ? (
                  <Check className="size-4" />
                ) : (
                  !i && <Flag className="size-4" />
                )}
              </span>
            </span>
            <span className="@2xl:pl-4 @2xl:text-right">
              <span className="text-ink block text-base font-semibold">
                {name}
              </span>
              <span className="text-muted-foreground block text-sm tabular-nums">
                {i || !there
                  ? `${id === renewal.id ? "" : "About "}${taka(cost)} a ${every}`
                  : `${there.toLocaleString("en")} of ${taka(cost)}`}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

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
    text: "Say which upgrade comes first.",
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
  return `${taka(next.cost - Math.max(0, left))} to ${next.goal}`;
}

/** An upgrade with its votes. What it gives opens below it. */
function UpgradeItem({
  upgrade: { id, name, cost, every, gets, note },
  data,
  paid,
}: {
  upgrade: Upgrade;
  data: Donations;
  paid: boolean;
}) {
  const votes = data.votes[id] ?? 0;
  return (
    <li className="py-3">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <div className="min-w-0 flex-1 basis-36">
          <h3 className="text-ink text-base font-semibold">{name}</h3>
          <p className="text-muted-foreground text-sm tabular-nums">
            {paid
              ? "Paid for by donations"
              : votes
                ? counted(votes, "vote")
                : "No votes yet"}
          </p>
        </div>
        {!paid && data.perks && (
          <VoteButton upgrade={id} name={name} mine={data.vote === id} />
        )}
      </div>
      <details className="group/more">
        <summary className="text-muted-foreground hover:text-ink flex w-fit cursor-pointer list-none items-center gap-1 py-1 text-sm max-lg:min-h-11 [&::-webkit-details-marker]:hidden">
          {id === renewal.id ? "" : "About "}
          {taka(cost)} a {every}
          <ChevronDown
            aria-hidden
            className="size-4 transition-transform group-open/more:rotate-180"
          />
        </summary>
        <ul className="grid gap-1.5 pt-1">
          {gets.map((get) => (
            <li key={get} className="flex gap-2 text-sm">
              <Check aria-hidden className="mt-0.5 size-4 shrink-0" />
              {get}
            </li>
          ))}
        </ul>
        {note && <p className="text-muted-foreground mt-2 text-sm">{note}</p>}
      </details>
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
    waiting: ["plain", autoVerify ? "Being checked" : "Waiting for approval"],
    verified: ["on", "Arrived"],
    refused: ["danger", "Not found"],
  } as const;
  return (
    <Block title="Your donations">
      <ul className="divide-line divide-y">
        {rows.map(({ id, amount, trxId, state, at }) => (
          <li
            key={id}
            className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3"
          >
            <div className="min-w-0 flex-1 basis-44">
              <p className="text-base font-semibold tabular-nums">
                {taka(amount)}
              </p>
              <p className="text-muted-foreground text-sm">
                {trxId}, {formatShortDate(todayInDhaka(at))}
                {state === "refused" &&
                  ". Check the transaction ID and send it again."}
              </p>
            </div>
            <Tag tone={states[state][0]}>{states[state][1]}</Tag>
            {state === "waiting" && <Withdraw id={id} />}
          </li>
        ))}
      </ul>
    </Block>
  );
}
