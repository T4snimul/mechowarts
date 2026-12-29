import sharp from "sharp";
import { beforeEach, expect, it, vi } from "vitest";
import { changeMemory, deleteMemory } from "@/lib/memories/actions";
import { loadAlbum } from "@/lib/memories/data";
import { MOST_SERIES_BYTES, UPLOAD_HEADER } from "@/lib/memories/words";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import { POST } from "./route";

const state = vi.hoisted(() => ({
  access: null as Record<string, unknown> | null,
  /** Whether the administrator has admin editing on. */
  editing: false,
  used: { all: 0, here: 0 },
  /** The photos of an album. */
  rows: [] as { id: string; roll: string }[],
  mine: true,
  values: vi.fn(),
  where: vi.fn(),
}));
const storage = vi.hoisted(() => {
  const files = new Map<string, Buffer>();
  return {
    on: true,
    files,
    storageReady: () => storage.on,
    NO_STORAGE: "Tell the administrator.",
    saveFile: vi.fn(async (key: string, data: Buffer) => {
      files.set(key, data);
    }),
    deleteFiles: vi.fn(async (keys: string[]) =>
      keys.forEach((key) => files.delete(key)),
    ),
    fileLink: vi.fn(async (key: string) => "link:" + key),
  };
});
vi.mock("server-only", () => ({}));
vi.mock("@/lib/storage", () => storage);
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: () => (state.editing ? { value: "1" } : undefined),
  }),
}));
vi.mock("@/lib/schedule/access", () => ({
  getScheduleAccess: async () => state.access,
  noAccessReason: async () => "Sign in again.",
  canEditSeries: (
    access: { isAdmin: boolean; editableSeries: string[] },
    code: string,
  ) => access.isAdmin || access.editableSeries.includes(code),
}));
vi.mock("@/lib/student-directory", () => ({
  studentDirectory: async () => ({ people: [] }),
}));
vi.mock("@/db", () => {
  const changed = {
    where: (where: unknown) => {
      state.where(where);
      return { returning: async () => (state.mine ? [{ id: ID }] : []) };
    },
  };
  const db = {
    execute: vi.fn(),
    select: () => ({
      from: () =>
        Object.assign(Promise.resolve([state.used]), {
          where: (where: unknown) => {
            state.where(where);
            return { orderBy: async () => state.rows };
          },
        }),
    }),
    insert: () => ({ values: state.values }),
    update: () => ({ set: () => changed }),
    delete: () => changed,
    transaction: (run: (tx: unknown) => unknown) => run(db),
  };
  return { getScheduleDb: () => db };
});

const ID = "0a5f2c3e-1111-4222-8333-444455556666";
const student = {
  studentId: "student:2408001",
  isAdmin: false,
  ownSeries: "24",
  editableSeries: [] as string[],
  configuredSeriesCodes: ["23", "24"],
};
const photo = await sharp({
  create: { width: 90, height: 60, channels: 3, background: "#7a9" },
})
  .jpeg()
  .toBuffer();
async function add(fields: Record<string, string | Blob> = {}, ours = true) {
  const body = new FormData();
  for (const [name, value] of Object.entries({
    series: "24",
    caption: " First day ",
    takenOn: "2025-01-05",
    photo: new Blob([new Uint8Array(photo)]),
    ...fields,
  }))
    body.set(name, value);
  const response = await POST(
    new Request("http://site/api/memories", {
      method: "POST",
      body,
      headers: ours ? { [UPLOAD_HEADER]: "1" } : {},
    }),
  );
  return [response.status, (await response.json()).error];
}
beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("GUEST_DEMO", "");
  state.access = student;
  state.editing = false;
  state.used = { all: 0, here: 0 };
  state.rows = [];
  storage.on = true;
  storage.files.clear();
  state.mine = true;
});

it("adds a photo to the album of one's own series", async () => {
  expect(await add()).toEqual([200, undefined]);
  expect(state.values).toHaveBeenCalledWith(
    expect.objectContaining({
      seriesCode: "24",
      roll: "2408001",
      caption: "First day",
      takenOn: "2025-01-05",
      width: 90,
      height: 60,
    }),
  );
});

it("says no to another series, other sites, guests and what is no photo", async () => {
  expect(await add({ series: "23" })).toEqual([
    403,
    expect.stringMatching(/your own series/),
  ]);
  expect((await add({}, false))[0]).toBe(403);
  expect((await add({ photo: new Blob(["text"]) }))[0]).toBe(415);
  expect((await add({ takenOn: "2999-01-01" }))[0]).toBe(400);
  state.used = { all: MOST_SERIES_BYTES, here: MOST_SERIES_BYTES };
  expect(await add()).toEqual([409, expect.stringMatching(/full/)]);
  vi.stubEnv("GUEST_DEMO", "on");
  vi.stubEnv("CLERK_SECRET_KEY", "");
  expect((await add())[0]).toBe(403);
  state.access = null;
  expect((await add())[0]).toBe(401);
  expect(state.values).not.toHaveBeenCalled();
});

