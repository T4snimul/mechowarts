import { ArrowLeft, FileText, Play, Timer } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { unlocked } from "@/lib/course-access/data";
import { freeLessons } from "@/lib/course-access/lesson";
import { checkoutHref } from "@/lib/course-access/rules";
import SendChallenge from "@/components/challenges/send-challenge";
import PageHeader from "@/components/shared/page-header";
import Block from "@/components/shared/block";
import CoursePart from "@/components/shared/course-part";
import type { Fact } from "@/components/shared/title-block";
import { clock } from "@/lib/clock";
import { courseMinutes } from "@/lib/focus/data";
import { duration } from "@/lib/focus/format";
import { closedToGuest, guestMode } from "@/lib/guest-rules";
import CourseQuickActions from "./course-quick-actions";
import SchedulePickers from "./schedule-pickers";
import LevelPicker from "./level-picker";
import { asc, eq, inArray } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import CourseBooks from "./course-books";
import { curriculum, courses, courseBooks } from "@/db/schema";
import {
  canEditContent,
  canEditSeries,
  type ScheduleAccess,
} from "@/lib/schedule/access";
import {
  attendanceStats,
  courseSessions,
  labsAttended,
  ownClasses,
} from "@/lib/schedule/attendance";
import { testHref } from "@/lib/notifications/schedule-news";
import { computeCourseAverage } from "@/lib/schedule/average";
import { marksIssue, testDate } from "@/lib/schedule/class-tests";
import { teachingWeekStarts } from "@/lib/schedule/calendar";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import { formatDayPhrase, todayInDhaka } from "@/lib/schedule/dates";
import { counted } from "@/lib/schedule/names";
import { visibleTests } from "@/lib/schedule/overview";
import { upcomingTests } from "@/lib/schedule/today";
import {
  getCourseTeachers,
  getLearnedTopics,
  getSemesterOptions,
  getLectureSlides,
  getTopicStudy,
  getClassProgress,
  loadSemesterData,
  semesterCourseIds,
} from "@/lib/schedule/queries";
import {
  pickSeries,
  pickSemester,
  preloadOwnSemesters,
} from "@/lib/schedule/page-data";
import { levels, visibleLevel, topicStudySummary } from "@/lib/schedule/topics";
import { splitSyllabus } from "@/lib/schedule/syllabus";
import { loadSteps, rollOf } from "@/lib/lessons/data";
import { lessonsOf } from "@/lib/lessons/lessons";
import { dueLessons } from "@/lib/lessons/reviews";
import {
  lessonShelves,
  nextLesson,
  studyPlan,
  testLessons,
} from "@/lib/lessons/study-plan";
import {
  classTimes,
  reportOptions,
  submissionsOf,
} from "@/lib/submissions/list";
import { courseQuestions, practiceCourses } from "@/lib/questions/practice";
import { questionsHref } from "@/lib/questions/marking";
import { courseNotes } from "@/lib/notes/data";
import { vaultReady } from "@/lib/notes/vault";
import AgainRows from "@/components/lessons/again-rows";
import LessonView from "@/components/lessons/lesson-view";
import CourseNote from "@/components/notes/course-note";
import CourseNotes from "@/components/notes/course-notes";
import { courseEntries } from "./course-entries";
import { LabRows, TheoryCards, type TheoryLine } from "./course-list";
import {
  classTime,
  labMarks,
  labTitle,
  learnedTitle,
  nextClass,
  reportNews,
  semesterFacts,
} from "./course-news";
import CourseLessons from "./course-lessons";
import CourseQuestions from "./course-questions";
import CourseStudy from "./course-study";
import CourseSubmissions from "./course-submissions";
import CourseTest from "./course-test";
import CourseTabs from "./course-tabs";
import ManageTopics from "./manage-topics";
import Meter from "./meter";
import CurriculumEditor from "@/components/admin/curriculum-editor";
import { Button } from "@/components/ui/button";
import LectureSlides from "./lecture-slides";
import TeacherNames from "./teacher-names";

