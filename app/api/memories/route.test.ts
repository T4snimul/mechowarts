import { PgDialect } from "drizzle-orm/pg-core";
import sharp from "sharp";
import { beforeEach, expect, it, vi } from "vitest";
import { changeMemory, deleteMemory } from "@/lib/memories/actions";
import { loadAlbum } from "@/lib/memories/data";
import { MOST_SERIES_BYTES, UPLOAD_HEADER } from "@/lib/memories/words";
import { GET } from "./[id]/[size]/route";
import { POST } from "./route";

const state = vi.hoisted(() => ({
  access: null as Record<string, unknown> | null,
  /** Whether the administrator has admin editing on. */
  editing: false,
  used: { all: 0, here: 0 },
  row: undefined as { data: Buffer; code: string } | undefined,
  mine: true,
  values: vi.fn(),
  where: vi.fn(),
}));
vi.mock("server-only", () => ({}));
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
            return Object.assign(
              Promise.resolve(state.row ? [state.row] : []),
              { orderBy: async () => [] },
            );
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
  state.row = { data: Buffer.from("webp"), code: "24" };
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

const get = (id = ID, size = "small") =>
  GET(new Request("http://site"), { params: Promise.resolve({ id, size }) });

it("shows a photo only to who is signed in", async () => {
  const response = await get();
  expect(response.headers.get("content-type")).toBe("image/webp");
  // Each device keeps it, but nothing in between does.
  expect(response.headers.get("cache-control")).toMatch(/^private.*immutable$/);
  expect(await response.text()).toBe("webp");
  expect((await get("1")).status).toBe(404);
  expect((await get(ID, "bytes")).status).toBe(404);
  state.row = undefined;
  expect((await get()).status).toBe(404);
  state.access = null;
  expect((await get()).status).toBe(401);
});

it("keeps the photos of a series from every other series", async () => {
  state.row = { data: Buffer.from("webp"), code: "23" };
  for (const access of [
    student,
    { ...student, editableSeries: ["23"], contentSeries: ["23"] },
  ]) {
    state.access = access;
    const response = await get();
    expect([response.status, await response.text()]).toEqual([404, ""]);
    expect(await loadAlbum(access as never, "23")).toEqual([]);
  }
  // The database is asked for the student's own series only.
  const asked = new PgDialect().sqlToQuery(state.where.mock.lastCall![0]);
  expect(asked.params).toEqual([ID, "24"]);
  state.access = { ...student, ownSeries: "23" };
  expect((await get()).status).toBe(200);
  // The administrator is a student like any other until editing is on.
  state.access = { ...student, isAdmin: true };
  expect((await get()).status).toBe(404);
  state.editing = true;
  expect((await get()).status).toBe(200);
});

it("keeps the class photo of a series from the others too", async () => {
  const [own] = await loadAlbum(student as never, "24");
  expect(own.small).toBe("/api/memories/class-24/small");
  for (const [size, format] of [
    ["small", "webp"],
    ["large", "jpeg"],
  ]) {
    const response = await get("class-24", size);
    expect(response.headers.get("content-type")).toBe("image/" + format);
    const about = await sharp(await response.arrayBuffer()).metadata();
    expect(about.format).toBe(format);
    // The page keeps the right room for it.
    expect(about.width / about.height).toBeCloseTo(own.width / own.height, 1);
    expect((await get("class-23", size)).status).toBe(404);
  }
  expect((await get("class-99")).status).toBe(404);
  expect((await get("class-24", "../24")).status).toBe(404);
  state.access = { ...student, isAdmin: true };
  expect((await get("class-23")).status).toBe(404);
  state.editing = true;
  expect((await get("class-23")).status).toBe(200);
  state.access = null;
  expect((await get("class-24")).status).toBe(401);
});

it("changes and deletes only what is one's own", async () => {
  const change = { id: ID, caption: "Better", takenOn: "2025-01-05" };
  expect(await changeMemory(change)).toMatchObject({ ok: true });
  expect(await deleteMemory({ id: ID })).toMatchObject({ ok: true });
  expect(state.where).toHaveBeenCalledTimes(2);
  // The database finds none that is theirs.
  state.mine = false;
  expect((await changeMemory(change)).error).toMatch(/not yours/);
  expect((await deleteMemory({ id: ID })).error).toMatch(/not yours/);
  expect((await deleteMemory({ id: "1" })).ok).toBe(false);
  expect((await changeMemory({ ...change, takenOn: "" })).ok).toBe(false);
});
