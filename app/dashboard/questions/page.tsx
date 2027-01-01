import { unlocked } from "@/lib/course-access/data";
import { freeLessons } from "@/lib/course-access/lesson";
import { checkoutHref } from "@/lib/course-access/rules";
import Form from "next/form";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, Search as SearchIcon } from "lucide-react";
import SendChallenge from "@/components/challenges/send-challenge";
import {
  goOn,
  many,
  PaperList,
  partsOf,
  TopicList,
  triedOf,
} from "@/components/questions/question-lists";
import Bench from "@/components/shared/bench";
import Block from "@/components/shared/block";
import EmptyNote from "@/components/shared/empty-note";
import ListRow from "@/components/shared/list-row";
import PageHeader from "@/components/shared/page-header";
import PageLinks from "@/components/shared/page-links";
import ViewLinks from "@/components/shared/view-links";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  allOf,
  examName,
  exams,
  examsName,
  FIX_XP,
  isExam,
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
import { courseQuestionsHref, LearnFrom, lessonsHref } from "./lessons";
import MistakeList from "./mistakes";
import Options from "./options";
import PickTopics from "./pick-topics";
import QuestionCard, { RetiredQuestion } from "./question-card";
import ReadList from "./read-list";
import RunningTest from "./running-test";
import StartTest from "./start-test";
import { PaperPage } from "./paper-page";
import TestPaper from "./test-paper";
import TestResult from "./test-result";
import Yours, { own } from "./yours";

export const metadata = { title: "Question bank" };

type Params = {
  course?: string;
  view?: string;
  topic?: string;
  paper?: string;
  /** Only those of semester finals ("final") or class tests ("ct"). */
  exam?: string;
  /** "course" when they came from the page of the course. */
  from?: string;
  /** Which one, when they come one at a time. */
  n?: string;
  /** Which page, when all of them are read under each other. */
  read?: string;
  kind?: string;
  /** When a list was opened that gets shorter while it is worked on. */
  since?: string;
  q?: string;
  question?: string;
  /** The one on the first page, which stays there once it is answered. */
  on?: string;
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
    <div className="stack page-width">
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
      ) : params.topic ||
        params.paper ||
        isExam(params.exam) ||
        lists[params.view ?? ""] ? (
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
    <PaperPage>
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
    </PaperPage>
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
    <PaperPage>
      <Back
        href={questionsHref({ course: view.course.code, view: "challenges" })}
      >
        Challenges
      </Back>
      <Challenge view={view} now={openedNow()} />
    </PaperPage>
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
      <PaperPage>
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
      </PaperPage>
    );
  return (
    <PaperPage>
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
    </PaperPage>
  );
}

