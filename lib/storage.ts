import "server-only";
import { setTimeout as wait } from "node:timers/promises";
import { AwsClient } from "aws4fetch";

/**
 * Photos and PDFs are files in a private bucket at Cloudflare R2, and the database only
 * keeps the facts about them. Nobody can look into the bucket: the app reads a
 * file for somebody, or gives them a link that stops working.
 */
const { R2_ENDPOINT, R2_BUCKET, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY } =
  process.env;

const bucket =
  R2_ENDPOINT && R2_BUCKET && R2_ACCESS_KEY_ID && R2_SECRET_ACCESS_KEY
    ? {
        address: `${R2_ENDPOINT.replace(/\/+$/, "")}/${R2_BUCKET}/`,
        client: new AwsClient({
          accessKeyId: R2_ACCESS_KEY_ID,
          secretAccessKey: R2_SECRET_ACCESS_KEY,
          service: "s3",
          region: "auto",
        }),
      }
    : null;

/** Without a bucket, nothing can be added, and albums are empty. */
export const storageReady = () => !!bucket;
export const NO_STORAGE = "Photos can’t be saved yet. Tell the administrator.";

function ready() {
  if (!bucket) throw new Error("The R2 variables are missing.");
  return bucket;
}

/** Asks the storage, three times when the problem is on its side. */
async function ask(method: string, key: string, init: RequestInit = {}) {
  const { address, client } = ready();
  const signal = AbortSignal.timeout(15_000);
  for (let tries = 1; ; tries++) {
    const { url, headers } = await client.sign(address + key, {
      method,
      headers: init.headers,
    });
    // Not as one Request: Next sends that without its length, which R2 refuses.
    const response = await fetch(url, {
      method,
      headers,
      body: init.body,
      signal,
      cache: "no-store",
    });
    if (response.ok || response.status === 404) return response;
    if (response.status < 500 || tries === 3)
      throw new Error(`The storage answered ${response.status} to ${method}.`);
    await wait(tries * 200);
  }
}

/** What RFC 8187 does not allow in a name, and `encodeURIComponent` leaves. */
const headerName = (name: string) =>
  encodeURIComponent(name).replace(
    /['()*]/g,
    (sign) => "%" + sign.charCodeAt(0).toString(16).toUpperCase(),
  );

/** Keeps a file. It never changes under its key, so browsers keep it. */
export async function saveFile(
  key: string,
  data: Buffer,
  type: string,
  /** What it is called when somebody downloads it. */
  name?: string,
) {
  const { ok } = await ask("PUT", key, {
    body: new Uint8Array(data),
    headers: {
      "Content-Type": type,
      "Cache-Control": "private, max-age=31536000, immutable",
      ...(name && {
        "Content-Disposition": `inline; filename*=UTF-8''${headerName(name)}`,
      }),
    },
  });
  if (!ok) throw new Error("The storage has no such bucket.");
}

export async function openFile(key: string) {
  const response = await ask("GET", key);
  return response.ok ? Buffer.from(await response.arrayBuffer()) : null;
}

/** Deletes files. One that is gone already is fine. */
export async function deleteFiles(keys: string[]) {
  await Promise.all(keys.map((key) => ask("DELETE", key)));
}

/** Recording keys already published, so a build sends only changed audio. */
export async function recordingKeys() {
  const keys = new Set<string>();
  for (let next = ""; ;) {
    const page = await (
      await ask(
        "GET",
        "?list-type=2&prefix=lessons%2F" +
          (next && "&continuation-token=" + encodeURIComponent(next)),
      )
    ).text();
    for (const [, key] of page.matchAll(/<Key>([^<]+)<\/Key>/g)) keys.add(key);
    next =
      /<NextContinuationToken>([^<]+)</
        .exec(page)?.[1]
        .replaceAll("&amp;", "&") ?? "";
    if (!next) return keys;
  }
}

/** How many bytes all files have together. */
export async function storageSize() {
  let bytes = 0;
  for (let next = ""; ;) {
    const page = await (
      await ask(
        "GET",
        "?list-type=2" +
          (next && "&continuation-token=" + encodeURIComponent(next)),
      )
    ).text();
    for (const [, size] of page.matchAll(/<Size>(\d+)<\/Size>/g))
      bytes += Number(size);
    next =
      /<NextContinuationToken>([^<]+)</
        .exec(page)?.[1]
        .replaceAll("&amp;", "&") ?? "";
    if (!next) return bytes;
  }
}

const DAY = 24 * 60 * 60;

/**
 * An address that opens one file, for whoever has it. Only give it to somebody
 * who may see the file. It is the same all day, so a device loads the file once,
 * and it stops working when the next day is over.
 */
export async function fileLink(key: string) {
  const { address, client } = ready();
  const today = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const { url } = await client.sign(
    `${address}${key}?X-Amz-Expires=${2 * DAY}`,
    { aws: { signQuery: true, datetime: today + "T000000Z" } },
  );
  return url;
}
