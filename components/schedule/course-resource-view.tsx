import { ArrowLeft, Timer } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { unlocked } from "@/lib/course-access/data";
import { freeLessons } from "@/lib/course-access/lesson";
import { checkoutHref } from "@/lib/course-access/rules";
import SendChallenge from "@/components/challenges/send-challenge";
import PageHeader from "@/components/shared/page-header";
import ProgressTrack from "@/components/shared/progress-track";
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
  everyEntry,
  labsAttended,
  ownClasses,
} from "@/lib/schedule/attendance";
import { testHref } from "@/lib/notifications/schedule-news";
import { computeCourseAverage } from "@/lib/schedule/average";
import { marksIssue, testDate } from "@/lib/schedule/class-tests";
import { teachingWeekStarts } from "@/lib/schedule/calendar";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import { todayInDhaka } from "@/lib/schedule/dates";
import { labLabels } from "@/lib/schedule/groups";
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
  studyPlan,
  testLessons,
} from "@/lib/lessons/study-plan";
import { submissionsOf } from "@/lib/submissions/list";
import type { SemesterData } from "@/lib/schedule/types";
import { courseQuestions } from "@/lib/questions/practice";
import { courseNotes } from "@/lib/notes/data";
import { vaultReady } from "@/lib/notes/vault";
import AgainRows from "@/components/lessons/again-rows";
import LessonView from "@/components/lessons/lesson-view";
import CourseNote from "@/components/notes/course-note";
import CourseNotes from "@/components/notes/course-notes";
import { courseEntries } from "./course-entries";
import CourseLessons from "./course-lessons";
import CourseQuestions from "./course-questions";
import CourseStudy from "./course-study";
import CourseSubmissions, { type ClassTime } from "./course-submissions";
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

