import "server-only";
import { asc, inArray } from "drizzle-orm";
import curriculum from "@/data/curriculum.json";
import faculty from "@/data/ruet-faculty.json";
import directory from "@/data/ruet-staff.json";
import contacts from "@/data/ruet-teacher-contacts.json";
import { roomOf } from "@/app/dashboard/family/contact-lines";
import { getScheduleDb } from "@/db";
import { courseBooks } from "@/db/schema";
import { clock } from "@/lib/clock";
import { chatContacts } from "@/lib/friends/data";
import { lessons } from "@/lib/lessons/lessons";
import { courseNoteTitles } from "@/lib/notes/data";
import type { ScheduleAccess } from "@/lib/schedule/access";
import {
  formatDateLabel,
  formatTime12,
  formatTimeRange,
  todayInDhaka,
  utcMilliseconds,
} from "@/lib/schedule/dates";
import { drivePreviewUrl } from "@/lib/schedule/drive";
import { courseHref } from "@/lib/schedule/machines";
import { assessments, overview } from "@/lib/schedule/overview";
import {
  getSemesterOptions,
  loadSemesterData,
  semesterCourseIds,
} from "@/lib/schedule/queries";
import type { SemesterData } from "@/lib/schedule/types";
import { studentDirectory } from "@/lib/student-directory";
import { getStaffRows } from "@/lib/student-profile-data";
import type { ComingUp, Findable, GoToIndex } from "./types";

const line = (...parts: (string | false | null | undefined)[]) =>
  parts.filter(Boolean).join(" · ");
const bare = (text: string) => text.replace(/\.$/, "");
const rollOf = (access: ScheduleAccess) => access.studentId.slice(8);

/** A part that can't be loaded must not take the rest of the search away. */
const soft = <T>(ask: Promise<T>, otherwise: T) =>
  ask.catch((error) => {
    console.error(
      "Go to could not load a part:",
      error instanceof Error ? error.message : "unknown error",
    );
    return otherwise;
  });

/**
 * Everything a student may jump to, for "Go to". It is asked for once it is
 * opened, and searched in the browser.
 */
export async function goToIndex(
  access: ScheduleAccess,
  now = clock(),
): Promise<GoToIndex> {
  const active = access.ownSeriesConfigured
    ? (await getSemesterOptions(access.ownSeries, false)).find(
        ({ state }) => state === "active",
      )
    : undefined;
  const people = soft(studentDirectory(rollOf(access)), {
    people: [],
    incomplete: true,
  });
  const [data, books, students, staff] = await Promise.all([
    active
      ? loadSemesterData(active, access.studentId, true, true, true)
      : null,
    active
      ? soft(
          getScheduleDb()
            .select({
              courseId: courseBooks.courseId,
              title: courseBooks.title,
              author: courseBooks.author,
              url: courseBooks.url,
            })
            .from(courseBooks)
            .where(inArray(courseBooks.courseId, semesterCourseIds(active.id)))
            .orderBy(asc(courseBooks.title)),
          [],
        )
      : [],
    soft(studentsFor(access, people), []),
    soft(getStaffRows(), []),
  ]);
  const notes = data
    ? await soft(
        courseNoteTitles(
          access,
          data.courses.map(({ code }) => code),
          await people,
        ),
        [],
      )
    : [];
  // The theories first, as in the menu.
  const courses = (data?.courses ?? []).toSorted(
    (a, b) => Number(a.type === "lab") - Number(b.type === "lab"),
  );
  return {
    courses: courses.map(({ id, code, title, type }) => ({
      id,
      code,
      title,
      type,
    })),
    next: data ? comingUp(data, access, now) : [],
    found: [
      ...(data ? dates(data, access, now) : []),
      ...lessonsFor(courses),
      ...courses.flatMap((course) => [
        ...topicsOf(course),
        ...materialsOf(
          course,
          books.filter(({ courseId }) => courseId === course.id),
          notes.filter(({ courseCode }) => courseCode === course.code),
        ),
      ]),
      ...otherCourses(courses),
      ...teachersFor(courses),
      ...staffOf(staff),
      ...students,
    ],
  };
}

type Course = SemesterData["courses"][number];

