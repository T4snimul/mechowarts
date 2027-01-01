import "server-only";
import { and, asc, desc, eq, exists, inArray, ne, or, sql } from "drizzle-orm";
import { z } from "zod";
import { getScheduleDb } from "@/db";
import {
  courseBooks,
  courses,
  curriculum,
  lectureSlides,
  noteLinks,
  notePages,
  notePurchases,
  notes,
  semesters,
} from "@/db/schema";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { openFile } from "@/lib/storage";
import { studentDirectory } from "@/lib/student-directory";
import { pageKey } from "./words";

const MOST = 200;

const rollOf = (access: ScheduleAccess) => access.studentId.slice(8);

/** Names, the pictures this student may see, and who can't answer a buyer. */
export async function owners(viewer: string) {
  const { people, incomplete } = await studentDirectory(viewer);
  const byRoll = new Map(people.map((person) => [person.roll, person]));
  return {
    /** The roll stands in for a missing name. */
    person: (roll: string) => ({
      roll,
      name: byRoll.get(roll)?.name ?? roll,
      image: byRoll.get(roll)?.image ?? null,
    }),
    /** Somebody we may only have missed is not away. */
    away: (roll: string) => !incomplete && !byRoll.has(roll),
  };
}

/**
 * The notes of a course, newest first, and what this student did with each.
 * Their own show in every state, and so does what they paid for. Nothing when
 * the course is not one of the degree, because then it can't have notes.
 */
export async function courseNotes(access: ScheduleAccess, code: string) {
  const roll = rollOf(access);
  const db = getScheduleDb();
  const payments = (state: "paid" | "waiting") =>
    sql<number>`(select count(*) from ${notePurchases} where ${notePurchases.noteId} = ${notes.id} and ${notePurchases.state} = ${state})`.mapWith(
      Number,
    );
  const rows = await db
    .select({
      note: {
        id: notes.id,
        roll: notes.roll,
        title: notes.title,
        topics: notes.topics,
        price: notes.price,
        state: notes.state,
      },
      bought: notePurchases.state,
      sold: payments("paid"),
      waiting: payments("waiting"),
    })
    .from(curriculum)
    .leftJoin(
      notes,
      and(
        eq(notes.courseCode, curriculum.code),
        or(
          eq(notes.state, "published"),
          eq(notes.roll, roll),
          exists(
            db
              .select({ one: sql`1` })
              .from(notePurchases)
              .where(
                and(
                  eq(notePurchases.noteId, notes.id),
                  eq(notePurchases.roll, roll),
                ),
              ),
          ),
        ),
      ),
    )
    .leftJoin(
      notePurchases,
      and(eq(notePurchases.noteId, notes.id), eq(notePurchases.roll, roll)),
    )
    .where(eq(curriculum.code, code))
    .orderBy(desc(notes.createdAt))
    .limit(MOST);
  if (!rows.length) return null;
  const found = rows.flatMap(({ note, ...row }) =>
    note ? [{ ...note, ...row }] : [],
  );
  if (!found.length) return [];
  const { person, away } = await owners(roll);
  return (
    found
      .map(({ roll: owner, sold, waiting, ...row }) => {
        const mine = owner === roll;
        return {
          ...row,
          mine,
          owner: person(owner),
          away: row.price !== null && !mine && away(owner),
          // Nobody else needs to know how many students paid.
          sold: mine ? sold : 0,
          waiting: mine ? waiting : 0,
        };
      })
      // Nobody new should send money to an owner who can't answer. The
      // administrator still finds the note, to delete it.
      .filter(
        (row) => !row.away || row.bought || access.isAdmin || access.readsAll,
      )
  );
}
export type NoteRow = NonNullable<
  Awaited<ReturnType<typeof courseNotes>>
>[number];

/**
 * The names of the notes of some courses, for a search. It has the same ones as
 * the pages of the courses, except what was bought from somebody who left.
 */
export async function courseNoteTitles(
  access: ScheduleAccess,
  codes: string[],
  { people, incomplete }: Awaited<ReturnType<typeof studentDirectory>>,
) {
  if (!codes.length) return [];
  const roll = rollOf(access);
  const rows = await getScheduleDb()
    .select({
      id: notes.id,
      courseCode: notes.courseCode,
      title: notes.title,
      topics: notes.topics,
      price: notes.price,
      roll: notes.roll,
    })
    .from(notes)
    .where(
      and(
        inArray(notes.courseCode, codes),
        or(eq(notes.state, "published"), eq(notes.roll, roll)),
      ),
    )
    .orderBy(desc(notes.createdAt))
    .limit(MOST);
  const here = new Set(people.map((person) => person.roll));
  return rows
    .filter(
      (row) =>
        row.price === null ||
        row.roll === roll ||
        incomplete ||
        here.has(row.roll) ||
        access.isAdmin ||
        access.readsAll,
    )
    .map(({ id, courseCode, title, topics }) => ({
      id,
      courseCode,
      title,
      topics,
    }));
}

/** The note, if this person may know about it, and what they may do. */
export async function noteAccess(access: ScheduleAccess, id: string) {
  if (!z.uuid().safeParse(id).success) return null;
  const roll = rollOf(access);
  const [row] = await getScheduleDb()
    .select({ note: notes, purchase: notePurchases })
    .from(notes)
    .leftJoin(
      notePurchases,
      and(eq(notePurchases.noteId, notes.id), eq(notePurchases.roll, roll)),
    )
    .where(eq(notes.id, id));
  if (!row) return null;
  const mine = row.note.roll === roll;
  const paid = row.purchase?.state === "paid";
  const known =
    mine ||
    !!row.purchase ||
    row.note.state === "published" ||
    (access.isAdmin && row.note.state !== "draft");
  return known ? { ...row, mine, full: mine || paid || access.isAdmin } : null;
}

