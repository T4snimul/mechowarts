import type { RecordedLesson } from "@/lib/lessons/lessons";
import LessonRow from "./lesson-row";

/** More than this at once looks like a debt. */
const AGAIN = 3;

/** Finished lessons that came back, so that they last until the exam. */
export default function AgainRows({
  lessons,
  href,
}: {
  lessons: RecordedLesson[];
  /** The page of the course, which every lesson adds its name to. */
  href: string;
}) {
  if (!lessons.length) return null;
  const more = lessons.length - AGAIN;
  return (
    <section
      aria-label="To go over again"
      data-guide="again"
      className="sheet flex flex-col gap-3"
    >
      <div>
        <h2 className="text-section">To go over again</h2>
        <p className="text-muted-foreground text-sm">
          The short version and two questions, so that it lasts until the exam.
        </p>
      </div>
      <ul className="border-line divide-line divide-y border-t">
        {lessons.slice(0, AGAIN).map((lesson) => (
          <LessonRow
            key={lesson.id}
            href={href + "&lesson=" + lesson.id + "&again=1"}
            title={lesson.title}
            detail={lesson.topics.join(" · ")}
            aside="1 min"
          />
        ))}
      </ul>
      {more > 0 && (
        <p className="text-muted-foreground text-sm">{more} more after these</p>
      )}
    </section>
  );
}