/** One question after another, or all of them to read. */
async function Practice({
  access,
  params: {
    course = "",
    topic,
    paper,
    exam,
    from: origin,
    view,
    n,
    read,
    kind,
    since,
  },
}: {
  access: ScheduleAccess;
  params: Params;
}) {
  const questions = await courseQuestions(access, course);
  const { title, topics, rows, chapters, course: about } = questions;
  if (!rows.length) return <Gone />;
  const offered = partsOf(questions);
  const ids = topic?.split(",") ?? [];
  const chosen = offered.filter(({ id }) => ids.includes(id));
  const picked = { topic, paper, view, since: Number(since ?? NaN) };
  const listed = pickRows(rows, topics, picked);
  /** The kinds of exam to choose from. A paper is only of one. */
  const asked = paper
    ? []
    : exams
        .map((value) => ({
          value,
          rows: pickRows(rows, topics, { ...picked, exam: value }),
        }))
        .filter(({ rows }) => rows.length);
  const chosenExam = asked.find(({ value }) => value === exam);
  // Without a topic or a list, the exam is what they opened.
  const whole = !topic && !paper && !view;
  if (whole && !chosenExam) return <Gone />;
  // An exam that didn't ask any of them shows all of them.
  const every = chosenExam?.rows ?? listed;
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
    questionsHref({
      course,
      topic,
      paper,
      exam: chosenExam?.value,
      from: origin,
      view,
      since,
      kind: only,
      ...more,
    });
  const step = (to: number) => here({ n: to + 1 });
  const within = (value: string | undefined, most: number) =>
    Math.min(most, Math.max(1, Math.trunc(Number(value)) || 1)) - 1;
  const pages = Math.ceil(list.length / MOST_READ);
  const page = within(read, pages);
  // Without a number it goes on at the first new question.
  const at = within(n ?? String(goOn(list)), list.length);
  const from = page * MOST_READ;
  const shown = await loadQuestions(
    access,
    (read ? list.slice(from, from + MOST_READ) : [list[at]]).map(
      ({ id }) => id,
    ),
  );
  if (!shown.length) return <Gone />;
  const source = papersOf(rows).find((p) => paperId(p) === paper);
  const name = source
    ? `${examName(source.exam)} ${source.year}`
    : chosen.length > 1
      ? `Questions on ${chosen.length} topics`
      : whole
        ? allOf(chosenExam!.value)
        : (chosen[0]?.name ?? lists[view ?? "all"]!);
  /** The view of the course that this list was opened from. */
  const shelf = source?.exam ?? (whole ? chosenExam!.value : undefined);
  const start = read ? { read: 1 } : { n: 1 };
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
  const learn = about && (
    <LearnFrom
      course={about}
      chapters={chapters}
      // Of the question on the page, or of every topic they read.
      keys={read ? chosen.map(({ key }) => key) : [shown[0].topicKey ?? ""]}
    />
  );
  return (
    <PaperPage>
      <div className="grid gap-2">
        <div className="flex items-center justify-between gap-4">
          {view === "wrong" || view === "saved" ? (
            <Back href={questionsHref({ course, view: "yours" })}>Yours</Back>
          ) : (
            <Back
              href={
                origin === "course" && about
                  ? courseQuestionsHref(about, shelf)
                  : questionsHref({ course, view: shelf })
              }
            >
              {title}
            </Back>
          )}
          <Options
            key={topic}
            only={
              [
                !whole && chosenExam && examsName(chosenExam.value) + " only",
                only && sorts.find(({ value }) => value === only)?.name,
              ]
                .filter(Boolean)
                .join(", ") || undefined
            }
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
            {!whole && asked.length > 1 && (
              <ViewLinks
                label="Kind of exam"
                links={[
                  {
                    label: "All exams",
                    href: here({ exam: undefined, ...start }),
                    open: !chosenExam,
                  },
                  ...asked.map(({ value, rows }) => ({
                    label: `${examsName(value)} ${rows.length}`,
                    href: here({ exam: value, ...start }),
                    open: value === chosenExam?.value,
                  })),
                ]}
              />
            )}
            {!!quick.length && !!written.length && (
              <ViewLinks
                label="Kind of question"
                links={sorts.map(({ label, count, value }) => ({
                  label: label + " " + count,
                  href: here({ kind: value, ...start }),
                  open: only === value,
                }))}
              />
            )}
          </Options>
        </div>
        <PageHeader
          title={name}
          detail={
            chosen.length > 1 && chosen.map(({ name }) => name).join(" · ")
          }
          facts={[
            read
              ? { label: "Questions", value: list.length }
              : { label: "Question", value: `${at + 1} of ${list.length}` },
            { label: "Tried", value: triedOf(list) },
          ]}
        />
      </div>
      {read ? (
        <>
          <ReadList
            key={[name, only, page].join()}
            questions={shown}
            first={from + 1}
            total={list.length}
          >
            {learn}
          </ReadList>
          <PageLinks
            label="Pages of questions"
            page={page + 1}
            pages={pages}
            href={(read) => here({ read })}
          />
        </>
      ) : (
        <>
          <QuestionCard
            key={shown[0].id}
            question={shown[0]}
            next={at + 1 < list.length ? step(at + 1) : undefined}
          >
            {learn}
          </QuestionCard>
          <Steps
            back={at > 0 && step(at - 1)}
            next={at + 1 < list.length && step(at + 1)}
          />
        </>
      )}
    </PaperPage>
  );
}

