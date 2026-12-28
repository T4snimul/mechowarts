import { and, eq, inArray } from "drizzle-orm";
import { afterEach, expect, it, vi } from "vitest";
import {
  bellNews,
  challenges,
  championships,
  curriculum,
  mockTests,
  notificationStates,
  questions,
} from "@/db/schema";
import { finishMock, startMock } from "@/lib/questions/mock";
import type { Tx } from "@/lib/questions/change";
import { topicsOf } from "@/lib/questions/data";
import { loadMock } from "@/lib/questions/practice";
import {
  callOffChallenge,
  declineChallenge,
  sendChallenge,
  startChallenge,
} from "./actions";
import {
  challengeOptions,
  classmates,
  listChallenges,
  loadChallenge,
} from "./data";
import { headline, MOST_OPEN, subjectOf } from "./rules";
import { settleChallenges } from "./settle";

const state = vi.hoisted(() => ({ db: null as unknown, roll: "", ahead: 0 }));
vi.mock("server-only", () => ({}));
vi.mock("@/db", () => ({ getScheduleDb: () => state.db }));
vi.mock("@/lib/clock", () => ({
  clock: () => new Date(Date.now() + state.ahead),
}));
vi.mock("@/lib/student-directory", () => ({
  studentDirectory: async () => ({
    people: [
      ["2408901", "Arif Hasan"],
      ["2408905", "Rafi Karim"],
      ["2408908", "Oishi Roy"],
      ["2408909", "Nadia Islam"],
      ["2308001", "Somebody Older"],
    ].map(([roll, name]) => ({ roll, name, image: null })),
  }),
}));
const accessOf = (roll: string) =>
  ({
    studentId: "student:" + roll,
    ownSeries: roll.slice(0, 2),
    contentSeries: [],
    isAdmin: false,
  }) as never;
vi.mock("@/lib/schedule/access", () => ({
  getScheduleAccess: async () => accessOf(state.roll),
}));
afterEach(() => void (state.ahead = 0));

const MINUTE = 60_000;
const [arif, rafi, oishi, nadia] = ["2408901", "2408905", "2408908", "2408909"];
/** Does something as one student. */
const as = <T>(roll: string, run: () => Promise<T>) => {
  state.roll = roll;
  return run();
};
const see = (roll: string, id: string) => loadChallenge(accessOf(roll), id);

it("asks for one to five classmates and a size it knows", async () => {
  const input = { course: "EEE 2217", topics: [], count: 10 };
  for (const wrong of [
    { ...input, rolls: [] },
    { ...input, rolls: Array(6).fill(rafi) },
    { ...input, count: 7, rolls: [rafi] },
  ])
    expect(await as(arif, () => sendChallenge(wrong as never))).toMatchObject({
      ok: false,
    });
});

/** Runs with the real tables, and takes everything back. */
async function inDatabase(run: (tx: Tx, course: string) => Promise<void>) {
  const { getScheduleDb } =
    await vi.importActual<typeof import("@/db")>("@/db");
  const rollback = new Error("rollback");
  await expect(
    getScheduleDb().transaction(async (tx) => {
      state.db = tx;
      // Nothing that is there already may get in the way.
      await tx.delete(challenges);
      await tx.delete(championships);
      await tx.delete(mockTests);
      const [{ course }] = await tx
        .select({ course: curriculum.code })
        .from(curriculum)
        .where(and(eq(curriculum.level, "2-2"), eq(curriculum.type, "theory")))
        .limit(1);
      await tx.insert(questions).values(
        Array.from({ length: 12 }, (_, i) => ({
          courseCode: course,
          kind: "choice" as const,
          body: "Made up question " + i,
          choices: ["Red", "Green", "Blue", "White"],
          answerIndex: i % 4,
          explanation: "Because.",
          askedIn: [],
          writtenBy: arif,
        })),
      );
      await run(tx, course);
      throw rollback;
    }),
  ).rejects.toBe(rollback);
}
/** Finishes a test with this many right answers, and the rest left empty. */
async function answer(tx: Tx, test: string, right: number) {
  const [{ items, roll }] = await tx
    .select()
    .from(mockTests)
    .where(eq(mockTests.id, test));
  const keys = await tx
    .select()
    .from(questions)
    .where(
      inArray(
        questions.id,
        items.map(({ id }) => id),
      ),
    );
  const given = items.slice(0, right).map(({ id }, i): [number, string] => {
    const key = keys.find((question) => question.id === id)!;
    return [
      i + 1,
      String(key.kind === "choice" ? key.answerIndex : key.answerValue),
    ];
  });
  expect(await as(roll, () => finishMock(test, given))).toMatchObject({
    ok: true,
  });
}
const send = async (course: string, rolls: string[], count = 5) => {
  const made = await as(arif, () =>
    sendChallenge({ course, topics: [], count, rolls }),
  );
  if (!made.data) throw new Error(made.error);
  return made.data.id;
};
const start = async (roll: string, id: string) =>
  (await as(roll, () => startChallenge(id))).data!.test;
