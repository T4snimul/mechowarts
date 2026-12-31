import sharp from "sharp";
import { beforeEach, expect, it, vi } from "vitest";
import { MOST_FREE_BYTES, UPLOAD_HEADER } from "@/lib/wall/rules";
import { POST } from "./route";

const state = vi.hoisted(() => ({
  access: null as { studentId: string } | null,
  storage: { used: 0, limit: 0, boughtMb: 0 },
  everybody: 0,
  forgotten: [] as { id: string }[],
  values: vi.fn(),
}));
const storage = vi.hoisted(() => {
  const files = new Set<string>();
  return {
    files,
    on: true,
    storageReady: () => storage.on,
    NO_STORAGE: "Tell the administrator.",
    saveFile: vi.fn(async (key: string) => void files.add(key)),
    deleteFiles: vi.fn(async (keys: string[]) =>
      keys.forEach((key) => files.delete(key)),
    ),
  };
});
vi.mock("server-only", () => ({}));
vi.mock("@/lib/storage", () => storage);
vi.mock("@/lib/schedule/access", () => ({
  noAccessReason: async () => "Sign in again.",
}));
vi.mock("@/lib/schedule/dashboard-access", () => ({
  getDashboardAccess: async () => state.access,
}));
vi.mock("@/lib/wall/storage", () => ({
  storageOf: async () => state.storage,
  freeBytes: async () => state.everybody,
}));
vi.mock("@/db", () => {
  const db = {
    execute: vi.fn(),
    insert: () => ({ values: state.values }),
    delete: () => ({
      where: () => ({ returning: async () => state.forgotten }),
    }),
    transaction: (run: (tx: unknown) => unknown) => run(db),
  };
  return { getScheduleDb: () => db };
});

const photo = await sharp({
  create: { width: 90, height: 60, channels: 3, background: "#7a9" },
})
  .jpeg()
  .toBuffer();
async function add(
  file: Blob = new Blob([new Uint8Array(photo)]),
  ours = true,
) {
  const body = new FormData();
  body.set("photo", file);
  const response = await POST(
    new Request("http://site/api/wall", {
      method: "POST",
      body,
      headers: ours ? { [UPLOAD_HEADER]: "1" } : {},
    }),
  );
  return { status: response.status, ...(await response.json()) };
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("GUEST_DEMO", "");
  state.access = { studentId: "student:2408001" };
  state.storage = { used: 0, limit: 25 * 1024 * 1024, boughtMb: 0 };
  state.everybody = 0;
  state.forgotten = [];
  storage.on = true;
  storage.files.clear();
});

it("keeps two pictures, and says whose storage they take", async () => {
  const { status, id } = await add();
  expect(status).toBe(200);
  expect([...storage.files]).toEqual([`wall/${id}/small`, `wall/${id}/large`]);
  expect(state.values).toHaveBeenCalledWith(
    expect.objectContaining({ id, roll: "2408001", width: 90, height: 60 }),
  );
});

it("refuses a photo that doesn't fit, and keeps nothing of it", async () => {
  state.storage.used = state.storage.limit - 10;
  expect(await add()).toMatchObject({ status: 409, full: true });
  expect(state.values).not.toHaveBeenCalled();
  expect(storage.files.size).toBe(0);
});

it("always has room for somebody who paid for it", async () => {
  state.everybody = MOST_FREE_BYTES;
  expect(await add()).toMatchObject({ status: 409, full: true });
  state.storage.boughtMb = 500;
  expect((await add()).status).toBe(200);
});

it("throws away photos whose post was never sent", async () => {
  storage.files.add("wall/old/small").add("wall/old/large");
  state.forgotten = [{ id: "old" }];
  await add();
  expect(storage.files.has("wall/old/small")).toBe(false);
  expect(storage.files.size).toBe(2);
});

it("only takes photos, from students, sent by the Wall", async () => {
  expect((await add(new Blob(["no photo"]))).status).toBe(415);
  expect((await add(undefined, false)).status).toBe(403);
  storage.on = false;
  expect((await add()).status).toBe(503);
  state.access = null;
  expect((await add()).status).toBe(401);
  expect(storage.saveFile).not.toHaveBeenCalled();
});
