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

/** What each service says about us. It is asked at most twice an hour. */
export const loadUsage = (id: ServiceId): Promise<Usage> =>
  ask[id]().catch((error) => {
    console.error(
      `Reading the usage of ${id} failed:`,
      error instanceof Error ? error.message : "unknown error",
    );
    return null;
  });

// An error is not kept, so the next visit asks again.
//
// Next gives an old answer once more and asks for a new one after the page is
// sent. Vercel stops the server then, so that never ends and the old answer
// stays. With the half hour in the key an old answer is never found, and with
// the deployment in it a new key counts at once.
const remember = (id: ServiceId, load: () => Promise<Meter[] | null>) => () =>
  unstable_cache(
    async (): Promise<Usage> => {
      const meters = await load();
      return meters && { at: Date.now(), meters };
    },
    [
      "service-usage",
      id,
      process.env.VERCEL_DEPLOYMENT_ID ?? "",
      String(Math.floor(Date.now() / 1000 / HALF_AN_HOUR)),
    ],
    { revalidate: HALF_AN_HOUR },
  )();

const ask: Record<ServiceId, () => Promise<Usage>> = {
  vercel: remember("vercel", vercel),
  neon: remember("neon", neon),
  clerk: remember("clerk", clerk),
  cloudflare: remember("cloudflare", cloudflare),
};

async function json<T>(url: string, token: string, body?: object): Promise<T> {
  const response = await fetch(url, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/json",
      ...(body && { "Content-Type": "application/json" }),
    },
    body: body && JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`It answered ${response.status}.`);
  return response.json();
}

/** The question the `vercel usage` command asks. Every project shares a limit. */
async function vercel(): Promise<Meter[] | null> {
  const { USAGE_VERCEL_TOKEN: token, USAGE_VERCEL_TEAM: team } = process.env;
  if (!token || !team) return null;
  const to = new Date();
  const count = async (metric: string, unit?: string) => {
    const { metric: about, results } = await json<{
      metric: { unit?: { name?: string } };
      results: {
        totalValue: number;
        views?: {
          byGroup?: {
            results: {
              dimensionValues: { resourceId?: string };
              totalValue: number;
            }[];
          };
        };
      };
    }>(
      "https://api.vercel.com/v1/usage-metrics/query?teamId=" +
        encodeURIComponent(team),
      token,
      {
        metric,
        from: new Date(to.getTime() - 30 * 24 * HOUR * 1000).toISOString(),
        to: to.toISOString(),
        format: "scalar",
        views: {
          total: { groupBy: [] },
          byGroup: { groupBy: ["resourceId"] },
        },
      },
    );
    if (unit && about.unit?.name !== unit)
      throw new Error(`${metric} is counted in ${about.unit?.name} now.`);
    return {
      used: results.totalValue,
      own: results.views?.byGroup?.results.find(
        ({ dimensionValues }) =>
          dimensionValues.resourceId === process.env.VERCEL_PROJECT_ID,
      )?.totalValue,
    };
  };
  const [cpu, calls] = await Promise.all([
    count("fluid_cpu_duration", "millisecond"),
    count("function_invocations"),
  ]);
  const hours = (ms: number) => ms / 1000 / HOUR;
  return [
    {
      name: "Processor time",
      used: hours(cpu.used),
      own: cpu.own === undefined ? undefined : hours(cpu.own),
      limit: 4,
      unit: "hours",
    },
    { name: "Requests to the server", ...calls, limit: 1_000_000, unit: "" },
  ];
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
  if (guestMode()) return null;
  // Not clerkClient(): it reads the headers of the request, and Next refuses
  // that inside an answer that is kept.
  const client = createClerkClient({
    secretKey: process.env.CLERK_SECRET_KEY,
  });
  // Keys for testing are all a site without its own address can get.
  const testing =
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.startsWith("pk_test_");
  return [
    {
      name: "Google accounts",
      used: await client.users.getCount(),
      limit: testing ? 100 : 50_000,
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