const newsOf = (tx: Tx, id: string) =>
  tx
    .select({ id: bellNews.id, roll: bellNews.roll, title: bellNews.title })
    .from(bellNews)
    .where(eq(bellNews.subject, subjectOf(id)))
    .orderBy(bellNews.roll);

// Need a database: CHALLENGE_DB_TEST=1 DATABASE_URL=... They change nothing.
const withDatabase = it.runIf(process.env.CHALLENGE_DB_TEST);

withDatabase("offers the courses with enough short questions, by topic", () =>
  inDatabase(async (tx, course) => {
    const offer = async () => {
      const { courses, classmates } = await challengeOptions(accessOf(arif));
      expect(classmates).toHaveLength(3);
      return courses.find(({ code }) => code === course);
    };
    const before = (await offer())!;
    expect(before.count).toBeGreaterThanOrEqual(12);
    const [{ syllabus }] = await tx
      .select({ syllabus: curriculum.syllabus })
      .from(curriculum)
      .where(eq(curriculum.code, course));
    const [topic] = topicsOf({ syllabus });
    const own = and(
      eq(questions.courseCode, course),
      eq(questions.writtenBy, arif),
    );
    const had =
      before.topics.find(({ name }) => name === topic.text)?.count ?? 0;
    await tx.update(questions).set({ topicKey: topic.key }).where(own);
    expect((await offer())!.topics).toContainEqual({
      name: topic.text,
      count: had + 12,
    });
    // Written and retired ones don't count, and four are too few to offer.
    const rest = await tx
      .select({ id: questions.id })
      .from(questions)
      .where(eq(questions.courseCode, course));
    await tx
      .update(questions)
      .set({ state: "retired" })
      .where(
        inArray(
          questions.id,
          rest.slice(4).map(({ id }) => id),
        ),
      );
    expect(await offer()).toBeUndefined();
  }),
);

withDatabase("plays a challenge from the invitation to the result", () =>
  inDatabase(async (tx, course) => {
    expect((await classmates(accessOf(arif))).map(({ roll }) => roll)).toEqual([
      rafi,
      oishi,
      nadia,
    ]);
    expect(
      await as(arif, () =>
        sendChallenge({ course, topics: [], count: 5, rolls: ["2308001"] }),
      ),
    ).toMatchObject({ error: expect.stringContaining("of your series") });

    const id = await send(course, [rafi, oishi]);
    expect(await newsOf(tx, id)).toMatchObject([
      { roll: rafi, title: "Arif Hasan challenges you" },
      { roll: oishi, title: "Arif Hasan challenges you" },
    ]);
    expect(await see(rafi, id)).toMatchObject({
      state: "waiting",
      byMe: false,
      count: 5,
    });
    // Nobody else can open it, start it or say no to it.
    expect(await see(nadia, id)).toBeNull();
    expect(await listChallenges(accessOf(nadia))).toEqual([]);
    const gone = { error: "That challenge is not there any more." };
    expect(await as(nadia, () => startChallenge(id))).toMatchObject(gone);
    expect(await as(nadia, () => declineChallenge(id))).toMatchObject(gone);
    expect(await as(nadia, () => callOffChallenge(id))).toMatchObject(gone);

    const first = await start(arif, id);
    expect(await start(arif, id)).toBe(first);
    expect(
      await as(arif, () =>
        startMock({ kind: "quick", course, count: 10, topics: [] }),
      ),
    ).toMatchObject({
      error: expect.stringContaining("already taking a test"),
    });
    await answer(tx, first, 4);
    expect(headline((await see(arif, id))!)).toBe(
      "Waiting for Oishi Roy and Rafi Karim",
    );

    const second = await start(rafi, id);
    const items = async (test: string) =>
      (
        await tx.select().from(mockTests).where(eq(mockTests.id, test))
      )[0].items.map((item) => item.id);
    expect(await items(second)).toEqual(await items(first));
    expect((await see(rafi, id))!.players.map(({ marks }) => marks)).toEqual([
      null,
      null,
      null,
    ]);
    expect(await as(arif, () => callOffChallenge(id))).toMatchObject({
      error: "Somebody has started already.",
    });
    await answer(tx, second, 2);
    expect(
      (await see(rafi, id))!.players.map(({ roll, marks }) => [roll, marks]),
    ).toEqual([
      [arif, 4],
      [rafi, 2],
      [oishi, null],
    ]);
    expect((await loadMock(accessOf(rafi), second))?.challenge).toBe(id);

    expect(await as(oishi, () => declineChallenge(id))).toMatchObject({
      ok: true,
    });
    expect(await newsOf(tx, id)).toMatchObject([
      { roll: arif, title: "You won" },
      { roll: rafi, title: "Arif Hasan won" },
    ]);
    expect(await as(oishi, () => startChallenge(id))).toMatchObject({
      error: "This challenge is over.",
    });
    // Looking again tells nobody a second time.
    await settleChallenges(arif);
    expect(await newsOf(tx, id)).toHaveLength(2);
  }),
);

