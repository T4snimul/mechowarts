import CoursePart, { hueOf } from "@/components/shared/course-part";
import WarmLink from "@/components/shared/warm-link";
import type { LessonToLearn } from "@/lib/lessons/next";

/** A lesson as a card, with the part of its course on its squared paper. */
export default function LessonCard({
  href,
  title,
  course,
  code,
  why,
  minutes,
  done,
  steps,
}: LessonToLearn) {
  return (
    <WarmLink
      href={href}
      className="border-line hover:border-dash group flex h-full flex-col overflow-hidden rounded-xl border"
    >
      <span
        {...hueOf(code)}
        className="course-paper relative grid h-24 place-items-center"
      >
        <CoursePart code={code} lab={/Sessional$/.test(course)} size="lg" />
        <span className="bg-sheet text-ink absolute right-2 bottom-2 rounded-sm px-2 text-sm font-semibold tabular-nums">
          {done ? `${done} of ${steps} steps` : minutes + " min"}
        </span>
      </span>
      <span className="flex flex-1 flex-col gap-0.5 p-3.5">
        <span className="text-ink text-base leading-snug font-semibold group-hover:underline group-hover:underline-offset-4">
          {title}
        </span>
        <span className="text-muted-foreground text-sm">
          {[done > 0 && "Go on where you stopped", why, course]
            .filter(Boolean)
            .join(" · ")}
        </span>
      </span>
    </WarmLink>
  );
}
