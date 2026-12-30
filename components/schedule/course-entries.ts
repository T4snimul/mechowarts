import { many, partsOf } from "@/components/questions/question-lists";
import type { courseBooks } from "@/db/schema";
import type { Shelf } from "@/lib/lessons/study-plan";
import type { NoteRow } from "@/lib/notes/data";
import { examName, questionsHref } from "@/lib/questions/marking";
import {
  inPaper,
  paperId,
  papersOf,
  type CourseQuestions,
} from "@/lib/questions/practice";
import {
  formatDateLabel,
  formatTime12,
  utcMilliseconds,
} from "@/lib/schedule/dates";
import { drivePreviewUrl } from "@/lib/schedule/drive";
import type { Chapter } from "@/lib/schedule/topics";
import type { LectureSlideView, SubmissionKind } from "@/lib/schedule/types";
import { submissionKinds } from "@/lib/submissions/words";
import type { CourseEntry } from "./course-found";

const line = (...parts: (string | false | null | undefined)[]) =>
  parts.filter(Boolean).join(" · ");
const bare = (text: string) => text.replace(/\.$/, "");

/** Everything in the tabs of a course, for its search. */
export function courseEntries({
  course,
  href,
  shelves,
  questions,
  slides,
  books,
  notes,
  teachers,
  submissions,
  chapters,
  now,
}: {
  course: string;
  /** The page of the course, which every link adds to. */
  href: string;
  shelves: Shelf[];
  questions: CourseQuestions | null;
  slides: LectureSlideView[];
  books: Pick<typeof courseBooks.$inferSelect, "title" | "author" | "url">[];
  notes: Pick<NoteRow, "id" | "title" | "topics" | "mine" | "owner">[];
  teachers: { id: string; teacherName: string }[];
  submissions: {
    id?: string;
    kind: SubmissionKind;
    title: string;
    details: string | null;
    dueDate: string;
    dueTime: string;
    files: { name: string }[];
  }[];
  chapters: Chapter[];
  /** In milliseconds. */
  now: number;
}): CourseEntry[] {
  const topics = new Map(
    chapters.flatMap((chapter) =>
      chapter.topics.map(({ key, text }) => [key, bare(text)] as const),
    ),
  );
  const teacherOf = new Map(
    teachers.map(({ id, teacherName }) => [id, teacherName]),
  );
  const from = "course";
  return [
    ...shelves.flatMap(({ title: chapter, lessons }) =>
      lessons.map(({ id, title, minutes, done, steps, topics }) => ({
        tab: "lessons" as const,
        title,
        detail: line(
          done === steps
            ? "Done"
            : done
              ? `${done} of ${steps} steps done`
              : minutes + " min",
          topics.map(({ text }) => text).join(", "),
        ),
        words: chapter,
        href: href + "&lesson=" + id,
      })),
    ),
    ...(questions ? partsOf(questions) : []).map((part) => ({
      tab: "questions" as const,
      title: part.name,
      detail: line(many(part.rows.length), part.chapter),
      href: questionsHref({ course, topic: part.id, from }),
    })),
    ...(questions ? papersOf(questions.rows) : []).map((paper) => ({
      tab: "questions" as const,
      title: `${examName(paper.exam)} ${paper.year}`,
      detail: many(inPaper(questions!.rows, paperId(paper)).length),
      href: questionsHref({ course, paper: paperId(paper), from }),
    })),
    ...slides.map(({ title, driveUrl, teacherAssignmentId, topicKeys }) => ({
      tab: "materials" as const,
      title,
      detail: line(
        "Slides",
        teacherOf.get(teacherAssignmentId),
        topicKeys.flatMap((key) => topics.get(key) ?? []).join(", "),
      ),
      url: drivePreviewUrl(driveUrl) ?? driveUrl,
    })),
    ...books.map(({ title, author, url }) => ({
      tab: "materials" as const,
      title,
      detail: line("Book", author),
      ...(url
        ? { url: drivePreviewUrl(url) ?? url }
        : { stay: href + "&tab=materials&part=book" }),
    })),
    ...notes.map(({ id, title, topics, mine, owner }) => ({
      tab: "materials" as const,
      title,
      detail: line("Notes", mine ? "You" : owner.name, topics.join(", ")),
      href: href + "&note=" + id,
    })),
    ...submissions.map((submission) => {
      const { id, kind, title, details, dueDate, dueTime, files } = submission;
      const over = utcMilliseconds(dueDate, dueTime) <= now;
      return {
        tab: "submissions" as const,
        title,
        detail: line(
          submissionKinds[kind],
          `${over ? "Was due" : "Due"} ${formatDateLabel(dueDate)}, ${formatTime12(dueTime)}`,
        ),
        words: [details, ...files.map(({ name }) => name)].join(" "),
        stay: href + (id ? "&submission=" + id : "&tab=submissions"),
      };
    }),
    ...chapters.flatMap(({ title: chapter, topics }) =>
      topics.map(({ key, text }) => ({
        tab: "syllabus" as const,
        title: bare(text),
        detail: chapter,
        stay: href + "&topic=" + key,
      })),
    ),
  ];
}
