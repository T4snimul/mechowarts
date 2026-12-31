import { expect, it, vi } from "vitest";
import { randomBytes } from "node:crypto";
import { eq, type SQL } from "drizzle-orm";
import { PgDialect } from "drizzle-orm/pg-core";
import {
  rollAccounts,
  rollAttempts,
  rollSessions,
  series,
  studentDataLinks,
  studentRoles,
} from "@/db/schema";
import { hashPassword, matchesPassword, rollPattern } from "./roll-credentials";
import {
  deleteAccount,
  deleteOwnAccount,
  lookupRoll,
  resetRollPassword,
  rollLogin,
  reviewRoll,
  rollLogout,
  setOwnPassword,
} from "./roll-actions";
import { ownAdminApproval, type RollDecision } from "./roll-rules";
import { endedRollSession, getRollSession } from "./roll-session";

const state = vi.hoisted(() => ({
  db: null as unknown,
  admin: false,
  reviewer: "9908001",
  scope: ["23"],
  jar: new Map<string, string>(),
  clerk: vi.fn(),
  deleteClerk: vi.fn(),
  session: null as unknown,
}));
vi.mock("./student-directory", () => ({
  verifiedClerkStudent: state.clerk,
  deleteClerkStudent: state.deleteClerk,
  studentRoll: (profile: { email: string }) => profile.email.slice(0, 7),
}));
vi.mock("./student-session", () => ({
  getStudentSession: async () => state.session,
}));
vi.mock("server-only", () => ({}));
vi.mock("@/db", () => ({ getScheduleDb: () => state.db }));
const buyers = vi.hoisted(() => ({
  tellWaitingBuyers: vi.fn(),
  forgetWaitingNews: vi.fn(),
}));
vi.mock("@/lib/notes/buyers", () => buyers);
const erase = vi.hoisted(() => vi.fn(async () => [] as string[]));
vi.mock("@/lib/account-erase", () => ({ eraseStudent: erase }));
const deleteFiles = vi.hoisted(() => vi.fn());
vi.mock("@/lib/storage", () => ({ deleteFiles }));
vi.mock("@/lib/schedule/access", () => ({
  getScheduleAccess: async () => ({
    studentId: "student:" + state.reviewer,
    isAdmin: state.admin,
    editableSeries: state.scope,
    userId: "test-reviewer",
  }),
  noAccessReason: async () => "Your sign in has ended.",
}));
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "x-forwarded-for": "203.0.113.5" }),
  cookies: async () => ({
    get: (name: string) => ({ value: state.jar.get(name) }),
    set: (k: string, v: string) => state.jar.set(k, v),
    delete: (k: string) => state.jar.delete(k),
    getAll: () => [...state.jar.keys()].map((name) => ({ name })),
  }),
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/navigation", () => ({
  redirect: (path: string) => {
    throw Error("redirect " + path);
  },
}));

const id = "7561b482-696a-43b6-8aee-170f574022e2";
const decide = (decision: RollDecision, account = id) =>
  reviewRoll({ id: account, decision });

it("salts roll credentials independently and checks the entire password", async () => {
  const value = randomBytes(18).toString("hex");
  const hash = await hashPassword(value);
  expect(hash).not.toEqual(await hashPassword(value));
  expect(await matchesPassword(value, hash)).toBe(true);
  expect(await matchesPassword(value + "x", hash)).toBe(false);
  expect(await matchesPassword(value)).toBe(false);
}, 15000);
it("accepts only seven-digit Mechatronics rolls", () => {
  expect(rollPattern.test("2408001")).toBe(true);
  for (const roll of ["2407001", "240800", "24080010", "24A8001"])
    expect(rollPattern.test(roll)).toBe(false);
});
it("accepts four-character passwords and rejects shorter ones", async () => {
  const form = new FormData();
  form.set("roll", "2408001");
  form.set("mode", "login");
  form.set("password", "123");
  expect(await rollLogin("", form)).toContain(
    "password between 4 and 128 characters",
  );
  form.set("password", "1234");
  expect(await rollLogin("", form)).not.toContain("password between");
});
it("denies unassigned reviewers before querying any request", async () => {
  state.scope = [];
  expect((await decide("approve")).error).toContain("cannot review");
});