/** Everything on one note's page. Pages themselves are asked for one by one. */
export async function loadNote(access: ScheduleAccess, id: string) {
  const found = await noteAccess(access, id);
  if (!found) return null;
  const { note, purchase, mine, full } = found;
  const db = getScheduleDb();
  const paid = note.price !== null;
  const [[course], links, pages, sales, { person, away }] = await Promise.all([
    db
      .select({
        code: curriculum.code,
        title: curriculum.title,
        level: curriculum.level,
        type: curriculum.type,
      })
      .from(curriculum)
      .where(eq(curriculum.code, note.courseCode)),
    db
      .select({
        slideId: noteLinks.slideId,
        bookId: noteLinks.bookId,
        title: sql<string>`coalesce(${noteLinks.title}, ${lectureSlides.title}, ${courseBooks.title})`,
        url: sql<
          string | null
        >`coalesce(${noteLinks.url}, ${lectureSlides.driveUrl}, ${courseBooks.url})`,
      })
      .from(noteLinks)
      .leftJoin(lectureSlides, eq(lectureSlides.id, noteLinks.slideId))
      .leftJoin(courseBooks, eq(courseBooks.id, noteLinks.bookId))
      .where(eq(noteLinks.noteId, note.id))
      .orderBy(asc(noteLinks.position)),
    paid
      ? db
          .select({
            page: notePages.page,
            width: notePages.width,
            height: notePages.height,
          })
          .from(notePages)
          .where(eq(notePages.noteId, note.id))
          .orderBy(asc(notePages.page))
      : [],
    paid && (mine || access.isAdmin)
      ? db
          .select({
            roll: notePurchases.roll,
            price: notePurchases.price,
            reference: notePurchases.reference,
            state: notePurchases.state,
          })
          .from(notePurchases)
          .where(eq(notePurchases.noteId, note.id))
          .orderBy(asc(notePurchases.createdAt))
      : [],
    owners(rollOf(access)),
  ]);
  const ownerAway = paid && !mine && away(note.roll);
  const waiting = sales.filter(({ state }) => state === "waiting");
  return {
    id: note.id,
    title: note.title,
    topics: note.topics,
    about: note.about,
    state: note.state,
    driveUrl: note.driveUrl,
    price: note.price,
    // Buyers need it to pay. Nobody should, while the owner can't answer.
    payTo: ownerAway ? null : note.payTo,
    ownerAway,
    /** For the administrator, before they delete it. */
    buyers: {
      paid: sales.filter(({ state }) => state === "paid").length,
      waiting: waiting.length,
    },
    /** Payments the owner compares with their bKash. */
    payments: mine
      ? waiting.map(({ roll, price, reference }) => ({
          buyer: person(roll),
          price,
          reference,
        }))
      : [],
    course,
    owner: person(note.roll),
    links: links.map(({ slideId, bookId, ...link }) => ({
      ...link,
      kind: slideId
        ? ("slide" as const)
        : bookId
          ? ("book" as const)
          : ("link" as const),
      id: slideId ?? bookId,
    })),
    pages,
    mine,
    full,
    admin: access.isAdmin,
    purchase: purchase && {
      state: purchase.state,
      reference: purchase.reference,
    },
  };
}
export type NoteView = NonNullable<Awaited<ReturnType<typeof loadNote>>>;

/** One encrypted page, only for someone who may see it. */
export async function lockedPage(
  access: ScheduleAccess,
  id: string,
  page: number,
) {
  const found = await noteAccess(access, id);
  if (!found || (page !== 1 && !found.full)) return null;
  return openFile(pageKey(found.note.id, page));
}

/** Slides and books of a course that this student can already open. */
export async function courseFiles(access: ScheduleAccess, code: string) {
  const series = access.series.map((row) => row.code);
  if (!series.length) return { slides: [], books: [] };
  const db = getScheduleDb();
  const here = db
    .select({ id: courses.id })
    .from(courses)
    .innerJoin(semesters, eq(semesters.id, courses.semesterId))
    .where(
      and(
        eq(courses.code, code),
        inArray(semesters.seriesCode, series),
        ne(semesters.state, "draft"),
      ),
    );
  const [slides, books] = await Promise.all([
    db
      .select({ id: lectureSlides.id, title: lectureSlides.title })
      .from(lectureSlides)
      .where(inArray(lectureSlides.courseId, here))
      .orderBy(asc(lectureSlides.sortOrder), asc(lectureSlides.title)),
    db
      .select({ id: courseBooks.id, title: courseBooks.title })
      .from(courseBooks)
      .where(inArray(courseBooks.courseId, here))
      .orderBy(asc(courseBooks.title)),
  ]);
  return { slides, books };
}

/** Payments the bell should mention: to check, or just answered. */
export async function purchaseNews(roll: string, since: Date) {
  return getScheduleDb()
    .select({
      noteId: notes.id,
      title: notes.title,
      owner: notes.roll,
      buyer: notePurchases.roll,
      price: notePurchases.price,
      reference: notePurchases.reference,
      state: notePurchases.state,
      at: sql<string>`coalesce(${notePurchases.decidedAt}, ${notePurchases.createdAt})`,
    })
    .from(notePurchases)
    .innerJoin(notes, eq(notes.id, notePurchases.noteId))
    .where(
      and(
        sql`coalesce(${notePurchases.decidedAt}, ${notePurchases.createdAt}) > ${since.toISOString()}::timestamptz`,
        or(
          and(eq(notes.roll, roll), eq(notePurchases.state, "waiting")),
          and(eq(notePurchases.roll, roll), ne(notePurchases.state, "waiting")),
        ),
      ),
    );
}
export type PurchaseNews = Awaited<ReturnType<typeof purchaseNews>>[number];
