import { beforeEach, expect, it, vi } from "vitest";
import {
  bellNews,
  curriculum,
  notePages,
  notePurchases,
  notes,
} from "@/db/schema";
import { removeNote, sendPayment } from "./actions";
import { tellWaitingBuyers, type Tx } from "./buyers";
import { courseNotes, loadNote } from "./data";

const mocks = vi.hoisted(() => ({
  rows: new Map<unknown, unknown[]>(),
  adds: [] as [unknown, unknown][],
  sets: [] as unknown[],
  deleted: [] as unknown[],
  files: vi.fn(async () => {}),
  access: { studentId: "student:2408001", isAdmin: false },
  directory: { people: [] as object[], incomplete: false },
  google: vi.fn(),
}));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/storage", () => ({ deleteFiles: mocks.files }));
vi.mock("@/lib/student-directory", () => ({
  studentDirectory: async () => mocks.directory,
  verifiedClerkStudent: mocks.google,
}));
vi.mock("@/lib/schedule/access", () => ({
  getScheduleAccess: async () => mocks.access,
}));
// A query gives the rows of its table, and what is written is remembered.
vi.mock("@/db", () => {
  const chain = (rows: () => unknown[]): object =>
    new Proxy(
      {},
      {
        get: (_, name) =>
          name === "then"
            ? (done: (rows: unknown[]) => void) => done(rows())
            : name === "catch"
              ? undefined
              : () => chain(rows),
      },
    );
  const db = {
    select: () => ({
      from: (table: unknown) => chain(() => mocks.rows.get(table) ?? []),
    }),
    update: () => ({
      set: (values: unknown) => {
        mocks.sets.push(values);
        return chain(() => []);
      },
    }),
    insert: (table: unknown) => ({
      values: (values: unknown) => {
        mocks.adds.push([table, values]);
        return chain(() => []);
      },
    }),
    delete: (table: unknown) => {
      mocks.deleted.push(table);
      return chain(() => mocks.rows.get(table) ?? []);
    },
    transaction: async (run: (tx: unknown) => Promise<unknown>) => run(db),
  };
  return { getScheduleDb: () => db };
});

const id = "3f0c7d1e-1111-4222-8333-444455556666";
const owner = { roll: "2408007", name: "Nadia Islam", image: null };
const note = {
  id,
  roll: owner.roll,
  title: "Solved examples",
  topics: [],
  price: 50,
  payTo: "01712345678",
  state: "published",
  version: 1,
};
const payment = { roll: "2408002", price: 50, reference: "BLP4X7K2QM" };
const as = (roll: string, isAdmin = false) => {
  mocks.access = { studentId: "student:" + roll, isAdmin };
  return mocks.access as Parameters<typeof courseNotes>[0];
};
const news = () =>
  mocks.adds.flatMap(([table, values]) =>
    table === bellNews ? (values as { roll: string; body: string }[]) : [],
  );
beforeEach(() => {
  mocks.rows = new Map<unknown, unknown[]>([[notes, [note]]]);
  mocks.adds = [];
  mocks.sets = [];
  mocks.deleted = [];
  mocks.files.mockClear();
  mocks.directory = { people: [owner], incomplete: false };
  mocks.google.mockReset().mockResolvedValue(undefined);
  as("2408001");
});

it("tells everyone who sent money when the administrator deletes a note", async () => {
  as("2408005", true);
  mocks.rows.set(notePurchases, [
    { ...payment, state: "paid" },
    { ...payment, roll: "2408003", reference: "ZZP4X7K2QM", state: "waiting" },
  ]);
  mocks.rows.set(notePages, [{ page: 1 }, { page: 2 }]);
  expect(await removeNote(id)).toMatchObject({ ok: true });
  expect(mocks.deleted).toEqual([notePages, notes]);
  expect(mocks.files).toHaveBeenCalledExactlyOnceWith([
    `notes/${id}/1`,
    `notes/${id}/2`,
  ]);
  expect(news().map(({ roll }) => roll)).toEqual([
    owner.roll,
    "2408002",
    "2408003",
  ]);
  expect(news()[1].body).toContain(
    "50 taka to Nadia Islam with transaction ID BLP4X7K2QM",
  );
});

it("keeps a note for its buyers when the owner deletes it", async () => {
  as(owner.roll);
  mocks.rows.set(notePurchases, [{ ...payment, state: "paid" }]);
  expect(await removeNote(id)).toMatchObject({ data: { kept: true } });
  expect(mocks.deleted).toEqual([]);
  expect(mocks.files).not.toHaveBeenCalled();
  expect(mocks.sets).toMatchObject([{ state: "archived" }]);

  mocks.rows.set(notePurchases, [{ ...payment, state: "refused" }]);
  expect(await removeNote(id)).toMatchObject({ data: { kept: false } });
  as("2408001");
  expect((await removeNote(id)).ok).toBe(false);
});