it("ignores an account that is not in the reviewer's series", async () => {
  state.scope = ["24"];
  const changed = vi.fn();
  const tx = {
    select: () => ({
      from: () => ({ where: () => ({ for: async () => [] }) }),
    }),
    update: changed,
    delete: changed,
  };
  state.db = { transaction: (fn: (db: typeof tx) => unknown) => fn(tx) };
  expect((await decide("revoke", "x")).error).toBe("Invalid account.");
  // Asking again can't help, so the page has to load the latest.
  expect(await decide("revoke")).toEqual({
    ok: false,
    error: "This account is not here any more.",
    stale: true,
  });
  expect(changed).not.toHaveBeenCalled();
  state.scope = [];
  state.db = null;
});

/** A database that answers each table with these rows, and notes deletions. */
function tables(rows: Map<unknown, object[]>) {
  const deleted: unknown[] = [];
  const answer = (table: unknown) =>
    Object.assign(Promise.resolve(rows.get(table) ?? []), {
      for: async () => rows.get(table) ?? [],
    });
  const db = {
    select: () => ({
      from: (table: unknown) => ({ where: () => answer(table) }),
    }),
    insert: () => ({
      values: () => ({
        onConflictDoUpdate: () => ({
          returning: async () => [{ attempts: 1 }],
        }),
      }),
    }),
    update: () => ({ set: () => ({ where: async () => {} }) }),
    delete: (table: unknown) => ({
      where: async () => void deleted.push(table),
    }),
    transaction: (fn: (tx: unknown) => unknown) => fn(db),
  };
  state.db = db;
  return deleted;
}

it("rejects a request with its role, unless Google still opens it", async () => {
  state.scope = ["24"];
  const rows = new Map<unknown, object[]>([
    [rollAccounts, [{ roll: "2408003", approvedBy: null }]],
    [studentRoles, [{ roll: "2408003", role: "cr" }]],
  ]);
  state.clerk.mockResolvedValueOnce(undefined);
  let deleted = tables(rows);
  expect(await decide("reject")).toMatchObject({ ok: true });
  expect(deleted).toContain(studentRoles);
  expect(deleted).toContain(rollAccounts);
  state.clerk.mockResolvedValueOnce({ roll: "2408003" });
  deleted = tables(rows);
  expect(await decide("reject")).toMatchObject({ ok: true });
  expect(deleted).not.toContain(studentRoles);
  state.scope = [];
  state.db = null;
});

it("lets the administrator delete both logins of a student", async () => {
  vi.stubEnv("SCHEDULE_ADMIN_EMAIL", "2408020@student.ruet.ac.bd");
  tables(new Map());
  expect((await deleteAccount("2408003")).error).toContain(
    "Only the administrator",
  );
  state.admin = true;
  // Not their own, and nothing that is no roll.
  expect((await deleteAccount(state.reviewer)).ok).toBe(false);
  expect((await deleteAccount("x")).ok).toBe(false);
  // Nobody knows whether there is a Google account, so nothing changes yet.
  state.clerk.mockRejectedValueOnce(new Error("offline"));
  expect((await deleteAccount("2408003")).error).toContain("Nothing was");
  expect(erase).not.toHaveBeenCalled();
  expect(state.deleteClerk).not.toHaveBeenCalled();

  state.clerk.mockResolvedValueOnce({ id: "user_1", roll: "2408003" });
  state.deleteClerk.mockResolvedValueOnce(undefined);
  erase.mockResolvedValueOnce(["notes/a"]);
  expect(await deleteAccount("2408003")).toMatchObject({ ok: true });
  expect(erase).toHaveBeenCalledWith(state.db, "2408003", "user_1");
  expect(deleteFiles).toHaveBeenCalledWith(["notes/a"]);
  expect(state.deleteClerk).toHaveBeenCalledWith("user_1");
  state.admin = false;
  state.db = null;
  vi.clearAllMocks();
  vi.unstubAllEnvs();
});

