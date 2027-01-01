import { beforeEach, expect, it, vi } from "vitest";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { getSemesterOptions, loadSemesterData } from "@/lib/schedule/queries";
import { studentDirectory } from "@/lib/student-directory";
import { goToIndex } from "./data";

vi.mock("server-only", () => ({}));
// Writes the real SQL, and finds nothing.
vi.mock("@/db", async () => {
  const { drizzle } = await import("drizzle-orm/pg-proxy");
  const db = drizzle(async () => ({ rows: [] }));
  return { getScheduleDb: () => db };
});
vi.mock("@/lib/schedule/queries", () => ({
  getSemesterOptions: vi.fn(),
  loadSemesterData: vi.fn(),
  semesterCourseIds: () => ["c1"],
}));
vi.mock("@/lib/student-directory", () => ({ studentDirectory: vi.fn() }));
vi.mock("@/lib/friends/data", () => ({
  chatContacts: async (_me: string, _series: string, all: { roll: string }[]) =>
    all.map(({ roll }) => roll).filter((roll) => roll.startsWith("24")),
}));
vi.mock("@/lib/student-profile-data", () => ({ getStaffRows: async () => [] }));

const access = {
  studentId: "student:2408001",
  ownSeries: "24",
  ownGroup: "first",
  ownSeriesConfigured: true,
} as ScheduleAccess;
const course = {
  id: "c1",
  code: "EEE 2297",
  title: "Control Systems",
  type: "theory",
  chapters: [{ title: "Stability", topics: [{ key: "k1", text: "Routh." }] }],
  teachers: [
    {
      id: "t1",
      courseId: "c1",
      teacherName: "Nabila Kabir",
      shortName: "NK",
      slides: [
        {
          id: "s1",
          title: "Lecture 4",
          driveUrl: "https://drive.google.com/file/d/abcdefghijklmnop/view",
          topicKeys: ["k1"],
        },
      ],
    },
  ],
};
beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(getSemesterOptions).mockResolvedValue([
    { id: "s", state: "active", level: "2-2" },
  ] as never);
  vi.mocked(loadSemesterData).mockResolvedValue({
    semester: { routinePublishedAt: null },
    courses: [course],
    weeklyMeetings: [],
    calendarChanges: [],
    classTests: [],
    finalExams: [],
    submissions: [],
    results: [],
  } as never);
  vi.mocked(studentDirectory).mockResolvedValue({
    people: [
      { roll: "2408031", name: "Rafi Karim", image: null },
      { roll: "2308031", name: "Somebody Else", image: null },
    ],
    incomplete: false,
  });
});

it("has the lessons, topics, slides and teachers of the student's courses", async () => {
  const { courses, found } = await goToIndex(access);
  expect(courses).toEqual([
    { id: "c1", code: "EEE 2297", title: "Control Systems", type: "theory" },
  ]);
  const lessons = found.filter(({ kind }) => kind === "lesson");
  expect(lessons.length).toBeGreaterThan(200);
  // Their own first. The address of another one names its semester.
  const own = lessons.filter(({ other }) => !other);
  expect(own.length).toBeGreaterThan(5);
  expect(lessons.slice(0, own.length)).toEqual(own);
  for (const one of lessons)
    expect("href" in one && one.href.includes("&level=")).toBe(!!one.other);
  expect(found).toContainEqual(
    expect.objectContaining({
      title: "Routh",
      href: "/dashboard/theories?course=EEE%202297&topic=k1",
    }),
  );
  expect(found.find(({ title }) => title === "Lecture 4")).toMatchObject({
    url: "https://drive.google.com/file/d/abcdefghijklmnop/preview",
    words: "EEE 2297 Routh",
  });
  expect(found.find(({ title }) => title === "Nabila Kabir")?.detail).toBe(
    "Teaches EEE 2297",
  );
});

it("only names students whom Chat lists, with the pictures of this viewer", async () => {
  const { found } = await goToIndex(access);
  const names = found.map(({ title }) => title);
  expect(names).toContain("Rafi Karim");
  expect(names).not.toContain("Somebody Else");
  expect(studentDirectory).toHaveBeenCalledWith("2408001");
});

it("still has the lessons between semesters, and when people can't load", async () => {
  const said = vi.spyOn(console, "error").mockImplementation(() => {});
  vi.mocked(getSemesterOptions).mockResolvedValue([]);
  vi.mocked(studentDirectory).mockRejectedValue(new Error("away"));
  const { courses, next, found } = await goToIndex(access);
  expect([courses, next]).toEqual([[], []]);
  expect(loadSemesterData).not.toHaveBeenCalled();
  expect(found.some(({ kind }) => kind === "lesson")).toBe(true);
  expect(said).toHaveBeenCalled();
  said.mockRestore();
  // It is asked for at every opening, so it has to stay small.
  expect(JSON.stringify(found).length).toBeLessThan(400_000);
});
