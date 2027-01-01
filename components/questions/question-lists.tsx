import { lessonCounts } from "@/app/dashboard/questions/lessons";
import type { ReactNode } from "react";
import ListRow from "@/components/shared/list-row";
import {
  allOf,
  examName,
  questionsHref,
  type Exam,
} from "@/lib/questions/marking";
import {
  inPaper,
  paperId,
  papersOf,
  pickRows,
  topicId,
  type CourseQuestions,
} from "@/lib/questions/practice";
import { counted } from "@/lib/schedule/names";
import QuestionChapters from "./question-chapters";
import Squares from "./squares";

type Rows = CourseQuestions["rows"];

/** The topics of a course that have questions, and the questions of none. */
export const partsOf = ({
  topics,
  rows,
}: Pick<CourseQuestions, "topics" | "rows">) =>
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

export const many = (count: number) => counted(count, "question");
export const triedOf = (rows: Rows) =>
  rows.filter((row) => row.right !== null).length;

/** Where to go on in a list: at its first new question. */
export const goOn = (rows: Rows) =>
  Math.max(
    0,
    rows.findIndex((row) => row.right === null),
  ) + 1;

type List = {
  course: string;
  questions: CourseQuestions;
  /** "course" when it is on the page of the course, for the way back. */
  from?: "course";
};

/**
 * The questions of a course by topic. Each chapter folds into one line, and
 * only the one that was practised last is open.
 */
export function TopicList({
  course,
  questions,
  from,
  note,
  beside,
}: List & {
  /** Stands beside the button that opens all chapters. */
  note?: ReactNode;
  /** That button goes to the end of the row above, as in `Chapters`. */
  beside?: boolean;
}) {
  const parts = partsOf(questions);
  const lessons = lessonCounts(course, questions.chapters);
  const chapters = [...new Set(parts.map(({ chapter }) => chapter))].map(
    (title) => {
      const topics = parts.filter(({ chapter }) => chapter === title);
      const rows = topics.flatMap((topic) => topic.rows);
      const tried = triedOf(rows);
      return {
        title,
        last: Math.max(...rows.map(({ triedAt }) => triedAt?.getTime() ?? 0)),
        progress: tried
          ? `${tried} of ${rows.length} tried`
          : many(rows.length),
        squares: <Squares rows={rows} />,
        content: (
          <ul className="divide-line divide-y">
            {topics.map((topic) => (
              <ListRow
                key={topic.id}
                guide="question-topic"
                href={questionsHref({
                  course,
                  topic: topic.id,
                  n: goOn(topic.rows),
                  from,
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
          </ul>
        ),
      };
    },
  );
  const latest = Math.max(...chapters.map(({ last }) => last));
  return (
    <QuestionChapters
      key={course}
      chapters={chapters.map(({ title, progress, squares, content }) => ({
        title,
        progress,
        squares,
        content,
      }))}
      first={chapters.findIndex(({ last }) => last === latest)}
      note={note}
      beside={beside}
    />
  );
}

/** Every paper of one kind of exam, newest first, and all of them together. */
export function PaperList({
  course,
  questions: { rows },
  exam,
  from,
}: List & { exam: Exam }) {
  const papers = papersOf(rows).filter((paper) => paper.exam === exam);
  const all = pickRows(rows, [], { exam });
  return (
    <ul className="border-line divide-line divide-y border-t">
      {papers.length > 1 && (
        <ListRow
          href={questionsHref({ course, exam, n: goOn(all), from })}
          title={allOf(exam)}
          detail={`${many(all.length)}, topic by topic`}
          aside={<Tried rows={all} />}
        />
      )}
      {papers.map((paper) => {
        const own = inPaper(rows, paperId(paper));
        return (
          <ListRow
            key={paperId(paper)}
            href={questionsHref({
              course,
              paper: paperId(paper),
              n: goOn(own),
              from,
            })}
            title={`${examName(exam)} ${paper.year}`}
            detail={many(own.length)}
            aside={<Tried rows={own} />}
          />
        );
      })}
    </ul>
  );
}

function Tried({ rows }: { rows: Rows }) {
  const tried = triedOf(rows);
  if (!tried) return null;
  return (
    <>
      <span className="block font-semibold">{tried} tried</span>
      <span className="text-muted-foreground">
        {rows.filter((row) => row.right).length} right
      </span>
    </>
  );
}