it("lets a student delete only their own account, and signs them out", async () => {
  const reviewer = state.reviewer;
  state.reviewer = "2408003";
  tables(new Map());
  expect((await deleteOwnAccount("2408004")).error).toContain("your own roll");
  expect(erase).not.toHaveBeenCalled();
  state.jar.set("mechowarts-roll", "token");
  state.jar.set("__session", "jwt");
  state.jar.set("__client_uat_abc", "1");
  state.jar.set("theme", "dark");
  state.clerk.mockResolvedValueOnce(undefined);
  expect(await deleteOwnAccount(" 2408003 ")).toMatchObject({ ok: true });
  expect(erase).toHaveBeenCalledWith(state.db, "2408003", undefined);
  expect(state.deleteClerk).not.toHaveBeenCalled();
  expect([...state.jar.keys()]).toEqual(["theme"]);
  state.jar.clear();
  state.reviewer = reviewer;
  state.db = null;
  vi.clearAllMocks();
});

it("tells the buyers of a student who can't sign in any more", async () => {
  state.scope = ["24"];
  const account = { roll: "2408003", approvedBy: "someone" };
  tables(new Map<unknown, object[]>([[rollAccounts, [account]]]));
  expect((await decide("revoke")).ok).toBe(true);
  expect(buyers.tellWaitingBuyers).toHaveBeenCalledWith(state.db, "2408003");

  tables(
    new Map<unknown, object[]>([
      [rollAccounts, [{ ...account, approvedBy: null }]],
    ]),
  );
  expect((await decide("approve")).ok).toBe(true);
  expect(buyers.forgetWaitingNews).toHaveBeenCalledWith(state.db, "2408003");
  expect(buyers.tellWaitingBuyers).toHaveBeenCalledTimes(1);
  state.scope = [];
  state.db = null;
});

it("opens the page they wanted after signing in, and no other site", async () => {
  const password = "test1234";
  const passwordHash = await hashPassword(password);
  tables(
    new Map<unknown, object[]>([
      [series, [{ code: "24" }]],
      [rollAccounts, [{ id: "a", passwordHash, hash: passwordHash }]],
    ]),
  );
  const form = new FormData();
  form.set("roll", "2408001");
  form.set("password", password);
  const signIn = () => rollLogin("", form);
  await expect(signIn()).rejects.toThrow(/^redirect \/dashboard$/);
  form.set("back", "/dashboard/notes?note=1");
  await expect(signIn()).rejects.toThrow("redirect /dashboard/notes?note=1");
  form.set("back", "//evil.example");
  await expect(signIn()).rejects.toThrow(/^redirect \/dashboard$/);
  state.jar.clear();
  state.db = null;
}, 15000);

