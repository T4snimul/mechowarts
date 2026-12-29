import type { ReactNode } from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import LessonPicture from "@/components/lessons/lesson-picture";
import StayLink from "@/components/shared/stay-link";
import { TopicMark } from "@/components/shared/topic-row";
import { Button } from "@/components/ui/button";
import { lessonsOf } from "@/lib/lessons/lessons";
import type { Shelf, StudyLesson } from "@/lib/lessons/study-plan";
import type { TopicStudy } from "@/lib/schedule/topics";
import { cn } from "@/lib/utils";
import { FoldedChapters } from "./chapters";
import Meter from "./meter";

/** So few lessons are all open, whatever chapter they are in. */
const FEW = 6;

/**
 * The lessons of a course by chapter, each with its picture and its topics.
 * Only the chapter to go on with is open at first.
 */
export default function CourseLessons({
  course,
  shelves,
  next,
  href,
  study,
  children,
}: {
  course: string;
  shelves: Shelf[];
  /** The lesson to go on with. */
  next?: StudyLesson;
  /** The page of the course, which every link adds to. */
  href: string;
  /** What the student knows. Nothing for a course that is not theirs. */
  study?: TopicStudy;
  /** Comes before the lessons. */
  children?: ReactNode;
}) {
  const pictures = new Map(
    lessonsOf(course).map((lesson) => [
      lesson.id,
      <LessonPicture key={lesson.id} lesson={lesson} />,
    ]),
  );
  if (!shelves.length)
    return (
      <p className="text-muted-foreground max-w-prose text-base">
        This course has no lessons yet. Look under Materials for slides and
        books.
      </p>
    );
  const finished = (lessons: StudyLesson[]) =>
    lessons.filter(({ done, steps }) => done === steps).length;
  const all = shelves.flatMap(({ lessons }) => lessons);
  return (
    <>
      <div
        data-guide="next-lesson"
        className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4"
      >
        <div className="flex w-full max-w-xl flex-col gap-3">
          <Meter
            label="Finished by you"
            done={finished(all)}
            total={all.length}
            things="lessons"
          />
          {next && (
            <p className="text-base">
              <span className="text-muted-foreground">Next lesson: </span>
              {next.title}
            </p>
          )}
        </div>
        {next && (
          <Button asChild className="max-sm:w-full">
            <Link href={href + "&lesson=" + next.id}>
              <Play aria-hidden />{" "}
              {next.done ? "Continue the lesson" : "Start the next lesson"}
            </Link>
          </Button>
        )}
      </div>
      {children}
      {shelves.length > 1 ? (
        <FoldedChapters
          chapters={shelves.map(({ title, lessons }) => ({
            key: title,
            title,
            progress: progress(lessons),
            content: grid(lessons),
          }))}
          first={
            all.length <= FEW
              ? [...shelves.keys()]
              : shelves.flatMap(({ lessons }, i) =>
                  lessons.some(({ id }) => id === next?.id) ? [i] : [],
                )
          }
          className="pt-3 pb-8"
        />
      ) : (
        <section aria-label={shelves[0].title}>
          {/* One title for all of them would only repeat the tab. */}
          <h2 className="sr-only">
            {shelves[0].title}
            <span>{progress(shelves[0].lessons)}</span>
          </h2>
          {grid(shelves[0].lessons)}
        </section>
      )}
    </>
  );

  function progress(lessons: StudyLesson[]) {
    return `${finished(lessons)} of ${lessons.length} done`;
  }

  function grid(lessons: Shelf["lessons"]) {
    return (
      <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {lessons.map(card)}
      </ul>
    );
  }

  function card({
    id,
    title,
    minutes,
    done,
    steps,
    rare,
    topics,
  }: Shelf["lessons"][number]) {
    const isNext = id === next?.id;
    const over = done === steps;
    return (
      <li
        key={id}
        // On a phone the picture is small, and the topics are below it.
        className="group/lesson relative grid content-start gap-x-4 gap-y-1 max-sm:grid-cols-[7.5rem_minmax(0,1fr)]"
      >
        <div
          className={cn(
            "bg-page relative mb-2 self-start overflow-hidden rounded-xl border p-2 sm:p-4",
            isNext
              ? "border-action"
              : "border-line group-hover/lesson:border-dash",
          )}
        >
          {pictures.get(id)}
          {over && (
            <span className="absolute top-1 left-1 origin-top-left max-sm:scale-75 sm:top-2 sm:left-2">
              <TopicMark done />
            </span>
          )}
          {done > 0 && !over && (
            <span
              aria-hidden
              className="bg-steel absolute inset-x-0 bottom-0 h-1.5"
            >
              <span
                className="bg-earned block h-full"
                style={{ width: (done * 100) / steps + "%" }}
              />
            </span>
          )}
        </div>
        <div className="grid min-w-0 content-start gap-1">
          <h3 className="text-base font-semibold wrap-anywhere">
            <Link
              href={href + "&lesson=" + id}
              // All of the card opens it, except for the topics below.
              className="group-hover/lesson:underline after:absolute after:inset-0"
            >
              {title}
            </Link>
          </h3>
          <p className="text-muted-foreground flex items-start gap-1.5 text-sm tabular-nums">
            <Play aria-hidden className="text-action mt-0.5 size-4 shrink-0" />
            {[
              isNext && "Next",
              over
                ? "Done"
                : done
                  ? `${done} of ${steps} steps done`
                  : minutes + " min",
              // Worth knowing before a class test: this one can wait.
              rare,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
        {!!topics.length && (
          <ul
            aria-label="Topics"
            data-guide={topics[0].key && "lesson-topics"}
            className="relative w-fit max-sm:col-span-2"
          >
            {topics.map(({ key, text }) => {
              if (!key)
                return (
                  <li
                    key={text}
                    className="text-muted-foreground py-1 text-sm wrap-anywhere"
                  >
                    {text}
                  </li>
                );
              const learned = study?.get(key) === "Learned";
              return (
                <li key={key}>
                  <StayLink
                    href={href + "&topic=" + key}
                    className="text-action flex items-start gap-2 py-1 text-sm hover:underline max-lg:min-h-11 max-lg:py-3"
                  >
                    <span className="min-w-0 wrap-anywhere">
                      {text}
                      {learned && <span className="sr-only">, learned</span>}
                    </span>
                    {learned && (
                      <span className="mt-0.5">
                        <TopicMark small done />
                      </span>
                    )}
                  </StayLink>
                </li>
              );
            })}
          </ul>
        )}
      </li>
    );
  }
}
