// @vitest-environment jsdom
import { prerender } from "react-dom/static";
import { expect, it, vi } from "vitest";
import type { CourseQuestions } from "@/lib/questions/practice";
import { splitSyllabus } from "@/lib/schedule/syllabus";
import QuestionsPage from "./page";

const { mocked } = vi.hoisted(() => ({
  mocked: { questions: null as unknown, shown: [] as string[][] },
}));
vi.mock("server-only", () => ({}));
vi.mock("@/db", () => ({ getScheduleDb: vi.fn() }));
vi.mock("next/navigation", () => ({
  redirect: vi.fn(),
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("@/lib/student-session", () => ({ requireStudent: vi.fn() }));
vi.mock("@/lib/student-directory", () => ({}));
vi.mock("@/lib/schedule/access", () => ({
  getScheduleAccess: () => ({ ownSeries: "24", studentId: "student:2408001" }),
}));
vi.mock("@/lib/questions/mock", () => ({}));
vi.mock("@/lib/questions/community", () => ({}));
vi.mock("@/lib/challenges/actions", () => ({}));
vi.mock("@/lib/challenges/data", () => ({ listChallenges: () => [] }));
vi.mock("@/lib/questions/practice", async (load) => ({
  ...(await load<typeof import("@/lib/questions/practice")>()),
  runningMock: () => null,
  countMistakes: () => 0,
  practiceCourses: () => [
    { code: "X 1", title: "Drives", type: "theory", level: "2-2", count: 4 },
  ],
  courseQuestions: () => mocked.questions,
  loadQuestions: (_: unknown, ids: string[]) => {
    mocked.shown.push(ids);
    return ids.map((id) => ({ id, topicKey: null }));
  },
}));
vi.mock("./question-card", () => ({
  default: ({
    question,
    next,
  }: {
    question: { id: string };
    next?: string;
  }) => <a href={next}>Card {question.id}</a>,
}));

const chapters = splitSyllabus("Motors: slip, starting. Drives: braking.");
const topics = chapters.flatMap(({ title, topics }) =>
  topics.map(({ key, text }) => ({ key, text, chapter: title })),
);
const row = (
  id: string,
  topic: number,
  exam: "final" | "ct",
  year: number,
) => ({
  id,
  kind: "written" as const,
  topicKey: topics[topic].key,
  papers: [{ year, exam, part: "1" }],
  right: null,
  triedAt: null,
  saved: null,
  savedAt: null,
});
mocked.questions = {
  hasLockedQuestions: false,
  title: "Drives",
  course: { code: "X 1", type: "theory", level: "2-2" },
  chapters,
  topics,
  rows: [
    row("a", 0, "final", 2023),
    row("b", 0, "ct", 2023),
    row("c", 1, "final", 2022),
    row("d", 2, "ct", 2022),
  ],
} satisfies CourseQuestions;

async function open(params: Record<string, string>) {
  mocked.shown.length = 0;
  const { prelude } = await prerender(
    <QuestionsPage
      searchParams={Promise.resolve({ course: "X 1", ...params })}
    />,
  );
  const page = document.createElement("div");
  page.innerHTML = await new Response(prelude).text();
  // What streams in later stands in a template until a script moves it.
  const links = [...page.querySelectorAll("a")];
  return {
    title: page.querySelector("h1")?.textContent,
    text: page.textContent,
    href: (name: string) => {
      const link = links.find((one) => one.textContent?.trim() === name);
      const url = new URL(link!.getAttribute("href")!, "http://x");
      return [url.pathname, Object.fromEntries(url.searchParams)];
    },
    names: links.map((one) => one.textContent?.trim()),
  };
}
const topic = topics[0].key.slice(0, 8) + "-0";
const BANK = "/dashboard/questions";

it("practises every semester final of a course together", async () => {
  const page = await open({ exam: "final", n: "1" });
  expect(page.title).toBe("All semester finals");
  expect(page.text).toContain("1 of 2");
  expect(mocked.shown).toEqual([["a"]]);
  expect(page.href("Card a")).toEqual([
    BANK,
    { course: "X 1", exam: "final", n: "2" },
  ]);
  expect(page.href("Drives")).toEqual([BANK, { course: "X 1", view: "final" }]);
});

it("narrows a topic to one kind of exam, and says so", async () => {
  const all = await open({ topic, n: "1" });
  expect(all.text).toContain("1 of 2");
  const tests = await open({ topic, exam: "ct", n: "1" });
  expect(tests.title).toBe("Slip");
  expect(tests.text).toContain("1 of 1");
  expect(tests.text).toContain("Class tests only");
  expect(mocked.shown).toEqual([["b"]]);
  // This topic was in no class test, so nothing is left out.
  const other = await open({
    topic: topics[1].key.slice(0, 8) + "-0",
    exam: "ct",
  });
  expect(other.text).not.toContain("Class tests only");
  expect(mocked.shown).toEqual([["c"]]);
});

it("goes back to the page of the course when it was opened there", async () => {
  const COURSE = "/dashboard/theories";
  const at = { course: "X 1", level: "2-2", tab: "questions" };
  const one = await open({ topic, n: "1", from: "course" });
  expect(one.href("Drives")).toEqual([COURSE, at]);
  expect(one.href("Card a")[1]).toMatchObject({ from: "course", n: "2" });
  const paper = await open({ paper: "ct2023", n: "1", from: "course" });
  expect(paper.title).toBe("Class tests 2023");
  expect(paper.href("Drives")).toEqual([COURSE, { ...at, asked: "ct" }]);
});

it("has a view for each kind of exam, and still opens the old address", async () => {
  const topicsView = await open({});
  expect(topicsView.names).toContain("Semester finals");
  expect(topicsView.names).toContain("Class tests");
  expect(topicsView.text).toContain("Motors");
  for (const view of ["final", "papers"]) {
    const page = await open({ view });
    expect(page.text).toContain("Semester final 2023");
    expect(page.text).toContain("All semester finals");
    expect(page.text).not.toContain("Class tests 2023");
  }
  expect((await open({ view: "ct" })).text).toContain("Class tests 2022");
});

it("has nothing to open for an exam that is not one", async () => {
  expect((await open({ exam: "quiz" })).title).toBe("4 questions to practise");
});