// Opt in only with a configured test series. Every change is rolled back.
it.runIf(process.env.ROLL_TEST_SERIES)(
  "checks approval scope, password, sign-out and revocation in a rolled-back transaction",
  async () => {
    const { getScheduleDb } =
      await vi.importActual<typeof import("@/db")>("@/db");
    const db = getScheduleDb();
    const series = process.env.ROLL_TEST_SERIES!;
    const rollback = new Error("rollback");
    try {
      await db.transaction(async (tx) => {
        state.db = tx;
        const form = new FormData();
        const roll = series + "08999";
        const password = randomBytes(2).toString("hex");
        form.set("roll", roll);
        form.set("fullName", "Test request");
        form.set("password", password);
        form.set("mode", "register");
        await expect(rollLogin("", form)).rejects.toThrow(
          "redirect /dashboard",
        );
        const [account] = await tx
          .select()
          .from(rollAccounts)
          .where(eq(rollAccounts.roll, roll));
        expect((await getRollSession())?.profile.roll).toBe(roll);
        expect((await getRollSession())?.pendingApproval).toBe(true);
        form.set("mode", "login");
        await expect(rollLogin("", form)).rejects.toThrow(
          "redirect /dashboard",
        );
        const ask = async (decision: RollDecision) =>
          (await decide(decision, account.id)).error ?? "";
        state.scope = [series === "23" ? "24" : "23"];
        expect(await ask("approve")).not.toBe("");
        state.scope = [series];
        expect(await ask("approve")).toBe("");
        expect((await getRollSession())?.pendingApproval).toBe(false);
        form.set("password", password + "x");
        expect(await rollLogin("", form)).toContain("Incorrect");
        form.set("password", password);
        await expect(rollLogin("", form)).rejects.toThrow(
          "redirect /dashboard",
        );
        expect((await getRollSession())?.profile.roll).toBe(roll);
        await expect(rollLogout()).rejects.toThrow("redirect /sign-in");
        expect(await getRollSession()).toBeNull();
        await expect(rollLogin("", form)).rejects.toThrow(
          "redirect /dashboard",
        );
        await tx
          .insert(studentDataLinks)
          .values({ accountId: "roll:" + account.id, roll });
        // Nobody takes away their own login, and it ends every session.
        state.reviewer = roll;
        expect(await ask("revoke")).toContain("your own approval");
        state.reviewer = "9908001";
        expect(await ask("reject")).toContain("already approved");
        expect(await ask("revoke")).toBe("");
        expect(await getRollSession()).toBeNull();
        expect(await endedRollSession()).toBe("ended");
        await expect(rollLogin("", form)).rejects.toThrow(
          "redirect /dashboard",
        );
        expect((await getRollSession())?.pendingApproval).toBe(true);

        // It was used, so a representative can only approve it again.
        expect(await ask("reject")).toContain("used before");
        expect(await ask("approve")).toBe("");
        expect(await ask("revoke")).toBe("");
        const ofRoll = eq(studentRoles.roll, roll);
        await tx
          .insert(studentRoles)
          .values({ roll, seriesCode: series, role: "cr", assignedBy: "test" });
        state.clerk.mockResolvedValueOnce(undefined);
        state.admin = true;
        expect((await deleteAccount(roll)).ok).toBe(true);
        state.admin = false;
        expect(await tx.select().from(studentRoles).where(ofRoll)).toEqual([]);
        expect(await endedRollSession()).toBe("removed");
        throw rollback;
      });
    } catch (error) {
      if (error !== rollback) throw error;
    }
  },
  60000,
);
it("requires an admin and a matching confirmation for resets", async () => {
  state.scope = ["24"];
  const form = new FormData();
  form.set("id", "7561b482-696a-43b6-8aee-170f574022e2");
  form.set("password", "abcd");
  expect(await resetRollPassword(form)).toContain("Only administrators");
  state.admin = true;
  expect(await resetRollPassword(form)).toContain("do not match");
  form.set("confirm", "abcd");
  const returning = vi
    .fn()
    .mockResolvedValueOnce([])
    .mockResolvedValueOnce([{ id: form.get("id") }]);
  const set = vi.fn(() => ({ where: () => ({ returning }) }));
  const remove = vi.fn(() => ({ where: vi.fn() }));
  const tx = { update: () => ({ set }), delete: remove };
  state.db = { transaction: (fn: (db: typeof tx) => unknown) => fn(tx) };
  expect(await resetRollPassword(form)).toContain("unavailable");
  expect(remove).not.toHaveBeenCalled();
  expect(await resetRollPassword(form)).toBe("");
  expect(set).toHaveBeenCalledWith({ passwordHash: expect.any(String) });
  expect(remove).toHaveBeenCalledWith(rollSessions);
  state.admin = false;
  state.jar.clear();
  state.db = null;
});

it("opens Admin only for the administrator's roll, with their own password", async () => {
  vi.stubEnv("SCHEDULE_ADMIN_EMAIL", "2408020@student.ruet.ac.bd");
  state.jar.set("mechowarts-roll", "token");
  const admin = async (roll: string, approvedBy: string | null) => {
    const account = { id, roll, fullName: "Someone", approvedBy };
    state.db = {
      select: () => ({
        from: () => ({
          innerJoin: () => ({ where: async () => [account] }),
        }),
      }),
    };
    return (await getRollSession())?.profile.admin;
  };
  expect(await admin("2408020", ownAdminApproval("user_1"))).toBe(true);
  // Anybody can ask for this roll. Whoever approves it, it stays a student.
  for (const by of [null, "user_1", "roll:" + id, "someone admin:"])
    expect(await admin("2408020", by)).toBe(false);
  // The mark is worth nothing on a roll that is not the administrator's now.
  expect(await admin("2408001", ownAdminApproval("user_1"))).toBe(false);
  vi.stubEnv("SCHEDULE_ADMIN_EMAIL", "");
  expect(await admin("2408020", ownAdminApproval("user_1"))).toBe(false);
  vi.unstubAllEnvs();
  state.jar.clear();
  state.db = null;
});

