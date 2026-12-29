import sharp from "sharp";
import { beforeEach, expect, it, vi } from "vitest";
import { GET } from "./[id]/route";
import { POST } from "./route";

const ID = "0a5f2c3e-1111-4222-8333-444455556666";
const state = vi.hoisted(() => ({
  access: null as object | null,
  figure: undefined as { type: string; hash: string } | undefined,
  values: vi.fn(),
}));
const storage = vi.hoisted(() => ({
  files: new Map<string, Buffer>(),
  storageReady: () => true,
  saveFile: vi.fn(async (key: string, data: Buffer) => {
    storage.files.set(key, data);
  }),
  openFile: async (key: string) => storage.files.get(key) ?? null,
}));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/storage", () => storage);
vi.mock("@/lib/schedule/access", () => ({
  getScheduleAccess: async () => state.access,
}));
vi.mock("@/db", () => ({
  getScheduleDb: () => ({
    select: (fields: object) => ({
      from: () => ({
        where: async () =>
          "today" in fields
            ? [{ today: 0 }]
            : state.figure
              ? [state.figure]
              : [],
      }),
    }),
    insert: () => ({
      values: (values: { type: string; hash: string }) => {
        state.values(values);
        state.figure = values;
        return {
          onConflictDoUpdate: () => ({ returning: async () => [{ id: ID }] }),
        };
      },
    }),
  }),
}));

const get = (id = ID) =>
  GET(new Request("http://site"), { params: Promise.resolve({ id }) });
beforeEach(() => {
  vi.clearAllMocks();
  state.access = { studentId: "student:2408001" };
  state.figure = undefined;
  storage.files.clear();
});

it("keeps a picture in the storage under its hash, and opens it again", async () => {
  const photo = await sharp({
    create: { width: 40, height: 30, channels: 3, background: "#7a9" },
  })
    .png()
    .toBuffer();
  const sent = await POST(
    new Request("http://site", {
      method: "POST",
      headers: { "content-type": "application/octet-stream" },
      body: new Uint8Array(photo),
    }),
  );
  expect(await sent.json()).toEqual({ id: ID, width: 40, height: 30 });
  const row = state.values.mock.lastCall![0];
  expect(row).toEqual({ hash: row.hash, type: "webp", addedBy: "2408001" });
  expect([...storage.files.keys()]).toEqual(["questions/" + row.hash]);

  const response = await get();
  expect(response.headers.get("content-type")).toBe("image/webp");
  expect(response.headers.get("cache-control")).toMatch(/^private.*immutable$/);
  expect(Buffer.from(await response.arrayBuffer())).toEqual(
    storage.files.get("questions/" + row.hash),
  );
});

it("sends a drawing as it is kept, gzipped, and only to students", async () => {
  state.figure = { type: "svg", hash: "abc" };
  // Its row is there, but its file is not.
  expect((await get()).status).toBe(404);
  storage.files.set("questions/abc", Buffer.from("gzipped"));
  const response = await get();
  expect(response.headers.get("content-type")).toBe("image/svg+xml");
  expect(response.headers.get("content-encoding")).toBe("gzip");
  expect(response.headers.get("content-security-policy")).toMatch(/sandbox/);
  expect(await response.text()).toBe("gzipped");
  expect((await get("1")).status).toBe(404);
  state.access = null;
  expect((await get()).status).toBe(401);
});
