import Form from "next/form";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, Search as SearchIcon } from "lucide-react";
import SendChallenge from "@/components/challenges/send-challenge";
import EmptyNote from "@/components/shared/empty-note";
import ListRow, { ListSection } from "@/components/shared/list-row";
import PageHeader from "@/components/shared/page-header";
import ProgressTrack from "@/components/shared/progress-track";
import ViewLinks from "@/components/shared/view-links";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  examName,
  FIX_XP,
  MOST_READ,
  QUESTIONS,
  questionsHref,
  REPORT_XP,
  testHref,
} from "@/lib/questions/marking";
import { finishMock } from "@/lib/questions/mock";
import {
  countMistakes,
  courseQuestions,
  inPaper,
  isQuick,
  listMocks,
  loadMistakes,
  loadMock,
  loadQuestion,
  loadQuestions,
  paperId,
  papersOf,
  pickRows,
  practiceCourses,
  runningMock,
  searchQuestions,
  topicId,
  type MockRow,
} from "@/lib/questions/practice";
import { listChallenges, loadChallenge } from "@/lib/challenges/data";
import { challengeHref } from "@/lib/challenges/rules";
import { lessonsOf } from "@/lib/lessons/lessons";
import { counted } from "@/lib/schedule/names";
import { getScheduleAccess, type ScheduleAccess } from "@/lib/schedule/access";
import { formatShortDate, todayInDhaka } from "@/lib/schedule/dates";
import { requireStudent } from "@/lib/student-session";
import { cn } from "@/lib/utils";
import Challenge, {
  ChallengeList,
  Invitations,
  isTurn,
  Players,
} from "./challenge";
import CoursePicker from "./course-picker";
import Gist from "./gist";
import { LearnFrom, lessonCounts, lessonsHref } from "./lessons";
import MistakeList from "./mistakes";
import Options from "./options";
import PickTopics from "./pick-topics";
import QuestionCard, { RetiredQuestion } from "./question-card";
import ReadList from "./read-list";
import RunningTest from "./running-test";
import StartTest from "./start-test";
import TestPaper from "./test-paper";
import TestResult from "./test-result";

export const metadata = { title: "Question bank" };

type Params = {
  course?: string;
  view?: string;
  topic?: string;
  paper?: string;
  /** Which one, when they come one at a time. */
  n?: string;
  /** Which page, when all of them are read under each other. */
  read?: string;
  kind?: string;
  /** When a list was opened that gets shorter while it is worked on. */
  since?: string;
  q?: string;
  question?: string;
  test?: string;
  challenge?: string;
};