it("asks the administrator for a longer password, and marks it as theirs", async () => {
  vi.stubEnv("SCHEDULE_ADMIN_EMAIL", "2408020@student.ruet.ac.bd");
  const form = new FormData();
  const choose = (password: string) => {
    form.set("password", password);
    form.set("confirm", password);
  };
  form.set("id", id);
  state.db = null;
  state.session = {
    allowed: true,
    profile: {
      id: "user_1",
      email: "2408020@student.ruet.ac.bd",
      fullName: "Administrator",
    },
  };
  choose("gears");
  expect(await setOwnPassword(form)).toContain("between 6 and 128");

  const update = vi.fn((conflict: { set: { approvedBy: object } }) => ({
    returning: async () => [{ id, conflict }],
  }));
  const values = vi.fn((row: object) => ({ onConflictDoUpdate: update, row }));
  const reset = vi.fn(async () => [{ id, roll: "2408020" }]);
  const db = {
    select: () => ({ from: () => ({ where: async () => [{ code: "24" }] }) }),
    insert: () => ({ values }),
    update: () => ({ set: () => ({ where: () => ({ returning: reset }) }) }),
    delete: () => ({ where: async () => {} }),
    transaction: (fn: (tx: unknown) => unknown) => fn(db),
  };
  state.db = db;
  choose("gears!");
  expect(await setOwnPassword(form)).toBe("");
  expect(values).toHaveBeenCalledWith(
    expect.objectContaining({ approvedBy: "admin:user_1" }),
  );
  // It replaces an older approval, which may be from somebody else.
  const { sql } = new PgDialect().sqlToQuery(
    update.mock.calls[0][0].set.approvedBy as SQL,
  );
  expect(sql).toBe("excluded.approved_by");

  // Users can't give the account a short one either.
  state.admin = true;
  state.scope = ["24"];
  choose("gears");
  expect(await resetRollPassword(form)).toContain("between 6 and 128");
  choose("gears!");
  expect(await resetRollPassword(form)).toBe("");
  // A student's may stay short.
  reset.mockResolvedValueOnce([{ id, roll: "2408001" }]);
  choose("abcd");
  expect(await resetRollPassword(form)).toBe("");
  vi.unstubAllEnvs();
  state.admin = false;
  state.session = null;
  state.db = null;
}, 15000);

it("lets only a student who came with Google choose a password", async () => {
  const profile = {
    id: "user_1",
    email: "2408001@student.ruet.ac.bd",
    fullName: "Arif Hasan",
  };
  const form = new FormData();
  form.set("password", "abcd");
  // Nothing below may reach the database before it is allowed.
  state.db = null;
  state.session = null;
  expect(await setOwnPassword(form)).toContain("sign in has ended");
  state.session = { allowed: false, profile };
  expect(await setOwnPassword(form)).toContain("sign in has ended");
  state.session = { allowed: true, profile: { ...profile, roll: "2408001" } };
  expect(await setOwnPassword(form)).toContain("Sign in with Google");
  state.session = { allowed: true, profile };
  expect(await setOwnPassword(form)).toContain("do not match");
  form.set("confirm", "abcd");

  let configured = false;
  const deleted: unknown[] = [];
  const update = vi.fn(() => ({ returning: async () => [{ id }] }));
  const values = vi.fn((row: { passwordHash: string }) => ({
    onConflictDoUpdate: update,
    row,
  }));
  const db = {
    select: () => ({
      from: () => ({ where: async () => (configured ? [{ code: "24" }] : []) }),
    }),
    insert: () => ({ values }),
    delete: (table: unknown) => ({
      where: async () => void deleted.push(table),
    }),
    transaction: (fn: (tx: unknown) => unknown) => fn(db),
  };
  state.db = db;
  expect(await setOwnPassword(form)).toContain("not been set up");
  expect(values).not.toHaveBeenCalled();
  configured = true;
  expect(await setOwnPassword(form)).toBe("");
  // Google knows whose roll it is, so it counts as approved at once.
  expect(values).toHaveBeenCalledWith({
    roll: "2408001",
    seriesCode: "24",
    fullName: "Arif Hasan",
    passwordHash: expect.any(String),
    approvedBy: "user_1",
  });
  const saved = values.mock.calls[0][0].passwordHash;
  expect(await matchesPassword("abcd", saved)).toBe(true);
  // Whoever used the old password has to sign in again.
  expect(deleted).toEqual([rollSessions, rollAttempts]);
  state.session = null;
  state.db = null;
}, 15000);