export type CourseParams = {
  series?: string;
  level?: string;
  course?: string;
  lesson?: string;
  /** "1" when a finished lesson came back. */
  again?: string;
  /** What a student wrote about the course, opened by its id. */
  note?: string;
  /** The class test to get ready for, when it is not the next one. */
  test?: string;
  /** A slide to open the course at. The tabs read the rest of the address. */
  slide?: string;
};

/** A longer list of slides starts with its chapters closed. */
const FEW_SLIDES = 12;

export default async function CourseResourceView({
  type,
  searchParams,
}: {
  type: "theory" | "lab";
  searchParams: Promise<CourseParams>;
}) {
  const {
    series,
    level,
    course,
    lesson: lessonId,
    again,
    note,
    test: testId,
    slide,
  } = await searchParams;
  if (note)
    return (
      <CourseNote
        id={note}
        type={type}
        series={series}
        level={level}
        course={course}
      />
    );
  await preloadOwnSemesters(series);
  const access = await getDashboardAccess();
  if (!access) redirect("/dashboard");
  const { isAdmin } = access;
  const viewer: ScheduleAccess = access;
  const seriesOptions = access.series;
  const selectedSeries = pickSeries(access, series);
  const canEdit = !!selectedSeries && canEditSeries(access, selectedSeries);
  const canManageContent =
    !!selectedSeries && canEditContent(access, selectedSeries);
  const options = selectedSeries
    ? await getSemesterOptions(selectedSeries, canEdit)
    : [];
  const semester = pickSemester(options, undefined);
  const current = semester?.level ?? levels[0];
  const selected = visibleLevel(current, level);
  const here =
    selected === current
      ? semester
      : options.find(
          (row) => row.level === selected && row.state === "archived",
        );
  const db = getScheduleDb();
  const personal =
    here && here.state !== "draft" && access.ownSeries === selectedSeries;
  /** The semester the student is in now. */
  const own = personal && here.state === "active" ? here : null;
  // Related rows select their courses with a subquery, so the course list and
  // everything about an opened course load in one round trip.
  const all = here && semesterCourseIds(here.id);
  const hasLessons = !!course && lessonsOf(course).length > 0;
  const playable = type === "theory" && !closedToGuest("/dashboard/questions");
  const opened =
    here && course ? semesterCourseIds(here.id, { code: course, type }) : null;
  const [
    catalog,
    local,
    teachers,
    progress,
    slides,
    books,
    openedStudy,
    minutes,
    learnedTopics,
    data,
    timetable,
    steps,
    due,
    questions,
    full,
    notes,
    bank,
  ] = await Promise.all([
    !here || isAdmin
      ? db
          .select()
          .from(curriculum)
          .where(eq(curriculum.level, selected))
          .orderBy(asc(curriculum.elective), asc(curriculum.code))
      : [],
    here
      ? db
          .select()
          .from(courses)
          .where(eq(courses.semesterId, here.id))
          .orderBy(asc(courses.code))
      : [],
    all ? getCourseTeachers(all) : [],
    all ? getClassProgress(all) : [],
    opened ? getLectureSlides(opened, personal ? access.studentId : null) : [],
    opened
      ? db
          .select()
          .from(courseBooks)
          .where(inArray(courseBooks.courseId, opened))
          .orderBy(asc(courseBooks.title))
      : [],
    opened && personal ? getTopicStudy(opened, access.studentId) : undefined,
    opened && personal ? courseMinutes(access.studentId.slice(8), opened) : 0,
    own && type === "theory"
      ? getLearnedTopics(semesterCourseIds(own.id), access.studentId)
      : undefined,
    // Classes, attendance, class tests and marks.
    own ? loadSemesterData(own, access.studentId, true) : null,
    // What to hand in, for whoever does not study in this semester now.
    !own && here && opened ? loadSemesterData(here, null, true) : null,
    // What is finished of the lessons. An open lesson loads its own.
    !lessonId && (course ? hasLessons : own) ? loadSteps(viewer) : undefined,
    course && !lessonId && hasLessons ? dueLessons(rollOf(viewer)) : [],
    course && !lessonId && playable ? courseQuestions(viewer, course) : null,
    course && !lessonId ? unlocked(viewer, course) : true,
    // Students of every series share these.
    course && !lessonId && !guestMode() ? courseNotes(viewer, course) : null,
    // Which courses have questions, for the list.
    own && !course && playable ? practiceCourses(viewer) : [],
  ]);
  const free =
    full || !course
      ? undefined
      : (await freeLessons(course)).map(({ id }) => id);
  const now = clock();
  const today = todayInDhaka(now);
  const classes = data ? ownClasses(data, access.ownGroup) : [];
  const availableCourses = here
    ? local.map((c) => ({
        ...c,
        teachers: teachers.filter((t) => t.courseId === c.id),
      }))
    : catalog;
  const rows = availableCourses.filter((row) => row.type === type);
  const editable =
    here &&
    here.id === semester?.id &&
    canManageContent &&
    here.state !== "archived";
  const pages = { theory: "/dashboard/theories", lab: "/dashboard/sessionals" };
  const basePath = pages[type];
  const query =
    "?" + new URLSearchParams({ series: selectedSeries, level: selected });
  const base = basePath + query;
  const asked = course && availableCourses.find((c) => c.code === course);
  const dashboard = asked && asked.type === type ? course : undefined;
  const localIds = local
    .filter((row) => row.code === dashboard && row.type === type)
    .map((row) => row.id);
  const study = localIds.length ? openedStudy : undefined;
  const plural = type === "lab" ? "sessionals" : "theories";
  const pickers = (
    <>
      <SchedulePickers
        seriesOptions={seriesOptions}
        selectedSeries={selectedSeries}
      />
      <LevelPicker
        base={basePath + "?series=" + selectedSeries + "&level="}
        level={selected}
        current={current}
        state={semester?.state}
        levels={levels}
      />
    </>
  );
  const openCourse = rows.find((row) => row.code === dashboard);
  const lesson =
    openCourse && lessonsOf(openCourse.code).find(({ id }) => id === lessonId);
  if (lesson)
    return (
      <div className="stack page-width">
        <LessonView
          access={access}
          lesson={lesson}
          again={again === "1"}
          back={
            base +
            "&course=" +
            encodeURIComponent(lesson.course) +
            (testId ? "&test=" + encodeURIComponent(testId) : "")
          }
          backTo={openCourse.title}
          timed={own ? localIds[0] : null}
        />
      </div>
    );
  const missing = openCourse
    ? lessonId && "That lesson is not in this course."
    : asked
      ? `${asked.code} is a ${asked.type === "lab" ? "sessional" : "theory"}.`
      : course && `There is no ${course} in ${selected}.`;
  return (
    <div className="stack page-width">
      {missing && (
        <p role="status" className="bg-selected rounded-xl px-4 py-3 text-base">
          {missing}{" "}
          {asked && !openCourse && (
            <Link
              className="text-action font-semibold hover:underline"
              href={
                pages[asked.type] +
                query +
                "&course=" +
                encodeURIComponent(asked.code)
              }
            >
              Open {asked.code}
            </Link>
          )}
        </p>
      )}
      {openCourse ? renderCourse(openCourse) : renderList()}
    </div>
  );

  type Counts = ReturnType<typeof counts>;
  function counts(c: (typeof rows)[number], opened: boolean) {
    // It only names the theory a sessional belongs to.
    const chapters = /^\s*sessional based on/i.test(c.syllabus ?? "")
      ? []
      : splitSyllabus(c.syllabus ?? null, opened);
    const topics = chapters.flatMap((ch) => ch.topics);
    const saved = "id" in c ? progress.filter((p) => p.courseId === c.id) : [];
    const done = new Set(
      saved.filter((p) => p.status === "Taught").map((p) => p.topicKey),
    );
    const known = "id" in c ? learnedTopics?.get(c.id) : undefined;
    return {
      chapters,
      topics,
      saved,
      taught: topics.filter((t) => done.has(t.key)).length,
      learned: topics.filter((t) => known?.has(t.key)).length,
      labs:
        data && opened && type === "lab" && "id" in c
          ? labsAttended(data, c.id, classes, now)
          : null,
    };
  }
  function editorFor(c: (typeof rows)[number]) {
    return editable && semester && "id" in c
      ? {
          courseId: c.id,
          semesterId: semester.id,
          seriesCode: selectedSeries,
        }
      : undefined;
  }

  function renderList() {
    const all = rows.map((row) => counts(row, false));
    const sum = (count: (c: ReturnType<typeof counts>) => number) =>
      all.reduce((total, c) => total + count(c), 0);
    const total = sum((c) => c.topics.length);
    // Everyone takes only one of the electives.
    const electives = rows.filter((c) => "elective" in c && c.elective).length;
    const taken = rows.length - Math.max(0, electives - 1);
    const choice =
      electives > 1 &&
      `${taken - 1} for everyone, and one of the ${electives} electives.`;
    const name = counted(
      taken,
      type === "lab" ? "sessional" : "theory",
      plural,
    );
    const learned = learnedTopics ? sum((c) => c.learned) : 0;
    const credits = rows.reduce((sum, c) => sum + Number(c.credits ?? 0), 0);
    const facts = data
      ? [
          ...semesterFacts(data, today),
          ...(electives > 1 ? [] : [{ label: "Credits", value: credits }]),
        ]
      : [];
    const plain = {
      title: rows.length
        ? `${name} in ${selected}`
        : `No ${plural} in ${selected} yet`,
      detail: !rows.length
        ? "Choose another semester to see its courses."
        : choice ||
          (!here || !total || type === "lab"
            ? ""
            : learnedTopics
              ? `Tick a topic once you know it. There are ${total}.`
              : `${sum((c) => c.taught)} of ${total} topics taught so far.`),
    };
    if (type === "lab") return renderLabs(plain, all);

    const lines = rows.map((row, i) => theoryLine(row, all[i]));
    const lead = theoryLead(lines, all);
    const inTest =
      lead?.test && `${lead.course.title} has a class test ${lead.test}.`;
    return (
      <>
        <PageHeader
          title={learned ? learnedTitle(learned, total, selected) : plain.title}
          detail={[
            learned > 0 && !choice
              ? `${learned} of ${total} topics in ${name}.`
              : plain.detail,
            inTest,
          ]
            .filter(Boolean)
            .join(" ")}
          actions={pickers}
          facts={facts.length ? facts : undefined}
        />
        {!!rows.length && (
          <TheoryCards
            lead={lead}
            courses={lines.filter(({ code }) => code !== lead?.course.code)}
          />
        )}
      </>
    );
  }

  /** What every row and card of a list says about a course. */
  function lineOf(c: (typeof rows)[number], { topics }: Counts) {
    const teachers = "teachers" in c ? c.teachers : [];
    const editor = editorFor(c);
    const lessons = lessonsOf(c.code).length;
    return {
      code: c.code,
      title: c.title,
      href: base + "&course=" + encodeURIComponent(c.code),
      facts: [
        c.code,
        credits(c.credits),
        "elective" in c && c.elective && "Elective",
        lessons && counted(lessons, "lesson"),
      ]
        .filter(Boolean)
        .join(" · "),
      teachers,
      tools: editor && topics.length > 0 && (
        <CourseQuickActions
          code={c.code}
          editor={editor}
          teachers={teachers}
          keys={topics.map((t) => t.key)}
        />
      ),
      note: topics.length
        ? counted(topics.length, "topic")
        : c.syllabus?.trim()
          ? undefined
          : "No syllabus yet",
    };
  }

  function theoryLine(c: (typeof rows)[number], count: Counts): TheoryLine {
    const line = lineOf(c, count);
    const { topics, taught, learned, chapters } = count;
    const total = topics.length;
    const done = learnedTopics ? learned : taught;
    const what = learnedTopics ? "learned" : "taught";
    const id = "id" in c ? c.id : "";
    const next = nextClass(
      classes.filter((entry) => entry.courseId === id),
      now,
    );
    const lesson =
      steps && nextLesson(c.code, chapters, steps, learnedTopics?.get(id));
    return {
      ...line,
      count:
        here && total
          ? {
              done,
              total,
              text:
                (done === total
                  ? `All ${total} topics ${what}`
                  : `${done} of ${total} topics ${what}`) +
                (learnedTopics && editable
                  ? ` · ${taught} taught in class`
                  : ""),
            }
          : undefined,
      when: next && "Class " + formatDayPhrase(today, next.date),
      lesson: lesson && {
        title: lesson.title,
        href: line.href + "&lesson=" + lesson.id,
      },
    };
  }

  /** The course with the next class test, or else the next class. */
  function theoryLead(lines: TheoryLine[], all: Counts[]) {
    if (!data) return;
    const upcoming = upcomingTests(data, now.getTime()).find(({ course }) =>
      lines.some(({ code }) => code === course.code),
    );
    const code =
      upcoming?.course.code ??
      nextClass(
        classes.filter(({ courseCode }) =>
          lines.some((line) => line.code === courseCode && line.lesson),
        ),
        now,
      )?.courseCode;
    const at = lines.findIndex((line) => line.code === code);
    if (at < 0) return;
    const course = lines[at];
    if (!upcoming)
      return (
        course.lesson && {
          course,
          button: { label: "Start the next lesson", href: course.lesson.href },
        }
      );
    const day = formatDayPhrase(today, upcoming.date);
    const known = learnedTopics?.get(upcoming.course.id);
    const topics = all[at].topics.filter(({ key }) =>
      upcoming.topicKeys.includes(key),
    );
    const ready = topics.filter(({ key }) => known?.has(key)).length;
    const lesson = testLessons(
      course.code,
      all[at].chapters,
      topics.filter(({ key }) => !known?.has(key)).map(({ key }) => key),
      steps ?? new Map(),
    ).next;
    const questions = bank.some((row) => row.code === course.code);
    return {
      course: {
        ...course,
        lesson: lesson
          ? { title: lesson.title, href: course.href + "&lesson=" + lesson.id }
          : undefined,
      },
      test: day,
      ready: !topics.length
        ? ""
        : ready === topics.length
          ? topics.length === 1
            ? "The one for the test is ready."
            : `All ${ready} for the test are ready.`
          : `${ready || "None"} of the ${topics.length} for the test ${ready === 1 ? "is" : "are"} ready.`,
      button: lesson
        ? {
            label: "Learn for the test",
            href: course.href + "&lesson=" + lesson.id,
          }
        : questions
          ? {
              label: "Practise for the test",
              href: questionsHref({ course: course.code }),
            }
          : {
              label: "See its topics",
              href: course.href + "&test=" + upcoming.test.id,
            },
    };
  }

  function renderLabs(plain: { title: string; detail: string }, all: Counts[]) {
    const reports = data
      ? submissionsOf(data, {
          group: viewer.ownGroup,
          own: viewer.ownGroup,
          now,
        })
      : [];
    const lines = rows.map((row, i) => {
      const line = lineOf(row, all[i]);
      const id = "id" in row ? row.id : "";
      const next = nextClass(
        classes.filter((entry) => entry.courseId === id),
        now,
      );
      const marks = data ? labMarks(data, id, classes, now) : [];
      const report = reportNews(
        reports.filter(({ courseId }) => courseId === id),
        now,
      );
      return {
        ...line,
        next,
        marks: marks.length ? marks : undefined,
        facts: [line.facts, next?.room].filter(Boolean).join(" · "),
        note: marks.length ? undefined : line.note,
        when: next && classTime(next, now),
        ahead: report.ahead,
        late: report.late,
        report: report.next
          ? {
              text: report.next.text,
              tone: report.next.close ? ("test" as const) : ("plain" as const),
            }
          : report.late
            ? {
                text:
                  counted(report.late, "report") +
                  (report.late === 1 ? " is late" : " are late"),
                tone: "danger" as const,
              }
            : undefined,
      };
    });
    const next = nextClass(
      lines.flatMap((line) => line.next ?? []),
      now,
    );
    const first = lines.find((line) => next && line.next === next);
    const marks = lines.flatMap((line) => line.marks ?? []);
    const sum = (mark: string) => marks.filter((one) => one === mark).length;
    const lesson =
      first && steps && nextLesson(first.code, [], steps, undefined);
    return (
      <>
        <PageHeader
          title={next ? labTitle(next, now) : plain.title}
          detail={
            first
              ? [
                  first.title + ".",
                  first.report?.tone !== "danger" &&
                    first.report &&
                    first.report.text + ".",
                ]
                  .filter(Boolean)
                  .join(" ")
              : plain.detail
          }
          actions={pickers}
          facts={
            marks.length
              ? [
                  {
                    label: "Labs",
                    value: `${sum("attended")} of ${marks.length}`,
                  },
                  { label: "Missed", value: sum("missed") },
                  {
                    label: "Reports due",
                    value: lines.reduce((all, line) => all + line.ahead, 0),
                  },
                ]
              : undefined
          }
        >
          {first && (
            <>
              <Button asChild>
                <Link href="/dashboard/report-cover">
                  <FileText aria-hidden /> Make a report cover
                </Link>
              </Button>
              {lesson && (
                <Button asChild variant="outline">
                  <Link href={first.href + "&lesson=" + lesson.id}>
                    <Play aria-hidden /> Watch the next lesson
                  </Link>
                </Button>
              )}
            </>
          )}
        </PageHeader>
        {!!rows.length && <LabRows courses={lines} />}
      </>
    );
  }

  function renderCourse(c: (typeof rows)[number]) {
    const { chapters, topics, saved, taught, labs } = counts(c, true);
    const master = catalog.find((row) => row.code === c.code);
    const tests = data
      ? upcomingTests(data, now.getTime()).filter(
          ({ course }) => course.code === c.code,
        )
      : [];
    const chosen = tests.find(({ test }) => test.id === testId);
    const upcoming = chosen ?? tests[0];
    const page =
      base +
      "&course=" +
      encodeURIComponent(c.code) +
      (chosen ? "&test=" + chosen.test.id : "");
    const editor = editorFor(c);
    const runs = canEdit ? editor : undefined;
    const semesterData = data ?? timetable;
    const planned = runs ? semesterData : null;
    const submissions =
      semesterData && "id" in c
        ? submissionsOf(semesterData, {
            // Whoever runs the series sees the work of both halves.
            group: personal && !runs ? viewer.ownGroup : null,
            own: own ? viewer.ownGroup : null,
            now,
          }).filter(({ courseId }) => courseId === c.id)
        : [];
    const assigned = "teachers" in c ? c.teachers : [];
    const courseSlides =
      "id" in c ? slides.filter((s) => s.courseId === c.id) : [];
    const { learned } = topicStudySummary(
      topics.map((topic) => topic.key),
      study ?? new Map(),
    );
    const done = steps ?? new Map();
    // Topics that left the syllabus since the test was set don't count.
    const testTopics = topics.filter(({ key }) =>
      upcoming?.topicKeys.includes(key),
    );
    const forTest = testLessons(
      c.code,
      chapters,
      testTopics.map(({ key }) => key),
      done,
      study,
    );
    const whole = studyPlan(c.code, chapters, courseSlides, done, study);
    // What a class test needs comes before the rest of the course.
    const plan = { ...whole, next: forTest.next ?? whole.next };
    const shelves = lessonShelves(c.code, chapters, done);
    const focus = "/dashboard/pomodoro?course=" + localIds[0];
    const calendar =
      here && "id" in c
        ? "/dashboard/schedule/class-routine?" +
          new URLSearchParams({
            series: selectedSeries,
            semester: here.id,
            course: c.id,
          })
        : "";
    const editors = editable && (
      <>
        {canEdit && editor && semester && "id" in c && (
          <CurriculumEditor
            course={{ ...c, version: semester.version }}
            semester={{
              ...editor,
              expectedVersion: semester.version,
              type: c.type,
            }}
          />
        )}
        {isAdmin && master && <CurriculumEditor course={master} />}
      </>
    );
    return (
      <>
        {/* Short, so that the tabs are in sight when the page opens. */}
        <div className="stack">
          <div className="flex items-start gap-5">
            <CoursePart
              code={c.code}
              lab={type === "lab"}
              className="size-20 max-lg:hidden"
            />
            <div className="min-w-0 flex-1">
              <PageHeader
                eyebrow={
                  <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <Link href={base} className="section-link">
                      <ArrowLeft aria-hidden className="size-4" />
                      All {plural} in {selected}
                    </Link>
                    <span className="flex items-center gap-2">
                      <CoursePart
                        code={c.code}
                        lab={type === "lab"}
                        size="sm"
                        className="lg:hidden"
                      />
                      {[c.code, credits(c.credits), c.contact]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </span>
                }
                title={c.title}
                detail={<TeacherNames teachers={assigned} empty="" />}
                facts={"id" in c ? ownFacts(c.id, calendar, labs) : undefined}
              >
                {(own || editors || calendar) && (
                  <>
                    {own && (
                      <>
                        {/* The next lesson is the main button, if there is one. */}
                        <Button
                          asChild
                          variant={plan.next ? "outline" : "default"}
                        >
                          <Link href={focus}>
                            <Timer aria-hidden /> Start focus
                          </Link>
                        </Button>
                        {playable && <SendChallenge course={c.code} />}
                      </>
                    )}
                    {!data && calendar && (
                      <Link href={calendar} className="section-link">
                        See its classes
                      </Link>
                    )}
                    {editors}
                  </>
                )}
              </PageHeader>
            </div>
          </div>
          {data && upcoming && (
            <CourseTest
              data={data}
              upcoming={upcoming}
              topics={testTopics}
              study={study}
              href={page}
              today={today}
              now={now.getTime()}
            />
          )}
        </div>
        {!full &&
          !guestMode() &&
          (hasLessons || questions?.hasLockedQuestions) && (
            <Link className="section-link w-fit" href={checkoutHref(c.code)}>
              Unlock all {c.code} {hasLessons ? "lessons" : "questions"}
              {hasLessons && questions?.hasLockedQuestions
                ? " and questions"
                : ""}
            </Link>
          )}
        <CourseTabs
          href={page}
          first={
            hasLessons
              ? "lessons"
              : courseSlides.length || books.length || notes?.length
                ? "materials"
                : "syllabus"
          }
          entries={courseEntries({
            course: c.code,
            href: page,
            shelves,
            questions,
            slides: courseSlides,
            books,
            notes: notes ?? [],
            teachers: assigned,
            submissions,
            chapters,
            now: now.getTime(),
          })}
          bank={questions?.rows.length ? c.code : undefined}
          lessons={
            <CourseLessons
              course={c.code}
              free={free}
              shelves={shelves}
              next={plan.next}
              forTest={forTest.ids}
              href={page}
              study={study}
            >
              <AgainRows
                lessons={due
                  .map(({ lesson }) => lesson)
                  .filter((lesson) => lesson.course === c.code)}
                href={page}
              />
            </CourseLessons>
          }
          questions={
            !!questions?.rows.length && (
              <CourseQuestions
                course={c.code}
                questions={questions}
                href={page}
              />
            )
          }
          materials={
            <div className="stack">
              <LectureSlides
                key={slide}
                slides={courseSlides}
                study={study}
                assignments={saved}
                canStudy={!!own}
                teachers={assigned}
                topics={chapters}
                editor={editor}
                empty={noSlides(!!editor && !assigned.length)}
                show={slide}
                open={courseSlides.length <= FEW_SLIDES}
              />
              <CourseBooks books={books} editor={editor} />
              {notes && (
                <CourseNotes
                  notes={notes}
                  course={c.code}
                  href={page}
                  paid={vaultReady()}
                />
              )}
            </div>
          }
          submissions={
            "id" in c && (
              <CourseSubmissions
                submissions={submissions}
                type={type}
                weeks={planned ? teachingWeekStarts(planned) : undefined}
                classes={planned ? classTimes(planned) : undefined}
                reports={
                  planned && runs && type === "lab"
                    ? reportOptions(planned, runs.courseId, now)
                    : undefined
                }
                editor={runs}
                now={now.getTime()}
              />
            )
          }
          syllabus={
            topics.length ? (
              <Block className="flex flex-col gap-6">
                {here && (
                  <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
                    {study ? (
                      <Meter
                        label="Learned by you"
                        done={learned}
                        total={topics.length}
                        things="topics"
                        note={taught + " taught in class."}
                      />
                    ) : (
                      <Meter
                        label="Taught in class"
                        done={taught}
                        total={topics.length}
                        things="topics"
                      />
                    )}
                    {editor && (
                      <ManageTopics
                        code={c.code}
                        chapters={chapters}
                        teachers={assigned}
                        progress={saved}
                        editor={editor}
                      />
                    )}
                  </div>
                )}
                <CourseStudy
                  plan={plan}
                  href={page}
                  tick={own ? localIds[0] : undefined}
                  study={study}
                  taught={
                    here
                      ? new Map(saved.map((row) => [row.topicKey, row.status]))
                      : undefined
                  }
                />
              </Block>
            ) : (
              <Block>
                <p className="max-w-prose text-base whitespace-pre-line">
                  {c.syllabus?.trim() || "No syllabus yet."}
                </p>
              </Block>
            )
          }
        />
      </>
    );
  }

  /** What the student keeps about this course, each where it is changed. */
  function ownFacts(
    id: string,
    calendar: string,
    labs: ReturnType<typeof counts>["labs"],
  ): Fact[] | undefined {
    if (!data) return;
    const { attended, recorded } = attendanceStats(
      courseSessions(data, id, classes, now),
      today,
      0,
    );
    const tests = visibleTests(data).filter(
      (test) => test.courseId === id && test.state !== "cancelled",
    );
    const { displayAverage, recordedCount } = computeCourseAverage(
      tests.map((test) => test.id),
      data.results,
    );
    const marked = new Set(data.results.map((result) => result.classTestId));
    const over = tests
      .map((test) => ({ ...test, date: testDate(data, test) }))
      .filter((test) => !marksIssue(test.date, today))
      .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
    const unmarked = over.find((test) => !marked.has(test.id));
    const link = (href: string, text: string, name?: string) => (
      <Link
        href={href}
        className="text-action inline-flex items-center hover:underline max-lg:min-h-11"
      >
        {name && <span className="sr-only">{name} </span>}
        {text}
      </Link>
    );
    return [
      {
        label: labs ? "Labs" : "Classes",
        value: link(
          calendar,
          labs?.total
            ? `${labs.done} of ${labs.total}`
            : !labs && recorded
              ? `${attended} of ${recorded}`
              : "See them",
          labs?.total || (!labs && recorded) ? "You were at" : undefined,
        ),
      },
      ...(over.length
        ? [
            {
              label: displayAverage ? "In tests" : "Test marks",
              value: link(
                unmarked
                  ? testHref(unmarked.id)
                  : "/dashboard/schedule/exam-schedule?board=test&list=past",
                displayAverage
                  ? `${displayAverage} of 20`
                  : recordedCount
                    ? `${recordedCount} of ${tests.length}`
                    : "Add them",
              ),
            },
          ]
        : []),
      ...(minutes > 0
        ? [
            {
              label: "Studied",
              value: (
                <span className="inline-flex items-center max-lg:min-h-11">
                  {duration(minutes)}
                </span>
              ),
            },
          ]
        : []),
    ];
  }

  function noSlides(alone: boolean) {
    if (alone)
      return canEdit
        ? "Add a teacher to this course under Semesters first. Then you can add slides."
        : "This course has no teacher yet. Ask your class representative to add one, then you can add slides.";
    if (here && here.state !== "archived") return "No slides yet.";
    return here || levels.indexOf(selected) < levels.indexOf(current)
      ? "There are no slides from that semester."
      : "Slides appear when this course starts.";
  }
}

function credits(value: string | number | null | undefined) {
  if (!value) return null;
  return Number(value) + (Number(value) === 1 ? " credit" : " credits");
}
