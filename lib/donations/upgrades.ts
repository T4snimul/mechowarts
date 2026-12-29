/**
 * What the app runs on, and what more would cost. The prices are from the pages
 * of the services on 29 December 2026, when a dollar was 125 taka.
 */
export const PRICES_FROM = "29 December 2026";

export type ServiceId = "vercel" | "neon" | "clerk" | "cloudflare";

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
    period: "All accounts so far",
    full: "At the limit, nobody new can sign in with Google. A roll number and a password still work.",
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
    id: "vercel",
    name: "Vercel",
    does: "The computer that runs the app",
    period: "The last 30 days",
    full: "At a limit, the app can stop for up to 30 days.",
    pricing: "https://vercel.com/pricing",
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

export const upgrades = [
  {
    id: "address",
    service: "clerk",
    name: "Our own web address",
    goal: "our own web address",
    cost: 1400,
    every: "year",
    gets: [
      "Google sign in for 50,000 people instead of 100",
      "An address that is ours, instead of one that ends in vercel.app",
    ],
    note: "Clerk only opens its full free plan to sites with an address of their own.",
  },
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
    id: "vercel",
    service: "vercel",
    name: "Vercel Pro",
    goal: "Vercel Pro",
    cost: 2500,
    every: "month",
    gets: [
      "The app goes on when a free limit is reached",
      "Use worth 20 dollars each month, many times the free processor time",
      "1,000 GB of transfer a month instead of 100",
    ],
    note: "",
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
    note: "It needs our own web address first.",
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
  gets: string[];
  note: string;
}[];

export type UpgradeId = (typeof upgrades)[number]["id"];
export type Upgrade = (typeof upgrades)[number];
export const upgradeIds = upgrades.map(({ id }) => id) as [
  UpgradeId,
  ...UpgradeId[],
];
export const upgradeOf = (id: string) => upgrades.find((u) => u.id === id);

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
