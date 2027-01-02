const env = process.env;
const required = [
  "DATABASE_URL",
  "SCHEDULE_ADMIN_EMAIL",
  "R2_ENDPOINT",
  "R2_BUCKET",
  "R2_ACCESS_KEY_ID",
  "R2_SECRET_ACCESS_KEY",
  "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY",
  "CLERK_SECRET_KEY",
];
const missing = required.filter((name) => !env[name]);
if (missing.length)
  throw Error("Missing production settings: " + missing.join(", "));
const instance =
  env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.match(/^pk_(live|test)_/)?.[1];
if (!instance || !env.CLERK_SECRET_KEY.startsWith(`sk_${instance}_`))
  throw Error("Use Clerk keys from the same environment.");
if (!env.SITE_URL?.startsWith("https://") || env.VERCEL_ENV || env.GUEST_DEMO)
  throw Error("Check SITE_URL and remove VERCEL_ENV and GUEST_DEMO.");
if (env.NOTES_KEY && Buffer.from(env.NOTES_KEY, "base64").length !== 32)
  throw Error("Restore the original 32-byte NOTES_KEY before deploying.");
