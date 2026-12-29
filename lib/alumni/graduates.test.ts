import { beforeEach, expect, it, vi } from "vitest";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { removeWorkplace, saveWorkplace, setGraduated } from "./actions";
import { loadGraduates } from "./data";
import { searchPlaces } from "./places";

const state = vi.hoisted(() => ({
  access: {} as Record<string, unknown>,
  rows: [] as Record<string, unknown>[],
  fields: [] as Record<string, unknown>[],
  people: [] as { roll: string; name: string; image: null }[],
  placed: {} as Record<string, string>,
  values: vi.fn(),
  set: vi.fn(),
  remove: vi.fn(),
}));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/schedule/access", () => ({
  getScheduleAccess: async () => state.access,
  noAccessReason: async () => "",
}));
vi.mock("@/lib/schedule/admin-data", () => ({
  seriesOfStudents: async () => (roll: string) =>
    state.placed[roll] ?? roll.slice(0, 2),
}));
vi.mock("@/lib/badges/shown", () => ({
  shownBadges: async () => new Map([["2108004", ["supporter"]]]),
}));
vi.mock("@/lib/student-directory", () => ({
  studentDirectory: async () => ({ people: state.people, incomplete: false }),
}));
vi.mock("@/lib/student-profile-data", () => ({
  directoryRows: async () => state.fields,
}));
vi.mock("@/db", () => ({
  getScheduleDb: () => ({
    select: () => ({
      from: () =>
        Object.assign(Promise.resolve(state.rows), {
          where: async () => state.rows,
        }),
    }),
    insert: () => ({
      values: (values: unknown) => ({
        onConflictDoUpdate: async () => state.values(values),
      }),
    }),
    update: () => ({
      set: (values: unknown) => ({
        where: () => ({
          returning: async () => {
            state.set(values);
            return [{ code: "21" }];
          },
        }),
      }),
    }),
    delete: () => ({ where: state.remove }),
  }),
}));

const student = {
  studentId: "student:2108001",
  isAdmin: false,
  graduatedSeries: ["21"],
};
const work = {
  company: "Walton",
  job: "Design engineer",
  city: "Gazipur",
  country: "Bangladesh",
  lat: 24,
  lng: 90.42,
};
const person = (roll: string, name: string) => ({ roll, name, image: null });
const dhaka = searchPlaces("dhaka")[0];
beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("GUEST_DEMO", "");
  state.access = student;
  state.rows = [];
  state.fields = [];
  state.placed = {};
  state.people = [person("2108001", "Arif"), person("2408001", "Mim")];
});

it("lets a graduate put their own workplace on the map", async () => {
  const saved = await saveWorkplace({
    company: " Walton ",
    job: "",
    place: dhaka.key,
  });
  expect(saved).toMatchObject({ ok: true });
  expect(state.values).toHaveBeenCalledWith(
    expect.objectContaining({
      roll: "2108001",
      name: "Arif",
      company: "Walton",
      city: "Dhaka",
      country: "Bangladesh",
      lat: dhaka.lat,
    }),
  );
});

it("keeps the saved city when only the job changes", async () => {
  expect((await saveWorkplace({ company: "Walton" })).error).toMatch(/city/);
  state.rows = [work];
  expect(
    await saveWorkplace({ company: "Walton", job: "Manager" }),
  ).toMatchObject({ ok: true });
  expect(state.values).toHaveBeenCalledWith(
    expect.objectContaining({ city: "Gazipur", job: "Manager" }),
  );
  // A made up place is not taken, also when there is one already.
  expect(
    (await saveWorkplace({ company: "Walton", place: "Mars\t\tXX\t0\t0" }))
      .error,
  ).toMatch(/city/);
});

it("is closed to students who study, to others and to guests", async () => {
  const input = { company: "Walton", place: dhaka.key };
  expect((await saveWorkplace({ ...input, roll: "2108002" })).error).toMatch(
    /your own/,
  );
  expect((await removeWorkplace({ roll: "2108002" })).error).toMatch(
    /your own/,
  );
  // They took a re-add and study with a series that has not graduated.
  state.placed = { "2108001": "24" };
  expect((await saveWorkplace(input)).error).toMatch(/24 Series has not/);
  expect((await setGraduated({ code: "24", graduated: true })).ok).toBe(false);
  state.placed = {};
  vi.stubEnv("GUEST_DEMO", "on");
  vi.stubEnv("CLERK_SECRET_KEY", "");
  expect((await saveWorkplace(input)).error).toMatch(/Guests/);
  expect((await removeWorkplace({})).error).toMatch(/Guests/);
  expect(state.values).not.toHaveBeenCalled();
  expect(state.remove).not.toHaveBeenCalled();
  expect(state.set).not.toHaveBeenCalled();
});

it("lets the administrator mark a series and add someone without an account", async () => {
  state.access = { ...student, studentId: "student:2408001", isAdmin: true };
  expect(await setGraduated({ code: "21", graduated: true })).toMatchObject({
    ok: true,
  });
  expect(state.set).toHaveBeenCalledWith(
    expect.objectContaining({ graduated: true }),
  );
  const input = { company: "Bosch", place: dhaka.key, roll: "2108009" };
  expect((await saveWorkplace(input)).error).toMatch(/their name/);
  expect((await saveWorkplace({ ...input, roll: "21" })).error).toMatch(
    /seven digit/,
  );
  expect(await saveWorkplace({ ...input, name: "Lamia" })).toMatchObject({
    ok: true,
  });
  expect(state.values).toHaveBeenCalledWith(
    expect.objectContaining({
      roll: "2108009",
      name: "Lamia",
      savedBy: "2408001",
    }),
  );
});

it("shows only graduates who chose to be seen", async () => {
  state.people = [
    person("2108001", "Me"),
    person("2108002", "Private"),
    person("2108003", "Shares"),
    person("2108004", "On the map"),
    person("2108005", "Studies again"),
    person("2408001", "Student"),
    person("2408002", "Graduated with 21"),
  ];
  state.placed = { "2108005": "24", "2408002": "21" };
  const field = { roll: "2108003", visibility: "public" };
  state.fields = [
    { ...field, fieldKey: "profile", value: null },
    { ...field, fieldKey: "hometown", value: "Bogura" },
  ];
  state.rows = ["2108004", "2108005", "2108007", "2408002"].map((roll) => ({
    roll,
    name: "Written down",
    ...work,
  }));
  const load = (graduatedSeries: string[]) =>
    loadGraduates(
      { ...student, graduatedSeries } as unknown as ScheduleAccess,
      "2108001",
    );
  const { graduates } = await load(["21"]);
  expect(graduates.map(({ name }) => name)).toEqual([
    "Graduated with 21",
    "Me",
    "On the map",
    "Shares",
    "Written down",
  ]);
  const [other, , map, shares, written] = graduates;
  expect(other).toMatchObject({ series: "21", work });
  expect(map).toMatchObject({ account: true, work, fields: [] });
  expect(shares).toMatchObject({ work: null, fields: [{ value: "Bogura" }] });
  expect(written).toMatchObject({ roll: "2108007", account: false });
  expect((await load([])).graduates).toEqual([]);
});
