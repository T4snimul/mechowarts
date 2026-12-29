import { afterEach, beforeEach, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const answer = vi.fn<(url: string, init: RequestInit) => Promise<Response>>();
const load = () => import("./storage");

beforeEach(() => {
  vi.resetModules();
  vi.stubGlobal("fetch", answer);
  answer.mockReset().mockImplementation(async () => new Response("file"));
  vi.stubEnv("R2_ENDPOINT", "https://account.example.com/");
  vi.stubEnv("R2_BUCKET", "photos");
  vi.stubEnv("R2_ACCESS_KEY_ID", "the-key");
  vi.stubEnv("R2_SECRET_ACCESS_KEY", "the-secret");
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

it("keeps, opens and deletes files in the bucket, signed", async () => {
  const { deleteFiles, openFile, saveFile, storageReady } = await load();
  expect(storageReady()).toBe(true);
  await saveFile("a/1", Buffer.from("photo"), "image/webp");
  expect(await openFile("a/1")).toEqual(Buffer.from("file"));
  await deleteFiles(["a/1", "a/2"]);
  const asked = answer.mock.calls;
  expect(asked.map(([url, { method }]) => method + " " + url)).toEqual([
    "PUT https://account.example.com/photos/a/1",
    "GET https://account.example.com/photos/a/1",
    "DELETE https://account.example.com/photos/a/1",
    "DELETE https://account.example.com/photos/a/2",
  ]);
  // Plain bytes, so that Next knows their length and sends it.
  expect(asked[0][1].body).toEqual(new Uint8Array(Buffer.from("photo")));
  for (const [, init] of asked) {
    const headers = new Headers(init.headers);
    expect(headers.get("authorization")).toMatch(/^AWS4-HMAC-SHA256 .*the-key/);
    expect([...headers.values()].join()).not.toContain("the-secret");
  }
});

it("gives a file the name it is downloaded with", async () => {
  const { saveFile } = await load();
  await saveFile("a", Buffer.from("x"), "application/pdf", "Lab (1) কাজ.pdf");
  const headers = new Headers(answer.mock.calls[0][1].headers);
  expect(headers.get("content-disposition")).toBe(
    "inline; filename*=UTF-8''Lab%20%281%29%20%E0%A6%95%E0%A6%BE%E0%A6%9C.pdf",
  );
});

it("tells a missing file from a storage that has a problem", async () => {
  const { deleteFiles, openFile, saveFile } = await load();
  answer.mockImplementation(async () => new Response("", { status: 404 }));
  expect(await openFile("a")).toBeNull();
  await deleteFiles(["a"]);
  await expect(saveFile("a", Buffer.from(""), "x")).rejects.toThrow(/bucket/);
  answer.mockImplementation(async () => new Response("", { status: 403 }));
  answer.mockClear();
  await expect(openFile("a")).rejects.toThrow("answered 403 to GET");
  await expect(deleteFiles(["a"])).rejects.toThrow("answered 403 to DELETE");
  expect(answer).toHaveBeenCalledTimes(2);
  // A short problem on its side is not ours to show.
  answer.mockImplementationOnce(async () => new Response("", { status: 503 }));
  answer.mockImplementation(async () => new Response("file"));
  expect(await openFile("a")).toEqual(Buffer.from("file"));
  answer.mockImplementation(async () => new Response("", { status: 503 }));
  await expect(openFile("a")).rejects.toThrow("answered 503 to GET");
});

it("gives a link that is the same all day and ends after the next", async () => {
  vi.useFakeTimers({ toFake: ["Date"], now: new Date("2026-12-29T00:10Z") });
  const { fileLink } = await load();
  const link = await fileLink("memories/a/small");
  vi.setSystemTime(new Date("2026-12-29T23:50Z"));
  expect(await fileLink("memories/a/small")).toBe(link);
  expect(await fileLink("memories/b/small")).not.toBe(link);
  vi.setSystemTime(new Date("2026-12-30T00:10Z"));
  expect(await fileLink("memories/a/small")).not.toBe(link);
  const { origin, pathname, searchParams } = new URL(link);
  expect(origin + pathname).toBe(
    "https://account.example.com/photos/memories/a/small",
  );
  expect(searchParams.get("X-Amz-Date")).toBe("20261229T000000Z");
  expect(searchParams.get("X-Amz-Expires")).toBe("172800");
  expect(searchParams.get("X-Amz-Signature")).toMatch(/^[\da-f]{64}$/);
  expect(link).not.toContain("the-secret");
  expect(answer).not.toHaveBeenCalled();
});

it("is not ready while a variable is missing", async () => {
  vi.stubEnv("R2_BUCKET", "");
  const { fileLink, openFile, storageReady } = await load();
  expect(storageReady()).toBe(false);
  await expect(openFile("a")).rejects.toThrow(/missing/);
  await expect(fileLink("a")).rejects.toThrow(/missing/);
});