function greetingDb(account?: object, attempts = 1, configured = true) {
  const values = vi.fn(() => ({
    onConflictDoUpdate: () => ({ returning: async () => [{ attempts }] }),
  }));
  state.db = {
    select: () => ({
      from: (table: unknown) => ({
        where: async () =>
          table === rollAccounts
            ? account
              ? [account]
              : []
            : configured
              ? [{ code: "24" }]
              : [],
      }),
    }),
    insert: () => ({ values }),
  };
  return values;
}
const pending = { id: "account-1", fullName: "Arif Hasan", approvedBy: null };
const approved = { ...pending, approvedBy: "admin" };
const google = {
  roll: "2408001",
  name: "Tanim Sayad",
  image: "photo",
  id: "u1",
};

it("greets with the Google photo and name, then the approved roll name", async () => {
  const values = greetingDb(approved);
  // Anybody can type a roll, so a photo needs a browser that signed in with it.
  state.clerk.mockResolvedValueOnce(google);
  expect((await lookupRoll("2408001"))?.image).toBeNull();
  state.jar.set("mechowarts-roll-welcome", approved.id);
  state.clerk.mockResolvedValueOnce(google);
  expect(await lookupRoll("2408001")).toEqual({
    next: "password",
    name: "Tanim",
    image: "photo",
  });
  state.jar.clear();
  expect(values).toHaveBeenCalledWith(
    expect.objectContaining({ roll: expect.stringMatching(/^~[0-9a-f]{6}$/) }),
  );
  state.clerk.mockResolvedValueOnce({ ...google, name: "2408001" });
  expect((await lookupRoll("2408001"))?.name).toBe("Arif");
  state.clerk.mockRejectedValueOnce(new Error("offline"));
  expect(await lookupRoll("2408001")).toEqual({
    next: "password",
    name: "Arif",
    image: null,
  });
});
it.each([
  ["Arif", "Arif"],
  ["Arif Hasan", "Arif"],
  ["Md. Arif Hasan", "Arif"],
  [" Md.  Sakib Hassan Chowdhury ", "Sakib"],
])("shortens %j to %s", async (fullName, name) => {
  state.clerk.mockResolvedValueOnce(undefined);
  greetingDb({ ...approved, fullName });
  expect((await lookupRoll("2408001"))?.name).toBe(name);
});
it("knows who is new, who uses Google and whose series is missing", async () => {
  state.clerk.mockResolvedValue(undefined);
  greetingDb();
  expect((await lookupRoll("2408001"))?.next).toBe("register");
  greetingDb(undefined, 1, false);
  expect((await lookupRoll("2408001"))?.next).toBe("closed");
  state.clerk.mockResolvedValueOnce(google);
  greetingDb();
  expect(await lookupRoll("2408001")).toEqual({
    next: "google",
    name: "Tanim",
    image: null,
  });
});
it("shows a pending name only to the browser that registered it", async () => {
  state.clerk.mockResolvedValue(undefined);
  greetingDb(pending);
  expect(await lookupRoll("2408001")).toEqual({
    next: "password",
    name: null,
    image: null,
  });
  state.jar.set("mechowarts-roll-welcome", pending.id);
  const values = greetingDb(pending, 31);
  expect((await lookupRoll("2408001"))?.name).toBe("Arif");
  expect(values).not.toHaveBeenCalled();
  state.jar.clear();
});
it("still says how to sign in past the limit, without names or photos", async () => {
  expect(await lookupRoll("2407001")).toBeNull();
  state.clerk.mockClear();
  greetingDb(approved, 31);
  expect(await lookupRoll("2408001")).toEqual({
    next: "password",
    name: null,
    image: null,
  });
  expect(state.clerk).not.toHaveBeenCalled();
});