function Steps({ back, next }: { back: string | false; next: string | false }) {
  if (!back && !next) return null;
  return (
    <nav aria-label="Questions" className="-mt-2 flex justify-between gap-4">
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
    <PaperPage>
      <div className="grid gap-2">
        <Back href={questionsHref({ course })}>Question bank</Back>
        <PageHeader
          title={
            found.length
              ? (more ? "The first " : "") +
                many(found.length) +
                ` with “${text}”`
              : `Nothing found for “${text}”`
          }
          detail={!found.length && "Try fewer words, or the name of a topic."}
          actions={<SearchBox course={course} text={text} />}
        />
      </div>
      {found.length > 0 && (
        <section aria-label="Questions" className="sheet">
          <ul className="divide-line -my-3 divide-y">
            {found.map(({ id, body, course, topic }) => (
              <li
                key={id}
                className="hover:bg-muted relative grid grid-cols-1 gap-1 py-4"
              >
                <Gist id={id} body={body} />
                <p className="text-muted-foreground text-sm wrap-anywhere">
                  {[course, topic].filter(Boolean).join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </PaperPage>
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
        Questions appear here once someone adds them.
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
        Choose a course that has questions in the bank.
      </EmptyNote>
    );
  const { code } = course;
  if (isOwn(params.view))
    return (
      <PaperPage>
        <div className="grid gap-2">
          <Back href={questionsHref({ course: code, view: "yours" })}>
            Yours
          </Back>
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
        </div>
        {params.view === "tests" ? (
          <Tests rows={await listMocks(access)} />
        ) : params.view === "reported" ? (
          <MistakeList course={course} {...await loadMistakes(access)} />
        ) : (
          <ChallengeList views={challenges} />
        )}
      </PaperPage>
    );
  // The lessons were a view of this page before.
  if (params.view === "lessons") redirect(lessonsHref(course));
  const [questions, tests, full] = await Promise.all([
    courseQuestions(access, code),
    // They are long, so the first page doesn't say how many there are.
    params.view === "yours" ? listMocks(access) : null,
    unlocked(access, code),
  ]);
  const { topics, rows } = questions;
  const papers = papersOf(rows);
  const asked = exams.filter((exam) =>
    papers.some((paper) => paper.exam === exam),
  );
  // Both kinds of exam were one view before, called "papers".
  const exam =
    params.view === "papers"
      ? asked[0]
      : asked.find((exam) => exam === params.view);
  const tried = triedOf(rows);
  const right = rows.filter((row) => row.right).length;
  const quick = rows.filter(isQuick).length;
  const toLearn = lessonsOf(code).length;
  const yours = (
    <Yours
      whole={params.view === "yours"}
      counts={{
        course: code,
        since: openedNow(),
        wrong: pickRows(rows, topics, { view: "wrong" }).length,
        saved: pickRows(rows, topics, { view: "saved" }).length,
        tests: tests?.length,
        challenges: challenges.length,
        turns: challenges.filter(isTurn).length,
        reported,
      }}
    />
  );
  if (params.view === "yours")
    return (
      <PaperPage>
        <div className="grid gap-2">
          <Back href={questionsHref({ course: code })}>{course.title}</Back>
          <PageHeader
            title="Yours"
            detail="Only you see your tests, and what you got wrong or saved."
          />
        </div>
        {yours}
      </PaperPage>
    );
  const parts = partsOf(questions);
  // The one they just answered stays, with its solution below it.
  const kept = rows.findIndex(({ id }) => id === params.on);
  const at = kept < 0 ? goOn(rows) - 1 : kept;
  const [next] = rows[at] ? await loadQuestions(access, [rows[at].id]) : [];
  const topic = parts.find(({ rows: own }) => own.includes(rows[at]));
  const all = (n: number) => questionsHref({ course: code, view: "all", n });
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
      <PageHeader
        title={
          !tried
            ? `${many(rows.length)} to practise`
            : tried === rows.length
              ? `You tried all ${many(rows.length)}`
              : `Go on with ${topic?.name ?? course.title}`
        }
        detail={
          tried
            ? `You tried ${tried} of ${many(rows.length)} on ${course.title}${right ? `, and ${right} ${right === 1 ? "was" : "were"} right` : ""}.`
            : `They are on ${course.title}, each with its solution.`
        }
        actions={
          <div className="flex items-center justify-end gap-2 max-sm:w-full max-sm:justify-between">
            <CoursePicker courses={courses} course={code} view={exam} />
            <SearchBox course={code} />
          </div>
        }
      >
        {!full &&
          (questions.hasLockedQuestions ||
            toLearn > (await freeLessons(code)).length) && (
            <Link href={checkoutHref(code)} className="section-link">
              Unlock the full {code} question bank
              {toLearn ? " and lessons" : ""}
            </Link>
          )}
      </PageHeader>
      <div className="rail">
        <div className="stack">
          {next && (
            <section
              aria-labelledby="next-question"
              data-guide="practise"
              className="grid grid-cols-1"
            >
              <h2 id="next-question" className="sr-only">
                Your next question
              </h2>
              <QuestionCard
                key={next.id}
                question={next}
                next={at + 1 < rows.length ? all(at + 2) : undefined}
                pin={questionsHref({
                  course: code,
                  view: exam,
                  on: next.id,
                })}
              >
                <LearnFrom
                  course={course}
                  chapters={questions.chapters}
                  keys={[next.topicKey ?? ""]}
                />
              </QuestionCard>
            </section>
          )}
          <Block
            title={exam ? examsName(exam) : "Every chapter"}
            aside={
              <div className="no-scrollbar max-w-[calc(100vw-4.5rem)] overflow-x-auto whitespace-nowrap *:w-max">
                <ViewLinks
                  label="Question bank"
                  links={[
                    { label: "Topics", view: undefined },
                    ...asked.map((exam) => ({
                      label: examsName(exam),
                      view: exam,
                    })),
                  ].map((link) => ({
                    label: link.label,
                    href: questionsHref({ course: code, view: link.view }),
                    open: exam === link.view,
                  }))}
                />
              </div>
            }
          >
            {exam ? (
              <PaperList course={code} questions={questions} exam={exam} />
            ) : (
              <TopicList
                course={code}
                questions={questions}
                note={
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <Link href={all(at + 1)} className="section-link">
                      {tried ? "Keep practising" : "Start practising"}
                    </Link>
                    {!!toLearn && (
                      <Link href={lessonsHref(course)} className="section-link">
                        See its {counted(toLearn, "lesson")}
                      </Link>
                    )}
                    <PickTopics
                      key={"topics " + code}
                      course={code}
                      topics={pickable(parts)}
                    />
                  </div>
                }
              />
            )}
            {!exam && !!tried && (
              <p className="text-muted-foreground border-line border-t pt-3 text-sm">
                One square for each question. A tick was right, an arrow is
                worth another try.
              </p>
            )}
          </Block>
        </div>
        <div className="stack">
          {rows.length > 0 && (
            <Bench aria-labelledby="test-title" className="sm:p-5">
              <h2 id="test-title" className="text-section">
                Take a test
              </h2>
              <p className="text-muted-foreground mt-1 mb-4 text-base">
                Quick questions, written ones or a whole past paper, against the
                clock.
              </p>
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
              />
            </Bench>
          )}
          {yours}
        </div>
      </div>
    </>
  );
}

const pickable = (parts: ReturnType<typeof partsOf>) =>
  parts.map(({ id, name, rows }) => ({ id, name, count: rows.length }));

const openedNow = () => Date.now();

function Tests({ rows }: { rows: MockRow[] }) {
  if (!rows.length)
    return (
      <p className="sheet text-muted-foreground text-base">
        Your tests are kept here with their marks. Only you see them.
      </p>
    );
  return (
    <section aria-label="Your tests" className="sheet">
      <ul className="divide-line -my-3 divide-y">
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
    </section>
  );
}
