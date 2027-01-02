import "server-only";
import { createClerkClient } from "@clerk/nextjs/server";
import { sql } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { getScheduleDb } from "@/db";
import { guestMode } from "@/lib/guest-rules";
import { storageReady, storageSize } from "@/lib/storage";
import type { ServiceId } from "./upgrades";

export type Meter = {
  name: string;
  used: number;
  limit: number;
  unit: string;
  /** How much of it is this app, when others share the limit. */
  own?: number;
};
/** Nothing when the service is not connected or does not answer. */
export type Usage = { at: number; meters: Meter[] } | null;

const HALF_AN_HOUR = 30 * 60;
const GB = 1e9;
const HOUR = 3600;
export const clerkDevelopment = () =>
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.startsWith("pk_test_");

/** What each service says about us. It is asked at most twice an hour. */
export const loadUsage = (id: ServiceId): Promise<Usage> =>
  ask[id]().catch((error) => {
    console.error(
      `Reading the usage of ${id} failed:`,
      error instanceof Error ? error.message : "unknown error",
    );
    return null;
  });

// Refresh on each deployment and every half hour.
const remember = (id: ServiceId, load: () => Promise<Meter[] | null>) => () =>
  unstable_cache(
    async (): Promise<Usage> => {
      const meters = await load();
      return meters && { at: Date.now(), meters };
    },
    [
      "service-usage",
      id,
      process.env.RENDER_GIT_COMMIT ?? "",
      String(Math.floor(Date.now() / 1000 / HALF_AN_HOUR)),
    ],
    { revalidate: HALF_AN_HOUR },
  )();

const ask: Record<ServiceId, () => Promise<Usage>> = {
  render: async () => null,
  neon: remember("neon", neon),
  clerk: remember("clerk", clerk),
  cloudflare: remember("cloudflare", cloudflare),
};

async function json<T>(url: string, token: string): Promise<T> {
  const response = await fetch(url, {
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/json",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`It answered ${response.status}.`);
  return response.json();
}

async function neon(): Promise<Meter[]> {
  const { USAGE_NEON_KEY: key, USAGE_NEON_PROJECT: project } = process.env;
  const [size, used] = await Promise.all([
    getScheduleDb().execute<{ bytes: string }>(
      sql`select pg_database_size(current_database()) as bytes`,
    ),
    key && project
      ? json<{
          project: {
            compute_time_seconds: number;
            data_transfer_bytes: number;
          };
        }>(
          "https://console.neon.tech/api/v2/projects/" +
            encodeURIComponent(project),
          key,
        )
      : null,
  ]);
  return [
    ...(used
      ? [
          {
            name: "Hours the database worked",
            used: used.project.compute_time_seconds / HOUR,
            limit: 100,
            unit: "hours",
          },
          {
            name: "Transfer",
            used: used.project.data_transfer_bytes / GB,
            limit: 5,
            unit: "GB",
          },
        ]
      : []),
    {
      name: "Storage",
      used: Number(size.rows[0].bytes) / GB,
      limit: 1,
      unit: "GB",
    },
  ];
}

async function clerk(): Promise<Meter[] | null> {
  if (guestMode() || !clerkDevelopment()) return null;
  // Not clerkClient(): it reads the headers of the request, and Next refuses
  // that inside an answer that is kept.
  const client = createClerkClient({
    secretKey: process.env.CLERK_SECRET_KEY,
  });
  return [
    {
      name: "Clerk accounts",
      used: await client.users.getCount(),
      limit: 100,
      unit: "",
    },
  ];
}

async function cloudflare(): Promise<Meter[] | null> {
  if (!storageReady()) return null;
  return [
    {
      name: "Storage",
      used: (await storageSize()) / GB,
      limit: 10,
      unit: "GB",
    },
  ];
}
