import { beforeEach, expect, it, vi } from "vitest";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import {
  MOST_BYTES,
  MOST_PDF_BYTES,
  MOST_PDFS,
  UPLOAD_HEADER,
} from "@/lib/submissions/words";
import { GET } from "./files/[id]/route";
import { POST } from "./route";

const ID = "0a5f2c3e-1111-4222-8333-444455556666";
const state = vi.hoisted(() => ({
  /** The semester that the submission or the PDF belongs to. */
  place: [] as { series: string; state?: string; semesterId?: string }[],
  /** Raises the version of the semester. */
  raise: vi.fn(),
  used: { bytes: 0, here: 0 },
  values: vi.fn(),
}));
const storage = vi.hoisted(() => {
  const files = new Map<string, string | undefined>();
  return {
    on: true,
    files,
    storageReady: () => storage.on,
    saveFile: vi.fn(
      async (key: string, _data: Buffer, _type: string, name?: string) => {
        files.set(key, name);
      },
    ),
    deleteFiles: vi.fn(async (keys: string[]) =>
      keys.forEach((key) => files.delete(key)),
    ),
    fileLink: vi.fn(async (key: string) => "https://storage.example/" + key),
  };
});
vi.mock("server-only", () => ({}));
vi.mock("@/lib/storage", () => storage);
vi.mock("@/lib/schedule/dashboard-access", () => ({
  getDashboardAccess: vi.fn(),
}));
vi.mock("@/lib/schedule/access", () => ({
  noAccessReason: async () => "Sign in again.",
  canEditSeries: (access: { editableSeries: string[] }, code: string) =>
    access.editableSeries.includes(code),
  canReadSeries: (access: { series: { code: string }[] }, code: string) =>
    access.series.some((one) => one.code === code),
}));
vi.mock("@/db", () => {
  const place = {
    innerJoin: () => place,
    where: async () => state.place,
  };
  const db = {
    execute: vi.fn(),
    select: () => ({
      from: () => Object.assign(Promise.resolve([state.used]), place),
    }),
    insert: () => ({ values: state.values }),
    update: () => ({ set: () => ({ where: state.raise }) }),
    transaction: (run: (tx: unknown) => unknown) => run(db),
  };
  return { getScheduleDb: () => db };
});

const as = (editableSeries: string[], series = ["24"]) =>
  vi.mocked(getDashboardAccess).mockResolvedValue({
    editableSeries,
    series: series.map((code) => ({ code })),
  } as unknown as Awaited<ReturnType<typeof getDashboardAccess>>);

async function add(
  file: Blob = new Blob(["%PDF-1.7 text"]),
  { name = "Task 1.pdf", ours = true, submission = ID } = {},
) {
  const body = new FormData();
  body.set("submission", submission);
  body.set("file", file, name);
  const response = await POST(
    new Request("http://site/api/submissions", {
      method: "POST",
      body,
      headers: ours ? { [UPLOAD_HEADER]: "1" } : {},
    }),
  );
  return [response.status, (await response.json()).error];
}
const open = (id = ID) =>
  GET(new Request("http://site/"), { params: Promise.resolve({ id }) });

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("GUEST_DEMO", "");
  as(["24"]);
  state.place = [{ series: "24", state: "active", semesterId: "s" }];
  state.used = { bytes: 0, here: 0 };
  storage.on = true;
  storage.files.clear();
});

it("keeps a PDF in the storage, and only facts in the database", async () => {
  expect(await add()).toEqual([200, undefined]);
  const row = state.values.mock.lastCall![0];
  expect(row).toEqual({
    id: expect.any(String),
    submissionId: ID,
    name: "Task 1.pdf",
    bytes: 13,
  });
  expect([...storage.files]).toEqual([["submissions/" + row.id, "Task 1.pdf"]]);
  // The calendar shows the PDF too.
  expect(state.raise).toHaveBeenCalledOnce();
});

it("takes them only from whoever runs the series", async () => {
  for (const editable of [[], ["23"]]) {
    as(editable);
    expect(await add()).toEqual([403, expect.stringMatching(/assigned/)]);
  }
  as(["24"]);
  expect((await add(undefined, { ours: false }))[0]).toBe(403);
  expect((await add(undefined, { submission: "x" }))[0]).toBe(404);
  // Deleted, or its semester has ended.
  state.place = [];
  expect((await add())[0]).toBe(404);
  vi.mocked(getDashboardAccess).mockResolvedValue(null);
  expect((await add())[0]).toBe(401);
  expect(storage.saveFile).not.toHaveBeenCalled();
});

it("refuses what is no PDF or too big", async () => {
  expect((await add(new Blob(["<html>"])))[0]).toBe(415);
  expect((await add(new Blob(["%PDF-", "x".repeat(MOST_PDF_BYTES)])))[0]).toBe(
    413,
  );
  storage.on = false;
  expect((await add())[0]).toBe(503);
  expect(storage.saveFile).not.toHaveBeenCalled();
});

it("leaves no file behind when there is no room or the database is away", async () => {
  state.used = { bytes: 0, here: MOST_PDFS };
  expect(await add()).toEqual([409, expect.stringMatching(/Remove one/)]);
  state.used = { bytes: MOST_BYTES, here: 0 };
  expect(await add()).toEqual([409, expect.stringMatching(/no room/)]);
  state.used = { bytes: 0, here: 0 };
  const quiet = vi.spyOn(console, "error").mockImplementation(() => {});
  state.values.mockRejectedValueOnce(new Error("away"));
  expect((await add())[0]).toBe(500);
  quiet.mockRestore();
  expect(storage.saveFile).toHaveBeenCalledTimes(3);
  expect(storage.files.size).toBe(0);
});

it("opens a PDF for its own series, and not for others", async () => {
  as([]);
  const response = await open();
  expect(response.status).toBe(302);
  expect(response.headers.get("location")).toBe(
    "https://storage.example/submissions/" + ID,
  );
  expect(response.headers.get("cache-control")).toBe("no-store");

  storage.fileLink.mockClear();
  as([], ["23"]);
  expect((await open()).status).toBe(404);
  as([]);
  state.place = [{ series: "24", state: "draft" }];
  expect((await open()).status).toBe(404);
  state.place = [];
  expect((await open()).status).toBe(404);
  expect((await open("../secret")).status).toBe(404);
  vi.mocked(getDashboardAccess).mockResolvedValue(null);
  expect((await open()).status).toBe(401);
  expect(storage.fileLink).not.toHaveBeenCalled();
});
