import { beforeEach, expect, it, vi } from "vitest";
import { buyCourse, checkCode, setPrice, setDiscount } from "./actions";
const state = vi.hoisted(() => ({
  admin: false,
  series: "25",
  insert: vi.fn(),
  values: vi.fn(),
  match: vi.fn(),
  results: [] as unknown[][],
}));
vi.mock("server-only", () => ({}));
vi.mock("./data", () => ({
  offerings: async () => [{ code: "ME 1255", amount: 300 }],
}));
vi.mock("@/lib/donations/match", () => ({ matchDonation: state.match }));
vi.mock("@/lib/schedule/run-action", () => ({
  ActionError: class extends Error {},
  runAction: (run: (a: unknown) => Promise<unknown>) =>
    run({
      studentId: "student:2508001",
      isAdmin: state.admin,
      ownSeries: state.series,
    }),
}));
vi.mock("@/db", () => ({
  getScheduleDb: () => ({
    select: () => ({
      from: () => {
        const rows = state.results.shift();
        return Object.assign(rows ?? [], { where: () => rows });
      },
    }),
    insert: state.insert,
  }),
}));
beforeEach(() => {
  vi.clearAllMocks();
  state.admin = false;
  state.series = "25";
  state.results.length = 0;
  state.insert.mockReturnValue({ values: state.values });
  state.values.mockReturnValue({
    onConflictDoNothing: () => ({ returning: async () => [{ id: "payment" }] }),
    onConflictDoUpdate: vi.fn(),
  });
});
const course = "ME 1255";
it("requires an administrator to change prices or issue discounts", async () => {
  await expect(setPrice(course, 12)).rejects.toThrow(/administrator/);
  await expect(setDiscount(course, "TEST", 90)).rejects.toThrow(
    /administrator/,
  );
  expect(state.insert).not.toHaveBeenCalled();
  state.admin = true;
  await expect(setPrice(course, 0)).rejects.toThrow();
  await expect(setDiscount(course, "TEST", 100)).rejects.toThrow();
  await setPrice(course, 225);
  await setDiscount(course, " test ", 25);
  expect(state.values).toHaveBeenCalledWith({ course, amount: 225 });
  expect(state.values).toHaveBeenCalledWith({
    course,
    code: "TEST",
    percent: 25,
  });
});
it("recalculates the amount at submission and rejects stale or invalid codes", async () => {
  state.results.push(
    [{ code: "SAVE", percent: 20 }],
    [],
    [{ code: "SAVE", percent: 10 }],
  );
  expect(await checkCode(course, "save")).toEqual({
    amount: 240,
    discount: "SAVE",
  });
  await expect(checkCode(course, "other")).rejects.toThrow(/not valid/);
  await expect(buyCourse(course, "SAVE", 240, "ABCD5678")).rejects.toThrow(
    /price changed/,
  );
  expect(state.insert).not.toHaveBeenCalled();
});
it("uses the shared verification ledger with the student's own roll", async () => {
  state.results.push(
    [{ code: "SAVE", percent: 20 }],
    [{ number: "configured" }],
  );
  await buyCourse(course, "SAVE", 240, "abcd5678");
  expect(state.values).toHaveBeenCalledWith({
    course,
    discount: "SAVE",
    amount: 240,
    roll: "2508001",
    trxId: "ABCD5678",
    hidden: true,
  });
  expect(state.match).toHaveBeenCalledWith("ABCD5678");
});
it("refuses included courses, closed payments and duplicate transactions", async () => {
  state.series = "24";
  await expect(buyCourse(course, "", 300, "ABCD5678")).rejects.toThrow(
    /already open/,
  );
  state.series = "25";
  state.results.push([], [{ number: "configured" }]);
  await expect(buyCourse(course, "", 300, "ABCD5678")).rejects.toThrow(
    /closed/,
  );
  state.values.mockReturnValueOnce({
    onConflictDoNothing: () => ({ returning: async () => [] }),
  });
  await expect(buyCourse(course, "", 300, "ABCD5678")).rejects.toThrow(
    /already has/,
  );
  expect(state.match).not.toHaveBeenCalled();
});