/** Every class with its periods, so that a deadline can be in one of them. */
const classTimes = (data: SemesterData): ClassTime[] =>
  everyEntry(data).map((entry) => ({
    date: entry.date,
    firstPeriod: entry.firstPeriod,
    periodCount: entry.periodCount,
    name:
      (entry.kind === "test" ? "CT: " : "") +
      entry.courseCode +
      (entry.labGroup ? ` (${labLabels[entry.labGroup]})` : ""),
  }));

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
    // Attendance, class tests and marks.
    own && (type === "lab" || course)
      ? loadSemesterData(own, access.studentId, true)
      : null,
    // What to hand in, for whoever does not study in this semester now.
    !own && here && opened ? loadSemesterData(here, null, true) : null,
    // What is finished of the lessons. An open lesson loads its own.
    course && !lessonId && hasLessons ? loadSteps(viewer) : undefined,
    course && !lessonId && hasLessons ? dueLessons(rollOf(viewer)) : [],
    course && !lessonId && playable ? courseQuestions(viewer, course) : null,
    course && !lessonId ? unlocked(viewer, course) : true,
    // Students of every series share these.
    course && !lessonId && !guestMode() ? courseNotes(viewer, course) : null,
  ]);
  const now = clock();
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
      <div className="mx-auto flex max-w-[70rem] flex-col gap-8">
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
    <div className="mx-auto flex max-w-[70rem] flex-col gap-8">
      {missing && (
        <p role="status" className="bg-selected rounded-md px-4 py-3 text-base">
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
        data && type === "lab" && "id" in c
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
    const labs = sum((c) => c.labs?.total ?? 0);
    // Everyone takes only one of the electives.
    const electives = rows.filter((c) => "elective" in c && c.elective).length;
    const taken = rows.length - Math.max(0, electives - 1);
    const progress = labs
      ? `You were at ${sum((c) => c.labs?.done ?? 0)} of ${labs} labs so far.`
      : !here || !total || type === "lab"
        ? ""
        : learnedTopics
          ? `You learned ${sum((c) => c.learned)} of ${total} topics so far.`
          : `${sum((c) => c.taught)} of ${total} topics taught so far.`;
    return (
      <>
        <PageHeader
          title={
            rows.length
              ? taken +
                " " +
                (taken === 1
                  ? type === "lab"
                    ? "sessional"
                    : "theory"
                  : plural) +
                " in " +
                selected
              : "No " + plural + " in " + selected + " yet"
          }
          detail={
            !rows.length
              ? "Choose another semester to see its courses."
              : electives > 1
                ? `${taken - 1} for everyone, and one of the ${electives} electives.`
                : progress
          }
          actions={pickers}
        />
        {!!rows.length && (
          <ul className="border-line divide-line divide-y border-y">
            {rows.map((c, i) => renderRow(c, all[i]))}
          </ul>
        )}
      </>
    );
  }

  function renderRow(
    c: (typeof rows)[number],
    { topics, taught, learned, labs }: ReturnType<typeof counts>,
  ) {
    const assigned = "teachers" in c ? c.teachers : [];
    const editor = editorFor(c);
    const lessons = lessonsOf(c.code).length;
    return (
      <li key={c.code} className="flex items-center gap-2">
        <Link
          href={base + "&course=" + encodeURIComponent(c.code)}
          data-guide="course"
          className="group grid min-w-0 flex-1 gap-x-8 gap-y-2 py-4 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-center"
        >
          <span className="min-w-0">
            <span className="block text-base font-semibold group-hover:underline group-hover:underline-offset-4">
              {c.title}
            </span>
            <span className="text-muted-foreground block text-sm">
              {[
                c.code,
                credits(c.credits),
                "elective" in c && c.elective && "Elective",
                lessons && lessons + (lessons === 1 ? " lesson" : " lessons"),
              ]
                .filter(Boolean)
                .join(" · ")}
            </span>
            <TeacherNames
              teachers={assigned}
              empty=""
              className="text-muted-foreground mt-1.5 text-sm"
            />
          </span>
          {labs?.total ? (
            countBar(labs.done, labs.total, "labs", "attended")
          ) : here && topics.length > 0 ? (
            learnedTopics ? (
              countBar(
                learned,
                topics.length,
                "topics",
                "learned",
                editable ? taught + " taught in class" : undefined,
              )
            ) : (
              countBar(taught, topics.length, "topics", "taught")
            )
          ) : (
            <span className="text-muted-foreground text-sm">
              {topics.length
                ? counted(topics.length, "topic")
                : c.syllabus?.trim()
                  ? ""
                  : "No syllabus yet"}
            </span>
          )}
        </Link>
        {editor && topics.length > 0 && (
          <CourseQuickActions
            code={c.code}
            editor={editor}
            teachers={assigned}
            keys={topics.map((t) => t.key)}
          />
        )}
      </li>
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
        <div className="flex flex-col gap-3">
          <PageHeader
            eyebrow={
              <span className="flex flex-wrap items-center gap-x-4">
                <Link href={base} className="section-link">
                  <ArrowLeft aria-hidden className="size-4" />
                  All {plural} in {selected}
                </Link>
                <span>
                  {[c.code, credits(c.credits), c.contact]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              </span>
            }
            title={c.title}
            actions={
              (own || editors) && (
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
                  {editors}
                </>
              )
            }
          />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <TeacherNames teachers={assigned} empty="" className="text-base" />
            {"id" in c && renderOwnLine(c.id, calendar, labs)}
          </div>
          {data && upcoming && (
            <CourseTest
              data={data}
              upcoming={upcoming}
              topics={testTopics}
              study={study}
              href={page}
              today={todayInDhaka(now)}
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
              free={full ? undefined : freeLessons(c.code).map((l) => l.id)}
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
            <div className="border-line divide-line divide-y border-y">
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
                editor={runs}
                now={now.getTime()}
              />
            )
          }
          syllabus={
            topics.length ? (
              <>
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
              </>
            ) : (
              <p className="text-muted-foreground max-w-prose text-base whitespace-pre-line">
                {c.syllabus?.trim() || "No syllabus yet."}
              </p>
            )
          }
        />
      </>
    );
  }

  /**
   * What the student keeps about this course, each where it is changed. A
   * sessional has its attendance in the bar below.
   */
  function renderOwnLine(
    id: string,
    calendar: string,
    labs: ReturnType<typeof counts>["labs"],
  ) {
    if (!data)
      return (
        calendar && (
          <Link href={calendar} className="section-link w-fit text-base">
            See its classes
          </Link>
        )
      );
    const { attended, recorded } = attendanceStats(
      courseSessions(data, id, classes, now),
      todayInDhaka(now),
      0,
    );
    const tests = visibleTests(data).filter(
      (test) => test.courseId === id && test.state !== "cancelled",
    );
    const { displayAverage, recordedCount } = computeCourseAverage(
      tests.map((test) => test.id),
      data.results,
    );
    const today = todayInDhaka(now);
    const marked = new Set(data.results.map((result) => result.classTestId));
    const over = tests
      .map((test) => ({ ...test, date: testDate(data, test) }))
      .filter((test) => !marksIssue(test.date, today))
      .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
    const unmarked = over.find((test) => !marked.has(test.id));
    return (
      <p className="flex flex-wrap gap-x-4 text-base tabular-nums">
        <Link href={calendar} className="section-link">
          {labs?.total || (!labs && recorded) ? (
            <span>
              <span className="sr-only">You were at </span>
              {labs
                ? `${labs.done} of ${counted(labs.total, "lab")}`
                : `${attended} of ${counted(recorded, "class", "classes")}`}
            </span>
          ) : (
            "See its classes"
          )}
        </Link>
        {over.length > 0 && (
          <Link
            href={
              unmarked
                ? testHref(unmarked.id)
                : "/dashboard/schedule/exam-schedule?board=test&list=past"
            }
            className="section-link"
          >
            {displayAverage
              ? `${displayAverage} of 20 in tests`
              : recordedCount
                ? `${recordedCount} of ${tests.length} test marks`
                : "Add your test marks"}
          </Link>
        )}
        {minutes > 0 && (
          <span className="text-muted-foreground flex min-h-8 items-center text-sm max-lg:min-h-11">
            {duration(minutes)} of study
          </span>
        )}
      </p>
    );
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

/** How far a course is, for a row of the list. */
function countBar(
  done: number,
  total: number,
  things: string,
  what: string,
  note?: string,
) {
  return (
    <span className="flex flex-col gap-1.5">
      <span className="text-muted-foreground text-sm tabular-nums">
        {done === total
          ? `All ${total} ${things} ${what}`
          : `${done} of ${total} ${things} ${what}`}
        {note && " · " + note}
      </span>
      <ProgressTrack plain done={done} total={total} />
    </span>
  );
}