withDatabase(
  "ends by itself when somebody never plays or never comes back",
  () =>
    inDatabase(async (tx, course) => {
      const never = await send(course, [rafi]);
      const left = await send(course, [oishi]);
      await answer(tx, await start(arif, never), 3);
      await answer(tx, await start(arif, left), 3);
      // Oishi starts and closes the page.
      await start(oishi, left);
      state.ahead = 10 * MINUTE;
      expect(headline((await see(arif, left))!)).toBe("You won");
      const [seen] = await tx
        .select()
        .from(notificationStates)
        .where(eq(notificationStates.roll, arif))
        .then((rows) =>
          newsOf(tx, left).then((news) =>
            rows.filter(({ key }) =>
              news.some(({ id }) => key === "news:" + id),
            ),
          ),
        );
      expect(seen).toBeTruthy();

      state.ahead = 4 * 24 * 60 * MINUTE;
      expect(await as(rafi, () => startChallenge(never))).toMatchObject({
        error: "This challenge is over.",
      });
      await settleChallenges(arif);
      expect(await newsOf(tx, never)).toMatchObject([
        { roll: arif, title: "Rafi Karim did not play" },
      ]);
    }),
);

withDatabase("can be called off, and only so many are open at once", () =>
  inDatabase(async (tx, course) => {
    const ids: string[] = [];
    for (let i = 0; i < MOST_OPEN; i++) ids.push(await send(course, [rafi]));
    expect(
      await as(arif, () =>
        sendChallenge({ course, topics: [], count: 5, rolls: [rafi] }),
      ),
    ).toMatchObject({ error: expect.stringContaining("challenges open") });
    expect(await as(rafi, () => callOffChallenge(ids[0]))).toMatchObject({
      error: "Only the one who sent it can do that.",
    });
    const test = await start(arif, ids[0]);
    expect(await as(arif, () => callOffChallenge(ids[0]))).toMatchObject({
      ok: true,
    });
    expect(await see(rafi, ids[0])).toBeNull();
    expect(await newsOf(tx, ids[0])).toEqual([]);
    // The test of whoever sent it is an ordinary one now.
    expect(await loadMock(accessOf(arif), test)).toMatchObject({
      challenge: null,
    });
    await send(course, [rafi]);
  }),
);

withDatabase("tells no marks while a championship covers the course", () =>
  inDatabase(async (tx, course) => {
    const id = await send(course, [rafi]);
    await answer(tx, await start(arif, id), 4);
    const now = Date.now();
    await tx.insert(championships).values({
      seriesCode: "24",
      level: "2-2",
      day: "2026-12-25",
      opensAt: new Date(now - MINUTE),
      closesAt: new Date(now + 60 * MINUTE),
      covers: [{ course, topics: [] }],
    });
    await answer(tx, await start(rafi, id), 2);
    const during = (await see(rafi, id))!;
    expect(headline(during)).toBe("The marks come at 10 PM");
    expect(during.players.map(({ marks }) => marks)).toEqual([null, null]);
    expect((await newsOf(tx, id)).map(({ roll }) => roll)).toEqual([]);

    state.ahead = 61 * MINUTE;
    await settleChallenges(rafi);
    expect(await newsOf(tx, id)).toMatchObject([
      { roll: arif, title: "You won" },
      { roll: rafi, title: "Arif Hasan won" },
    ]);
  }),
);