function comingUp(
  data: SemesterData,
  access: ScheduleAccess,
  now: Date,
): ComingUp[] {
  const today = todayInDhaka(now);
  const { agenda, next } = overview(data, access.ownGroup, today, now);
  return [
    ...agenda.map((item) => ({ item, date: today })),
    ...(next?.items ?? []).map((item) => ({ item, date: next!.date })),
  ].flatMap(({ item, date }) => {
    const href = item.course ?? item.href;
    if (!href) return [];
    return {
      title: item.title,
      detail: line(
        item.kind,
        date !== today && formatDateLabel(date).replace(/ \d{4}$/, ""),
        item.end
          ? formatTimeRange(item.time, item.end)
          : formatTime12(item.time),
        item.room,
      ),
      href,
      code: item.code,
      ends: utcMilliseconds(date, item.end || item.time),
    };
  });
}

/** Class tests, exams and deadlines that are still to come. */
function dates(
  data: SemesterData,
  access: ScheduleAccess,
  now: Date,
): Findable[] {
  return assessments(data, access.ownGroup, undefined, undefined, now)
    .filter(
      ({ date, time, end }) =>
        utcMilliseconds(date, end || time) > now.getTime(),
    )
    .toSorted((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
    .map((item) => ({
      kind: "date" as const,
      title: item.title,
      detail: line(
        item.kind,
        formatDateLabel(item.date).replace(/ \d{4}$/, ""),
        formatTime12(item.time),
        item.room,
      ),
      words: [
        item.code,
        item.due ? "deadline submission hand in" : "exam",
        item.kind === "Class test" && "ct",
        item.topics,
      ]
        .filter(Boolean)
        .join(" "),
      code: item.code,
      href:
        item.course ??
        item.href ??
        "/dashboard/schedule/exam-schedule?board=lab-finals",
    }));
}

const known = new Map(curriculum.map((course) => [course.code, course]));

/** Every lesson. Those of the student's own courses come first. */
function lessonsFor(own: Course[]): Findable[] {
  const codes = new Map(own.map((course) => [course.code, course]));
  const all = lessons.flatMap((lesson): Findable[] => {
    const mine = codes.get(lesson.course);
    const other = known.get(lesson.course);
    const course = mine ?? other;
    if (!course) return [];
    return [
      {
        kind: "lesson",
        title: lesson.title,
        detail: line(
          course.title,
          Math.max(1, Math.round(lesson.track.seconds / 60)) + " min",
        ),
        words: [
          lesson.course,
          ...lesson.topics,
          ...lesson.scenes.map(({ title }) => title),
          // It often has the short name, such as "bode-stability".
          lesson.id,
        ].join(" "),
        code: lesson.course,
        href:
          hrefOf(course, mine ? undefined : other?.level) +
          "&lesson=" +
          lesson.id,
        ...(!mine && { other: true }),
      },
    ];
  });
  return all.toSorted((a, b) => Number(!!a.other) - Number(!!b.other));
}

/** The page of a course, which has to know the semester if it is another one. */
const hrefOf = (course: { type: string; code: string }, level?: string) =>
  courseHref({
    code: course.code,
    type: course.type === "lab" ? "lab" : "theory",
  }) + (level ? "&level=" + level : "");

const topicsOf = (course: Course): Findable[] =>
  (course.chapters ?? []).flatMap(({ title, topics }) =>
    topics.map(({ key, text }) => ({
      kind: "topic" as const,
      title: bare(text),
      detail: line(course.title, title !== course.title && title),
      words: course.code,
      code: course.code,
      href: courseHref(course) + "&topic=" + key,
    })),
  );

function materialsOf(
  course: Course,
  books: { title: string; author: string | null; url: string | null }[],
  notes: { id: string; title: string; topics: string[] }[],
): Findable[] {
  const href = courseHref(course);
  const topics = new Map(
    (course.chapters ?? []).flatMap((chapter) =>
      chapter.topics.map(({ key, text }) => [key, bare(text)] as const),
    ),
  );
  const base = { kind: "material" as const, code: course.code };
  return [
    ...course.teachers.flatMap(({ teacherName, slides = [] }) =>
      slides.map(({ title, driveUrl, topicKeys }) => ({
        ...base,
        title,
        detail: line("Slides", course.title, teacherName),
        words: [
          course.code,
          ...topicKeys.flatMap((key) => topics.get(key) ?? []),
        ].join(" "),
        url: drivePreviewUrl(driveUrl) ?? driveUrl,
      })),
    ),
    ...books.map(({ title, author, url }) => ({
      ...base,
      title,
      detail: line("Book", author, course.title),
      words: course.code,
      ...(url
        ? { url: drivePreviewUrl(url) ?? url }
        : { href: href + "&tab=materials&part=book" }),
    })),
    ...notes.map(({ id, title, topics }) => ({
      ...base,
      title,
      detail: line("Notes", course.title),
      words: [course.code, ...topics].join(" "),
      href: href + "&note=" + id,
    })),
  ];
}

const otherCourses = (own: Course[]): Findable[] =>
  curriculum
    .filter(({ code }) => !own.some((course) => course.code === code))
    .map((course) => ({
      kind: "course",
      title: course.title,
      detail: line(course.code, "Semester " + course.level),
      code: course.code,
      lab: course.type === "lab",
      other: true,
      href: hrefOf(course, course.level),
    }));

const rooms = new Map(
  contacts.members.map(({ profile, office }) => [profile, roomOf(office)]),
);
const peoplePage = (page: "teachers" | "staff", name: string) =>
  `/dashboard/family/${page}?q=` + encodeURIComponent(name);

/** Who teaches the student now, then everybody else of the department. */
function teachersFor(courses: Course[]): Findable[] {
  const own = new Map<
    string,
    { photo?: string; codes: Set<string>; letters?: string }
  >();
  for (const { code, teachers } of courses)
    for (const { teacherName, shortName, photo } of teachers) {
      const one = own.get(teacherName) ?? {
        photo,
        letters: shortName,
        codes: new Set<string>(),
      };
      one.codes.add(code);
      own.set(teacherName, one);
    }
  const listed = new Map(faculty.map((one) => [one.fullName, one]));
  const names = new Set([
    ...own.keys(),
    ...faculty.flatMap(({ department, fullName }) =>
      department === "MTE" ? [fullName] : [],
    ),
  ]);
  return [...names].map((name) => {
    const mine = own.get(name);
    const one = listed.get(name);
    return {
      kind: "person",
      title: name,
      detail: line(
        mine ? "Teaches " + [...mine.codes].join(", ") : one?.designation,
        one && rooms.get(one.profile),
      ),
      words: ["teacher", mine?.letters, one?.designation]
        .filter(Boolean)
        .join(" "),
      photo: one?.photo ?? mine?.photo,
      href: peoplePage("teachers", name),
    };
  });
}

const same = (name: string) => name.toLowerCase().replace(/[.\s-]+/g, "");
function staffOf(rows: Awaited<ReturnType<typeof getStaffRows>>): Findable[] {
  const listed = new Set(directory.members.map(({ name }) => same(name)));
  return [
    ...directory.members.map(({ name, role, photo, office }) => ({
      name,
      role,
      photo,
      room: roomOf(office),
    })),
    ...rows
      .filter(({ name }) => !listed.has(same(name)))
      .map(({ name, role }) => ({ name, role, photo: undefined, room: "" })),
  ].map(({ name, role, photo, room }) => ({
    kind: "person",
    title: name,
    detail: line(role ?? "Staff", room),
    words: "staff office",
    photo,
    href: peoplePage("staff", name),
  }));
}

/** The students whom Chat lists too. Nobody else is given away here. */
async function studentsFor(
  access: ScheduleAccess,
  directory: ReturnType<typeof studentDirectory>,
): Promise<Findable[]> {
  const { people } = await directory;
  const listed = new Set(
    await chatContacts(rollOf(access), access.ownSeries, people),
  );
  return people
    .filter(({ roll }) => listed.has(roll))
    .map(({ roll, name, image }) => ({
      kind: "person",
      title: name,
      detail: line("Message", roll),
      words: "student chat " + roll.replace(/^(\d{2})(\d{2})/, "$1-$2-"),
      photo: image ?? undefined,
      href: "/dashboard/chat?thread=" + roll,
    }));
}
