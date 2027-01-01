import type { ReactNode } from "react";
import Link from "next/link";
import { checkoutHref } from "@/lib/course-access/rules";
import { Play, LockKeyhole } from "lucide-react";
import Block from "@/components/shared/block";
import LessonPicture from "@/components/lessons/lesson-picture";
import StayLink from "@/components/shared/stay-link";
import { TopicMark } from "@/components/shared/topic-row";
import { Button } from "@/components/ui/button";
import { lessonsOf } from "@/lib/lessons/lessons";
import type { Shelf, StudyLesson } from "@/lib/lessons/study-plan";
import type { TopicStudy } from "@/lib/schedule/topics";
import { cn } from "@/lib/utils";
import LessonGroups from "./lesson-groups";
import Meter from "./meter";

/** So few lessons are all open, whatever chapter they are in. */
const FEW = 6;

/**
 * The lessons of a course by chapter, each with its picture and its topics.
 * Only the chapter to go on with is open at first. Before a class test, the
 * lessons about it come first.
 */
export default function CourseLessons({
  course,
  shelves,
  free,
  next,
  forTest = [],
  href,
  study,
  children,
}: {
  course: string;
  shelves: Shelf[];
  free?: string[];
  /** The lesson to go on with. */
  next?: StudyLesson;
  /** The lessons about the next class test. */
  forTest?: string[];
  /** The page of the course, which every link adds to. */
  href: string;
  /** What the student knows. Nothing for a course that is not theirs. */
  study?: TopicStudy;
  /** Comes before the lessons. */
  children?: ReactNode;
}) {
  const locked = (id: string) => !!free && !free.includes(id);
  const target = (id: string) =>
    locked(id) ? checkoutHref(course) : href + "&lesson=" + id;
  const pictures = new Map(
    lessonsOf(course).map((lesson) => [
      lesson.id,
      <LessonPicture key={lesson.id} lesson={lesson} />,
    ]),
  );
  if (!shelves.length)
    return (
      <Block>
        <p className="text-muted-foreground max-w-prose text-base">
          This course has no lessons yet. Look under Materials for slides and
          books.
        </p>
      </Block>
    );
  const finished = (lessons: StudyLesson[]) =>
    lessons.filter(({ done, steps }) => done === steps).length;
  const all = shelves.flatMap(({ lessons }) => lessons);
  return (
    <>
      <Block
        guide="next-lesson"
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
              <span className="text-muted-foreground">
                {forTest.includes(next.id)
                  ? "Next for the class test: "
                  : "Next lesson: "}
              </span>
              {next.title}
            </p>
          )}
        </div>
        {next && (
          <Button asChild className="max-sm:w-full">
            <Link href={target(next.id)}>
              <Play aria-hidden />{" "}
              {locked(next.id)
                ? "Unlock the next lesson"
                : next.done
                  ? "Continue the lesson"
                  : "Start the next lesson"}
            </Link>
          </Button>
        )}
      </Block>
      {children}
      <LessonGroups
        shelves={shelves.map(({ title, lessons }) => ({
          title,
          progress: `${finished(lessons)} of ${lessons.length} done`,
          lessons: lessons.map((lesson) => ({
            id: lesson.id,
            card: card(lesson),
          })),
        }))}
        first={
          all.length <= FEW
            ? [...shelves.keys()]
            : shelves.flatMap(({ lessons }, i) =>
                lessons.some(({ id }) => id === next?.id) ? [i] : [],
              )
        }
        forTest={forTest}
      />
    </>
  );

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
        className={cn(
          "group/lesson relative grid content-start gap-x-3.5 overflow-hidden rounded-xl border pb-2.5 max-sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:pb-3.5",
          isNext ? "border-action" : "border-line hover:border-dash",
        )}
      >
        <div className="border-line relative self-start overflow-hidden p-2 max-sm:border-r max-sm:border-b sm:mb-3 sm:border-b sm:p-4">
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
        <div className="grid min-w-0 content-start gap-1 max-sm:py-2.5 max-sm:pr-3 sm:px-3.5">
          <h3 className="text-base font-semibold wrap-anywhere">
            <Link
              href={target(id)}
              // All of the card opens it, except for the topics below.
              className="group-hover/lesson:underline after:absolute after:inset-0"
            >
              {title}
            </Link>
          </h3>
          <p className="text-muted-foreground flex items-start gap-1.5 text-sm tabular-nums">
            {locked(id) ? (
              <LockKeyhole aria-hidden className="mt-0.5 size-4 shrink-0" />
            ) : (
              <Play
                aria-hidden
                className="text-action mt-0.5 size-4 shrink-0"
              />
            )}
            {[
              locked(id) ? "Locked" : isNext && "Next",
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
            className="relative mt-1 w-fit px-3.5 max-sm:col-span-2"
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
