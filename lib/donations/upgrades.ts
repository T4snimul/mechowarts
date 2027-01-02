/**
 * What the app runs on, and what more would cost. The prices are from the pages
 * of the services on 29 December 2026, when a dollar was 125 taka.
 */
export const PRICES_FROM = "29 December 2026";

export type ServiceId = "render" | "neon" | "clerk" | "cloudflare";

export const services: {
  id: ServiceId;
  name: string;
  does: string;
  /** What the meters count. */
  period: string;
  /** What happens at the limit. */
  full: string;
  pricing: string;
}[] = [
  {
    id: "clerk",
    name: "Clerk",
    does: "Sign in with Google",
    period: "Development accounts",
    full: "The free production plan covers 50,000 monthly retained users. Each person counts once per month.",
    pricing: "https://clerk.com/pricing",
  },
  {
    id: "neon",
    name: "Neon",
    does: "The database, with everything you save",
    period: "Since the month began",
    full: "At a limit, the whole app stops until the next month begins.",
    pricing: "https://neon.com/pricing",
  },
  {
    id: "render",
    name: "Render Free",
    does: "Hosts Mechowarts in Singapore",
    period: "750 running hours and 5 GB of outbound bandwidth per month",
    full: "After 15 minutes without traffic the site sleeps. The next visit wakes it up.",
    pricing: "https://render.com/pricing",
  },
  {
    id: "cloudflare",
    name: "Cloudflare R2",
    does: "Photos, pages of paid notes and drawings in questions",
    period: "Right now",
    full: "Above the limit, each GB costs about 2 taka a month.",
    pricing: "https://developers.cloudflare.com/r2/pricing/",
  },
];

const renewalDate = "2 January 2028";
export const renewal = {
  due: renewalDate,
  id: "renewal",
  service: "clerk",
  name: "Renew mechowarts.top",
  goal: "renew mechowarts.top",
  cost: 700,
  every: "year",
  gets: ["Keep our address for another year."],
  note: `Renewal is due on ${renewalDate}.`,
} as const;

export const upgrades = [
  renewal,
  {
    id: "neon",
    service: "neon",
    name: "Neon Launch",
    goal: "Neon Launch",
    cost: 400,
    every: "month",
    gets: [
      "The database goes on after its 100 free hours",
      "500 GB of transfer a month instead of 5",
      "Seven days to bring back what was deleted by mistake, instead of six hours",
    ],
    note: "The price follows the use. With many more students it can reach about 2,500 taka a month.",
  },
  {
    id: "render",
    service: "render",
    name: "Render Starter",
    goal: "Render Starter",
    cost: 875,
    every: "month",
    gets: [
      "Keep the site awake between visits",
      "Remove the free instance hour limit",
    ],
    note: "Bandwidth is billed separately above the workspace allowance.",
  },
  {
    id: "photos",
    service: "cloudflare",
    name: "Room for 100 GB of photos",
    goal: "more room for photos",
    cost: 210,
    every: "month",
    gets: ["Ten times the room for the albums of every series"],
    note: "Not needed until the first 10 GB are full.",
  },
  {
    id: "clerk",
    service: "clerk",
    name: "Clerk Pro",
    goal: "Clerk Pro",
    cost: 3100,
    every: "month",
    gets: [
      "Stay signed in with Google for longer than seven days",
      "Sign in with a passkey or with a second step",
    ],
    note: "Requires a production Clerk instance.",
  },
] as const satisfies {
  id: string;
  service: ServiceId;
  name: string;
  /** The name inside a sentence. */
  goal: string;
  /** About this many taka. */
  cost: number;
  every: "month" | "year";
  gets: readonly string[];
  note: string;
}[];

export type UpgradeId = (typeof upgrades)[number]["id"];
export type Upgrade = (typeof upgrades)[number];
export const upgradeIds = upgrades.map(({ id }) => id) as [
  UpgradeId,
  ...UpgradeId[],
];
export const upgradeOf = (id: string) => upgrades.find((u) => u.id === id);

export const costName = (id: string) =>
  id === "address"
    ? "mechowarts.top registration"
    : id === "vercel"
      ? "Vercel Pro"
      : (upgradeOf(id)?.name ?? "Another service");

/**
 * The upgrade the money goes to next: the one with the most votes that is not
 * paid for yet. Without votes, the order of the list decides.
 */
export function nextUpgrade(
  votes: Partial<Record<string, number>>,
  paid: string[],
): Upgrade | undefined {
  return upgrades
    .filter(({ id }) => !paid.includes(id))
    .toSorted((a, b) => (votes[b.id] ?? 0) - (votes[a.id] ?? 0))
    .at(0);
}