export default async function QuestionsPage({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  await requireStudent();
  const [access, params] = await Promise.all([
    getScheduleAccess(),
    searchParams,
  ]);
  if (!access) return null;
  const running = params.test ? null : await runningMock(access);
  return (
    <div className="mx-auto flex max-w-[70rem] flex-col gap-8">
      {running && <RunningTest key={running.id} {...running} />}
      {params.test ? (
        <Test access={access} id={params.test} />
      ) : params.challenge ? (
        <OneChallenge access={access} id={params.challenge} />
      ) : params.question ? (
        <OneQuestion access={access} id={params.question} />
      ) : params.q?.trim() ? (
        <Found
          access={access}
          course={params.course}
          text={params.q.trim().slice(0, 80)}
        />
      ) : params.topic || params.paper || lists[params.view ?? ""] ? (
        <Practice access={access} params={params} />
      ) : (
        <Bank access={access} params={params} />
      )}
    </div>
  );
}

/** Lists that are not a topic or a paper. */
const lists: Record<string, string | undefined> = {
  all: "All questions",
  wrong: "Questions to try again",
  saved: "Saved questions",
};

/** Lists under Yours, each a page of its own. */
const own = {
  tests: "My tests",
  challenges: "Challenges",
  reported: "Reported mistakes",
};
const isOwn = (view = ""): view is keyof typeof own => Object.hasOwn(own, view);

function Back({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="text-action flex min-h-11 items-center gap-2 self-start text-base hover:underline"
    >
      <ArrowLeft aria-hidden className="size-5" /> {children}
    </Link>
  );
}

const Gone = () => (
  <EmptyNote
    level="h1"
    title="There is nothing to open here"
    action={
      <Button asChild>
        <Link href={questionsHref({})}>See your questions</Link>
      </Button>
    }
  >
    It is from another semester, or it was taken out of the question bank.
  </EmptyNote>
);

async function Test({ access, id }: { access: ScheduleAccess; id: string }) {
  let test = await loadMock(access, id);
  if (test?.unmarked) {
    await finishMock(id);
    test = await loadMock(access, id);
  }
  if (!test) return <Gone />;
  if (!test.over) return <TestPaper key={id} test={test} />;
  const challenge =
    test.challenge && (await loadChallenge(access, test.challenge));
  return (
    <>
      {challenge ? (
        <Back href={challengeHref(challenge.id)}>The challenge</Back>
      ) : (
        <Back href={questionsHref({ course: test.courseCode, view: "tests" })}>
          My tests
        </Back>
      )}
      <TestResult test={test}>
        {challenge && <Players view={challenge} />}
      </TestResult>
    </>
  );
}

async function OneChallenge({
  access,
  id,
}: {
  access: ScheduleAccess;
  id: string;
}) {
  const view = await loadChallenge(access, id);
  if (!view)
    return (
      <EmptyNote
        level="h1"
        title="This challenge is not here"
        action={
          <Button asChild>
            <Link href={questionsHref({ view: "challenges" })}>
              See your challenges
            </Link>
          </Button>
        }
      >
        It was called off, or it is between other students.
      </EmptyNote>
    );
  return (
    <>
      <Back
        href={questionsHref({ course: view.course.code, view: "challenges" })}
      >
        Challenges
      </Back>
      <Challenge view={view} now={openedNow()} />
    </>
  );
}

async function OneQuestion({
  access,
  id,
}: {
  access: ScheduleAccess;
  id: string;
}) {
  const [question, courses] = await Promise.all([
    loadQuestion(access, id),
    practiceCourses(access),
  ]);
  if (!question) return <Gone />;
  if (question.retired)
    return (
      <>
        <EmptyNote
          level="h1"
          title="This question was taken out of the bank"
          action={
            <Button asChild>
              <Link href={questionsHref({})}>See your questions</Link>
            </Button>
          }
        >
          Nobody practises it any more, so you can’t answer or report it.
        </EmptyNote>
        <RetiredQuestion question={question} />
      </>
    );
  return (
    <>
      {/* Whoever looks after a course opens its questions from any semester. */}
      {courses.some(({ code }) => code === question.course.code) ? (
        <Back href={questionsHref({ course: question.course.code })}>
          {question.course.title}
        </Back>
      ) : (
        <Back href={questionsHref({})}>Question bank</Back>
      )}
      <h1 className="sr-only">Question</h1>
      <QuestionCard key={id} question={question} alone />
    </>
  );
}

/** One question after another, or all of them to read. */
async function Practice({
  access,
  params: { course = "", topic, paper, view, n, read, kind, since },
}: {
  access: ScheduleAccess;
  params: Params;
}) {
  const {
    title,
    topics,
    rows,
    chapters,
    course: about,
  } = await courseQuestions(access, course);
  if (!rows.length) return <Gone />;
  const offered = partsOf(topics, rows);
  const ids = topic?.split(",") ?? [];
  const chosen = offered.filter(({ id }) => ids.includes(id));
  const every = pickRows(rows, topics, {
    topic,
    paper,
    view,
    since: Number(since ?? NaN),
  });
  const quick = every.filter(isQuick);
  const written = every.filter((row) => !isQuick(row));
  // A kind that isn't there shows all of them.
  const only =
    kind === "quick" && quick.length
      ? kind
      : kind === "written" && written.length
        ? kind
        : undefined;
  const list = only === "quick" ? quick : only ? written : every;
  if (!list.length)
    return topic || paper || view === "all" ? (
      <Gone />
    ) : (
      <EmptyNote
        level="h1"
        title={
          view === "saved" ? "Nothing saved here" : "Nothing left to try again"
        }
        action={
          <Button asChild>
            <Link href={questionsHref({ course })}>{title}</Link>
          </Button>
        }
      >
        {view === "saved"
          ? "Save a question from its page, and it waits for you here."
          : "Questions you get wrong wait for you here."}
      </EmptyNote>
    );
  const here = (more: Record<string, string | number | undefined>) =>
    questionsHref({ course, topic, paper, view, since, kind: only, ...more });
  const step = (to: number) => here({ n: to + 1 });
  const whole = (value: string | undefined, most: number) =>
    Math.min(most, Math.max(1, Math.trunc(Number(value)) || 1)) - 1;
  const pages = Math.ceil(list.length / MOST_READ);
  const page = whole(read, pages);
  // Without a number it goes on at the first new question.
  const at = whole(n ?? String(goOn(list)), list.length);
  const from = page * MOST_READ;
  const shown = await loadQuestions(
    access,
    (read ? list.slice(from, from + MOST_READ) : [list[at]]).map(
      ({ id }) => id,
    ),
  );
  if (!shown.length) return <Gone />;
  const source = paper && papersOf(rows).find((p) => paperId(p) === paper);
  const name = source
    ? `${examName(source.exam)} ${source.year}`
    : chosen.length > 1
      ? `Questions on ${chosen.length} topics`
      : (chosen[0]?.name ?? lists[view ?? "all"]!);
  const sorts = [
    { label: "All", count: every.length, value: undefined, name: undefined },
    {
      label: "Quick",
      count: quick.length,
      value: "quick",
      name: "Quick only",
    },
    {
      label: "Written",
      count: written.length,
      value: "written",
      name: "Written only",
    },
  ];
  return (
    <>
      <div className="grid gap-4">
        <div className="flex items-center justify-between gap-4">
          {view === "wrong" || view === "saved" ? (
            <Back href={questionsHref({ course, view: "yours" })}>Yours</Back>
          ) : (
            <Back href={questionsHref({ course, view: paper && "papers" })}>
              {title}
            </Back>
          )}
          <Options
            key={topic}
            only={only && sorts.find(({ value }) => value === only)?.name}
            pick={
              topic
                ? {
                    course,
                    topics: pickable(offered),
                    chosen: chosen.map(({ id }) => id),
                  }
                : undefined
            }
          >
            <ViewLinks
              label="How to go through them"
              links={[
                {
                  label: "One at a time",
                  href: here({ n: read ? from + 1 : at + 1 }),
                  open: !read,
                },
                {
                  label: "Read them all",
                  href: here({
                    read: read ? page + 1 : Math.floor(at / MOST_READ) + 1,
                  }),
                  open: !!read,
                },
              ]}
            />
            {!!quick.length && !!written.length && (
              <ViewLinks
                label="Kind of question"
                links={sorts.map(({ label, count, value }) => ({
                  label: label + " " + count,
                  href: here({
                    kind: value,
                    ...(read ? { read: 1 } : { n: 1 }),
                  }),
                  open: only === value,
                }))}
              />
            )}
          </Options>
        </div>
        <div className="flex items-end justify-between gap-6">
          <div className="grid min-w-0 gap-1">
            <h1 className="text-section wrap-anywhere">{name}</h1>
            {chosen.length > 1 && (
              <p className="text-muted-foreground line-clamp-2 text-sm wrap-anywhere">
                {chosen.map(({ name }) => name).join(" · ")}
              </p>
            )}
          </div>
          {!read && (
            <p className="text-muted-foreground shrink-0 text-base tabular-nums">
              {at + 1} of {list.length}
            </p>
          )}
        </div>
        {!read && <ProgressTrack plain done={at + 1} total={list.length} />}
      </div>
      {read ? (
        <>
          <ReadList
            key={[name, only, page].join()}
            questions={shown}
            first={from + 1}
            total={list.length}
          />
          <Steps
            back={page > 0 && here({ read: page })}
            next={page + 1 < pages && here({ read: page + 2 })}
          />
        </>
      ) : (
        <>
          <QuestionCard
            key={shown[0].id}
            question={shown[0]}
            next={at + 1 < list.length ? step(at + 1) : undefined}
          />
          <Steps
            back={at > 0 && step(at - 1)}
            next={at + 1 < list.length && step(at + 1)}
          />
        </>
      )}
      {about && (
        <LearnFrom
          course={about}
          chapters={chapters}
          // Of the question on the page, or of every topic they read.
          keys={read ? chosen.map(({ key }) => key) : [shown[0].topicKey ?? ""]}
        />
      )}
    </>
  );
}

function Steps({ back, next }: { back: string | false; next: string | false }) {
  if (!back && !next) return null;
  return (
    <nav
      aria-label="Questions"
      className="border-line flex justify-between gap-4 border-t pt-4"
    >
      {back ? (
        <Button asChild variant="ghost">
          <Link href={back}>
            <ArrowLeft aria-hidden /> Previous
          </Link>
        </Button>
      ) : (
        <span />
      )}
      {next && (
        <Button asChild variant="ghost">
          <Link href={next}>
            Next <ArrowRight aria-hidden />
          </Link>
        </Button>
      )}
    </nav>
  );
}

/** It is one button, which grows when it is pressed. */
function SearchBox({ course, text }: { course?: string; text?: string }) {
  return (
    <Form
      action={QUESTIONS}
      role="search"
      className={cn(
        "relative",
        text
          ? "w-full sm:w-72"
          : "w-11 shrink-0 focus-within:w-3/5 has-[[type=search]:not(:placeholder-shown)]:w-3/5 sm:focus-within:w-72 sm:has-[[type=search]:not(:placeholder-shown)]:w-72",
      )}
      data-guide="search-questions"
    >
      {course && <input type="hidden" name="course" value={course} />}
      <SearchIcon
        aria-hidden
        className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
      />
      <Input
        key={text}
        type="search"
        name="q"
        defaultValue={text}
        aria-label="Search all questions"
        placeholder="Search all questions"
        enterKeyHint="search"
        maxLength={80}
        title="Search all questions"
        className={cn(
          "pl-9",
          !text && "not-focus:pr-0 not-focus:placeholder:text-transparent",
        )}
      />
    </Form>
  );
}

async function Found({
  access,
  course = "",
  text,
}: {
  access: ScheduleAccess;
  course?: string;
  text: string;
}) {
  const { found, more } = await searchQuestions(access, text, course);
  return (
    <>
      <div className="grid gap-4">
        <Back href={questionsHref({ course })}>Question bank</Back>
        <h1 className="text-section">
          {found.length
            ? (more ? "The first " : "") + many(found.length)
            : "Nothing found"}
        </h1>
        <SearchBox course={course} text={text} />
      </div>
      {found.length ? (
        <ul className="border-line divide-line divide-y border-y">
          {found.map(({ id, body, course, topic }) => (
            <li
              key={id}
              className="hover:bg-muted relative grid grid-cols-1 gap-1 py-4 lg:px-2"
            >
              <Gist id={id} body={body} />
              <p className="text-muted-foreground text-sm wrap-anywhere">
                {[course, topic].filter(Boolean).join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground max-w-prose text-base">
          Try fewer words, or the name of a topic.
        </p>
      )}
    </>
  );
}

async function Bank({
  access,
  params,
}: {
  access: ScheduleAccess;
  params: Params;
}) {
  const [courses, reported, challenges] = await Promise.all([
    practiceCourses(access),
    countMistakes(access),
    listChallenges(access),
  ]);
  if (!courses.length)
    return (
      <EmptyNote level="h1" title="No questions yet">
        You practise the questions of your own semester. They appear here once
        your semester is set up and someone adds them.
      </EmptyNote>
    );
  const course = params.course
    ? courses.find((c) => c.code === params.course)
    : courses[0];
  if (!course)
    return (
      <EmptyNote
        level="h1"
        title="No questions for this course"
        action={
          <Button asChild>
            <Link href={questionsHref({})}>See your questions</Link>
          </Button>
        }
      >
        You practise the questions of your own semester. This course is not in
        it, or nobody has added questions yet.
      </EmptyNote>
    );
  const { code } = course;
  if (isOwn(params.view))
    return (
      <>
        <Back href={questionsHref({ course: code, view: "yours" })}>Yours</Back>
        <PageHeader
          title={own[params.view]}
          detail={
            params.view === "reported" &&
            `Fix one and you earn ${FIX_XP} XP. Report one and you earn ${REPORT_XP} once it is fixed.`
          }
          actions={
            params.view === "challenges" && <SendChallenge course={code} />
          }
        />
        {params.view === "tests" ? (
          <Tests rows={await listMocks(access)} />
        ) : params.view === "reported" ? (
          <MistakeList course={course} {...await loadMistakes(access)} />
        ) : (
          <ChallengeList views={challenges} />
        )}
      </>
    );
  // The lessons were a view of this page before.
  if (params.view === "lessons") redirect(lessonsHref(course));
  const view = ["papers", "yours"].includes(params.view ?? "")
    ? params.view
    : undefined;
  const [{ topics, rows, chapters }, tests] = await Promise.all([
    courseQuestions(access, code),
    view === "yours" ? listMocks(access) : [],
  ]);
  const papers = papersOf(rows);
  const tried = rows.filter((row) => row.right !== null).length;
  const quick = rows.filter(isQuick).length;
  const wrongs = pickRows(rows, topics, { view: "wrong" });
  const saved = pickRows(rows, topics, { view: "saved" });
  const since = openedNow();
  const parts = partsOf(topics, rows);
  const lessons = lessonCounts(code, chapters);
  const toLearn = lessonsOf(code).length;
  const turns = challenges.filter(isTurn).length;
  /** The names of the topics that have some of these questions. */
  const topicsWith = (some: typeof rows) => [
    ...new Set(
      topics
        .filter(({ key }) => some.some((row) => row.topicKey === key))
        .map(({ text }) => text),
    ),
  ];
  return (
    <>
      <Invitations views={challenges} />
      <div className="flex items-center justify-between gap-x-6 max-sm:gap-x-2">
        <CoursePicker courses={courses} course={code} view={view} />
        <SearchBox course={code} />
      </div>
      <div className="grid gap-5">
        <PageHeader
          title={
            tried
              ? `You tried ${tried} of ${many(rows.length)}`
              : `${many(rows.length)} to practise`
          }
        />
        <div className="flex flex-wrap items-center gap-2">
          <Button asChild className="max-sm:w-full">
            <Link
              href={questionsHref({ course: code, view: "all", n: goOn(rows) })}
              data-guide="practise"
            >
              {tried ? "Keep practising" : "Start practising"}
            </Link>
          </Button>
          <StartTest
            key={code}
            course={code}
            quick={quick}
            written={rows.length - quick}
            topics={topicsWith(rows)}
            papers={papers
              .filter((paper) => paper.exam === "final")
              .map((paper) => ({
                id: paperId(paper),
                name: `${examName(paper.exam)} ${paper.year}`,
              }))}
            className="max-sm:flex-1"
          />
        </div>
      </div>
      <div className="no-scrollbar -mx-4.5 overflow-x-auto px-4.5 whitespace-nowrap *:w-max lg:mx-0 lg:px-0">
        <ViewLinks
          label="Question bank"
          guide="question-views"
          links={[
            { label: "Topics", view: undefined },
            { label: "Past papers", view: "papers" },
            { label: turns ? `Yours ${turns}` : "Yours", view: "yours" },
          ].map((link) => ({
            label: link.label,
            href: questionsHref({ course: code, view: link.view }),
            open: view === link.view,
          }))}
        />
      </div>
      {view === "yours" && (
        <>
          <ListSection title="Only you see these">
            <ListRow
              href={questionsHref({ course: code, view: "wrong", since, n: 1 })}
              title="To try again"
              detail="Questions you got wrong"
              aside={wrongs.length ? many(wrongs.length) : "None now"}
            />
            <ListRow
              href={questionsHref({ course: code, view: "saved", since, n: 1 })}
              title="Saved"
              detail="Questions you kept to come back to"
              aside={saved.length ? many(saved.length) : "None yet"}
            />
            <ListRow
              href={questionsHref({ course: code, view: "tests" })}
              title={own.tests}
              detail="Every test you took, with its marks"
              aside={tests.length ? counted(tests.length, "test") : "None yet"}
            />
          </ListSection>
          <ListSection title="With others">
            <ListRow
              href={questionsHref({ course: code, view: "challenges" })}
              title={own.challenges}
              detail="Send one, or see how yours went"
              aside={
                turns ? (
                  <span className="text-action font-semibold">
                    Your turn in {turns}
                  </span>
                ) : challenges.length ? (
                  counted(challenges.length, "challenge")
                ) : (
                  "None yet"
                )
              }
            />
            <ListRow
              href={questionsHref({ course: code, view: "reported" })}
              title={own.reported}
              detail="Answers that students think are wrong"
              aside={reported ? many(reported) : "None now"}
            />
          </ListSection>
        </>
      )}
      {!view && (
        <div className="flex items-center justify-between gap-4">
          {toLearn ? (
            <Link href={lessonsHref(course)} className="section-link text-base">
              See its {counted(toLearn, "lesson")}
            </Link>
          ) : (
            <p className="text-muted-foreground text-base">
              Open a topic, or practise several together.
            </p>
          )}
          <PickTopics
            key={"topics " + code}
            course={code}
            topics={pickable(parts)}
          />
        </div>
      )}
      {!view &&
        [...new Set(parts.map((topic) => topic.chapter))].map((chapter) => (
          <ListSection key={chapter} title={chapter}>
            {parts
              .filter((topic) => topic.chapter === chapter)
              .map((topic) => (
                <ListRow
                  key={topic.id}
                  guide="question-topic"
                  href={questionsHref({
                    course: code,
                    topic: topic.id,
                    n: goOn(topic.rows),
                  })}
                  title={topic.name}
                  detail={[
                    many(topic.rows.length),
                    !!lessons.get(topic.key) &&
                      counted(lessons.get(topic.key)!, "lesson"),
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                  aside={<Tried rows={topic.rows} />}
                />
              ))}
          </ListSection>
        ))}
      {view === "papers" &&
        (["final", "ct"] as const).map((exam) => {
          const shown = papers.filter((paper) => paper.exam === exam);
          return (
            !!shown.length && (
              <ListSection
                key={exam}
                title={exam === "final" ? "Semester finals" : "Class tests"}
              >
                {shown.map((paper) => (
                  <ListRow
                    key={paperId(paper)}
                    href={questionsHref({
                      course: code,
                      paper: paperId(paper),
                      n: goOn(inPaper(rows, paperId(paper))),
                    })}
                    title={String(paper.year)}
                    detail={many(paper.count)}
                    aside={paper.tried ? `${paper.tried} tried` : ""}
                  />
                ))}
              </ListSection>
            )
          );
        })}
    </>
  );
}

type Questions = Awaited<ReturnType<typeof courseQuestions>>;

/** The topics of a course that have questions, and the questions of none. */
const partsOf = (topics: Questions["topics"], rows: Questions["rows"]) =>
  [
    ...topics.map(({ key, text, chapter }) => ({
      key,
      id: topicId(key),
      name: text.replace(/\.$/, ""),
      chapter,
    })),
    {
      key: "",
      id: "other",
      name: "Other questions",
      chapter: "Everything else",
    },
  ]
    .map((part) => ({
      ...part,
      rows: pickRows(rows, topics, { topic: part.id }),
    }))
    .filter((part) => part.rows.length);

const pickable = (parts: ReturnType<typeof partsOf>) =>
  parts.map(({ id, name, rows }) => ({ id, name, count: rows.length }));

/** Where to go on in a list: at its first new question. */
const goOn = (rows: { right: boolean | null }[]) =>
  Math.max(
    0,
    rows.findIndex((row) => row.right === null),
  ) + 1;

const openedNow = () => Date.now();

const many = (count: number) =>
  count === 1 ? "1 question" : count + " questions";

function Tried({ rows }: { rows: { right: boolean | null }[] }) {
  const tried = rows.filter((row) => row.right !== null).length;
  if (!tried) return null;
  const right = rows.filter((row) => row.right).length;
  return (
    <>
      <span className="block font-semibold">{tried} tried</span>
      <span className="text-muted-foreground">{right} right</span>
    </>
  );
}

function Tests({ rows }: { rows: MockRow[] }) {
  if (!rows.length)
    return (
      <p className="text-muted-foreground max-w-prose text-base">
        Your tests are kept here with their marks. Only you see them.
      </p>
    );
  return (
    <ul className="border-line divide-line divide-y border-y">
      {rows.map(({ id, title, course, count, startedAt, running, marks }) => (
        <ListRow
          key={id}
          href={testHref(id)}
          title={title}
          detail={`${course} · ${many(count)} · ${formatShortDate(todayInDhaka(startedAt))}`}
          aside={
            running ? (
              <span className="text-action font-semibold">Still open</span>
            ) : !marks ? (
              <span className="text-muted-foreground">Marks at 10 PM</span>
            ) : marks.left === count ? (
              <span className="text-muted-foreground">Mark your answers</span>
            ) : (
              <>
                <span className="block font-semibold">
                  {marks.got} out of {marks.outOf}
                </span>
                {!!marks.left && (
                  <span className="text-muted-foreground">
                    {marks.left} to mark
                  </span>
                )}
              </>
            )
          }
        />
      ))}
    </ul>
  );
}
