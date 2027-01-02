import { ChevronDown } from "lucide-react";
import ResourceLink from "@/components/shared/resource-link";
import StayLink from "@/components/shared/stay-link";
import { TopicMark } from "@/components/shared/topic-row";
import { formatDayPhrase, formatTime12 } from "@/lib/schedule/dates";
import type { UpcomingTest } from "@/lib/schedule/today";
import type { TopicStudy } from "@/lib/schedule/topics";
import type { LectureSlideView, SemesterData } from "@/lib/schedule/types";
import CalendarEntryLink from "./calendar-entry-link";
import TeacherNames from "./teacher-names";

/** The class test of a course that is coming up, and how ready the student is. */
export default function CourseTest({
  data,
  upcoming: { test, course, date, time, room, start },
  courseSlides,
  topics,
  study,
  href,
  today,
  now,
}: {
  data: SemesterData;
  upcoming: UpcomingTest;
  courseSlides: Pick<
    LectureSlideView,
    "teacherAssignmentId" | "id" | "title" | "topicKeys" | "driveUrl"
  >[];
  /** Its topics that are in the syllabus. */
  topics: { key: string; text: string }[];
  study?: TopicStudy;
  /** The page of the course, which every topic adds its name to. */
  href: string;
  today: string;
  /** In milliseconds. */
  now: number;
}) {
  const known = (key: string) => study?.get(key) === "Learned";
  const total = topics.length;
  const ready = topics.filter(({ key }) => known(key)).length;
  const started = !!time && start <= now;
  const teacher = course.teachers.find(
    ({ id }) => id === test.teacherAssignmentId,
  );
  const assigned = new Set(test.slideIds);
  const keys = new Set(topics.map(({ key }) => key));
  const slides = courseSlides.filter(
    (slide) =>
      slide.teacherAssignmentId === test.teacherAssignmentId &&
      (assigned.size
        ? assigned.has(slide.id)
        : slide.topicKeys.some((key) => keys.has(key))),
  );
  const count = assigned.size || test.slideCount;
  return (
    <section
      aria-label="Next class test"
      className="bg-warning-surface flex flex-col rounded-xl px-4 py-2 sm:px-5"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <h2 className="text-section">
          {course.type === "lab" ? "Lab quiz " : "Class test "}
          {started ? "now, since " : formatDayPhrase(today, date)}
          {time && (started ? "" : " at ") + formatTime12(time)}
        </h2>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span>{room || "Room not set"}</span>
          <TeacherNames empty="" teachers={teacher ? [teacher] : []} />
        </div>
        <div className="sm:ml-auto">
          <CalendarEntryLink data={data} entry={test} />
        </div>
      </div>
      {!!count && (!assigned.size || slides.length < count) && (
        <p className="py-1 text-sm">
          {count} {count === 1 ? "slide" : "slides"} to study.{" "}
          {assigned.size
            ? "Some links are unavailable."
            : "No files specified."}
        </p>
      )}
      {slides.length > 0 && (
        <div className="flex flex-wrap items-baseline gap-x-4 text-base">
          <span className="font-medium">
            {assigned.size ? "Slides to study" : "Related slides"}
          </span>
          {slides.map(({ id, title, driveUrl }) => (
            <ResourceLink
              key={id}
              href={driveUrl}
              fileTitle={title}
              className="text-primary min-w-0 py-1.5 wrap-anywhere underline underline-offset-4 max-lg:py-2.5"
            >
              {title}
            </ResourceLink>
          ))}
        </div>
      )}
      {total ? (
        <details className="group">
          <summary className="flex min-h-10 w-fit cursor-pointer list-none items-center gap-2 text-base max-lg:min-h-11">
            {ready === total
              ? total === 1
                ? "Its one topic is ready"
                : `All ${total} topics are ready`
              : `${ready} of ${total} ${total === 1 ? "topic" : "topics"} ready`}
            <ChevronDown
              aria-hidden
              className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>
          <ul aria-label="Topics of this test">
            {topics.map(({ key, text }) => (
              <li key={key}>
                <StayLink
                  href={href + "&topic=" + key}
                  className="flex w-fit items-start gap-2 py-1.5 text-base hover:underline max-lg:min-h-11 max-lg:py-2.5"
                >
                  <span className="mt-1">
                    <TopicMark small done={known(key)} />
                  </span>
                  <span className="min-w-0 wrap-anywhere">
                    {text.replace(/\.$/, "")}
                    {known(key) && <span className="sr-only">, ready</span>}
                  </span>
                </StayLink>
              </li>
            ))}
          </ul>
        </details>
      ) : (
        <p className="py-1 text-base wrap-anywhere">
          {test.topics || "Its topics have not been added yet."}
        </p>
      )}
    </section>
  );
}
