/**
 * The bucket at Cloudflare R2 where photos are kept.
 *
 *   node scripts/storage.mjs         checks that files can be kept and opened
 *   node scripts/storage.mjs copy    copies what is still in the database, and
 *                                    the class photos, and compares each copy
 *
 * Vercel runs the check before it builds the live site. If it fails, the site
 * that is live stays.
 */
import { readFile, readdir } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import { AwsClient } from "aws4fetch";
import { config } from "dotenv";

const { VERCEL_ENV, GUEST_DEMO } = process.env;
// Only the live site needs it. Previews and the guest copy have no photos.
if (VERCEL_ENV && (VERCEL_ENV !== "production" || GUEST_DEMO)) process.exit();

config({ path: ".env.local", quiet: true });
const names = [
  "R2_ENDPOINT",
  "R2_BUCKET",
  "R2_ACCESS_KEY_ID",
  "R2_SECRET_ACCESS_KEY",
];
const missing = names.filter((name) => !process.env[name]);
if (missing.length) stop("These variables are missing: " + missing.join(", "));

const [endpoint, bucket, accessKeyId, secretAccessKey] = names.map(
  (name) => process.env[name],
);
const client = new AwsClient({
  accessKeyId,
  secretAccessKey,
  service: "s3",
  region: "auto",
  retries: 3,
});
const address = (key) => `${endpoint.replace(/\/+$/, "")}/${bucket}/${key}`;

function stop(why) {
  console.error(why);
  process.exit(1);
}

async function ask(method, key, init) {
  const response = await client
    .fetch(address(key), { method, ...init })
    .catch((error) => stop(`R2 can’t be reached: ${error.cause ?? error}`));
  if (!response.ok)
    stop(
      `R2 answered ${response.status} to ${method}: ${await response.text()}`,
    );
  return Buffer.from(await response.arrayBuffer());
}

/** Keeps a file, then opens it again to see that it is the same. */
async function keep(key, data, type) {
  await ask("PUT", key, {
    body: new Uint8Array(data),
    headers: {
      "Content-Type": type,
      "Cache-Control": "private, max-age=31536000, immutable",
    },
  });
  if (!data.equals(await ask("GET", key))) stop(key + " is not the same.");
}

const test = "check/" + randomUUID();
await keep(test, Buffer.from("Mechowarts"), "text/plain");
const open = await fetch(address(test));
await ask("DELETE", test);
if (open.ok) stop("Anyone can open the bucket. Turn off its public access.");
console.log("R2 keeps, opens and deletes files, and is closed to others.");

if (process.argv[2] === "copy") {
  const folder = new URL("../data/class-photos/", import.meta.url);
  const files = (await readdir(folder)).map((file) => {
    const [, code, size] = /^(\d\d)-(small|large)\./.exec(file);
    return {
      key: `memories/class-${code}/${size}`,
      type: file.endsWith(".jpg") ? "image/jpeg" : "image/webp",
      read: () => readFile(new URL(file, folder)),
    };
  });
  const sql = neon(process.env.DATABASE_URL);
  const figures =
    await sql`select hash, type, encode(data, 'base64') as data from question_figures where data is not null`;
  files.push(
    ...figures.map(({ hash, type, data }) => ({
      key: "questions/" + hash,
      type: type === "svg" ? "application/gzip" : "image/webp",
      read: () => Buffer.from(data, "base64"),
    })),
  );
  const left = files.values();
  await Promise.all(
    Array.from({ length: 12 }, async () => {
      for (const { key, type, read } of left)
        await keep(key, await read(), type);
    }),
  );
  console.log(
    `Copied and compared ${files.length} files, ${figures.length} of them from the database.`,
  );
}