it("lets the administrator add to every series that is there, and nobody else", async () => {
  // Running the schedule of another series doesn't open its album.
  state.access = { ...student, editableSeries: ["23"] };
  expect((await add({ series: "23" }))[0]).toBe(403);
  state.access = { ...student, isAdmin: true };
  expect((await add({ series: "23" }))[0]).toBe(403);
  state.editing = true;
  expect((await add({ series: "23" }))[0]).toBe(200);
  expect((await add({ series: "99" }))[0]).toBe(403);
});

it("keeps both pictures in the storage, and only facts in the database", async () => {
  expect((await add())[0]).toBe(200);
  const row = state.values.mock.lastCall![0];
  expect(row).not.toHaveProperty("small");
  expect(row).not.toHaveProperty("large");
  expect([...storage.files.keys()]).toEqual([
    `memories/${row.id}/small`,
    `memories/${row.id}/large`,
  ]);
  const { format } = await sharp(
    storage.files.get(`memories/${row.id}/large`),
  ).metadata();
  expect(format).toBe("webp");
});

it("leaves nothing behind when a photo can't be added", async () => {
  state.used = { all: MOST_SERIES_BYTES, here: MOST_SERIES_BYTES };
  expect((await add())[0]).toBe(409);
  expect(storage.saveFile).toHaveBeenCalledTimes(2);
  expect(storage.files.size).toBe(0);
  state.used = { all: 0, here: 0 };
  const quiet = vi.spyOn(console, "error").mockImplementation(() => {});
  state.values.mockRejectedValueOnce(new Error("The database is away."));
  expect((await add())[0]).toBe(500);
  expect(storage.files.size).toBe(0);
  storage.saveFile.mockRejectedValueOnce(new Error("The storage is away."));
  state.values.mockClear();
  expect((await add())[0]).toBe(500);
  expect(state.values).not.toHaveBeenCalled();
  quiet.mockRestore();
  storage.on = false;
  expect(await add()).toEqual([503, expect.stringMatching(/administrator/)]);
});

it("gives links to an album only to its own series", async () => {
  state.rows = [{ id: ID, roll: "2408001" }];
  const links = async (code: string) =>
    (await loadAlbum((await getDashboardAccess())!, code)).map(
      ({ small }) => small,
    );
  const own = ["link:memories/class-24/small", `link:memories/${ID}/small`];
  expect(await links("24")).toEqual(own);
  // Running the schedule of another series doesn't open its album.
  state.access = {
    ...student,
    editableSeries: ["23"],
    contentSeries: ["23"],
  };
  expect(await links("23")).toEqual([]);
  // The administrator is a student like any other until editing is on.
  state.access = { ...student, isAdmin: true };
  expect(await links("23")).toEqual([]);
  expect(await links("24")).toEqual(own);
  state.editing = true;
  expect(await links("23")).toHaveLength(2);
  expect(await links("99")).toEqual([]);
  expect(storage.fileLink).not.toHaveBeenCalledWith(
    expect.stringContaining("99"),
  );
  vi.stubEnv("GUEST_DEMO", "on");
  vi.stubEnv("CLERK_SECRET_KEY", "");
  expect(await links("24")).toEqual([]);
  vi.stubEnv("GUEST_DEMO", "");
  storage.on = false;
  expect(await links("24")).toEqual([]);
});

it("changes and deletes only what is one's own", async () => {
  const change = { id: ID, caption: "Better", takenOn: "2025-01-05" };
  expect(await changeMemory(change)).toMatchObject({ ok: true });
  expect(await deleteMemory({ id: ID })).toMatchObject({ ok: true });
  expect(state.where).toHaveBeenCalledTimes(2);
  // Deleted means deleted: its pictures go too.
  expect(storage.deleteFiles).toHaveBeenCalledExactlyOnceWith([
    `memories/${ID}/small`,
    `memories/${ID}/large`,
  ]);
  // The database finds none that is theirs.
  state.mine = false;
  expect((await changeMemory(change)).error).toMatch(/not yours/);
  expect((await deleteMemory({ id: ID })).error).toMatch(/not yours/);
  expect((await deleteMemory({ id: "1" })).ok).toBe(false);
  expect(storage.deleteFiles).toHaveBeenCalledTimes(1);
  expect((await changeMemory({ ...change, takenOn: "" })).ok).toBe(false);
});