it("writes a payment down although the note went off sale meanwhile", async () => {
  const pay = () => sendPayment({ id, reference: "BLP4X7K2QM" });
  mocks.rows.set(notes, [{ ...note, state: "archived" }]);
  expect(await pay()).toMatchObject({ ok: true });
  expect(mocks.adds).toMatchObject([
    [notePurchases, { roll: "2408001", state: "waiting" }],
  ]);
  mocks.rows.set(notes, [{ ...note, state: "draft" }]);
  expect((await pay()).ok).toBe(false);
});

it("offers a paid note only while its owner can sign in", async () => {
  const shown = async (row: object, roll = "2408001", admin = false) => {
    const { bought = null, ...part } = row as { bought?: string };
    mocks.rows.set(curriculum, [
      { note: { ...note, ...part }, bought, sold: 2, waiting: 1 },
    ]);
    return (await courseNotes(as(roll, admin), "EEE 2297"))!.length;
  };
  expect(await shown({})).toBe(1);
  mocks.directory = { people: [], incomplete: false };
  expect(await shown({})).toBe(0);
  expect(await shown({ price: null })).toBe(1);
  expect(await shown({ bought: "paid" })).toBe(1);
  expect(await shown({ bought: "waiting" })).toBe(1);
  expect(await shown({}, "2408005", true)).toBe(1);
  // Google answered only in part, so the owner may well be there.
  mocks.directory = { people: [], incomplete: true };
  expect(await shown({})).toBe(1);
});

it("tells only the owner how many students paid", async () => {
  mocks.rows.set(curriculum, [{ note, bought: null, sold: 2, waiting: 1 }]);
  const list = (roll: string) => courseNotes(as(roll), "EEE 2297");
  expect(await list(owner.roll)).toMatchObject([
    { mine: true, sold: 2, waiting: 1 },
  ]);
  const [other] = (await list("2408001"))!;
  expect(other).toMatchObject({ mine: false, sold: 0, waiting: 0 });
  expect(other.owner.name).toBe("Nadia Islam");
});

it("knows a course without notes from one that can't have any", async () => {
  mocks.rows.set(curriculum, [
    { note: null, bought: null, sold: 0, waiting: 0 },
  ]);
  expect(await courseNotes(as("2408001"), "EEE 2297")).toEqual([]);
  mocks.rows.set(curriculum, []);
  expect(await courseNotes(as("2408001"), "XYZ 1")).toBeNull();
});

it("shows payments to check only to the owner of the note", async () => {
  mocks.rows.set(notes, [{ note, purchase: null }]);
  mocks.rows.set(notePurchases, [
    { ...payment, state: "paid" },
    { ...payment, roll: "2408003", reference: "ZZP4X7K2QM", state: "waiting" },
  ]);
  const load = async (roll: string, admin = false) =>
    (await loadNote(as(roll, admin), id))!;
  expect((await load(owner.roll)).payments).toEqual([
    {
      buyer: { roll: "2408003", name: "2408003", image: null },
      price: 50,
      reference: "ZZP4X7K2QM",
    },
  ]);
  const seen = await load("2408005", true);
  expect(seen.payments).toEqual([]);
  expect(seen.buyers).toEqual({ paid: 1, waiting: 1 });
  expect((await load("2408001")).payments).toEqual([]);
});

it("never sends the bKash number of an owner who can't answer", async () => {
  const load = (purchase: object | null) => {
    mocks.rows.set(notes, [{ note, purchase }]);
    return loadNote(as("2408001"), id);
  };
  expect(await load(null)).toMatchObject({
    ownerAway: false,
    payTo: "01712345678",
  });
  mocks.directory = { people: [], incomplete: false };
  expect(await load(null)).toMatchObject({ ownerAway: true, payTo: null });
  // Whoever bought it still reads all of it.
  expect(await load({ ...payment, state: "paid" })).toMatchObject({
    full: true,
  });
});

it("tells buyers who wait, unless the owner can still use Google", async () => {
  const { getScheduleDb } = await import("@/db");
  const tell = () =>
    tellWaitingBuyers(getScheduleDb() as unknown as Tx, owner.roll);
  mocks.rows.set(notePurchases, []);
  await tell();
  expect(mocks.google).not.toHaveBeenCalled();

  mocks.rows.set(notePurchases, [
    { id, title: note.title, buyer: "2408003", reference: "BLP4X7K2QM" },
  ]);
  mocks.google.mockResolvedValueOnce({ roll: owner.roll });
  await tell();
  mocks.google.mockRejectedValueOnce(new Error("offline"));
  await tell();
  expect(news()).toEqual([]);

  await tell();
  expect(news()).toMatchObject([
    {
      roll: "2408003",
      subject: "note:" + id,
      href: "/dashboard/theories?note=" + id,
      body: expect.stringContaining("class representative of 24 Series"),
    },
  ]);
});
