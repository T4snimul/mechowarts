"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import StayLink from "@/components/shared/stay-link";
import { cn } from "@/lib/utils";

const tabs = {
  lessons: "Lessons",
  questions: "Questions",
  materials: "Materials",
  submissions: "Submissions",
  syllabus: "Syllabus",
};
export type CourseTab = keyof typeof tabs;
const every = Object.keys(tabs) as CourseTab[];

/**
 * The parts of a course. All are on the page, so they open at once. A part with
 * nothing in it has no tab, such as the questions of another semester.
 */
export default function CourseTabs({
  href,
  first,
  ...parts
}: {
  /** The page of the course, which every tab adds its name to. */
  href: string;
  /** The one that opens when the address names none. */
  first: CourseTab;
} & Record<CourseTab, ReactNode>) {
  const params = useSearchParams();
  const names = every.filter((name) => parts[name]);
  // A link to a topic or a slide opens the tab that has it.
  const place = params.get("topic") ?? params.get("slide");
  const open =
    names.find((name) => name === params.get("tab")) ??
    (params.get("topic")
      ? "syllabus"
      : params.get("slide")
        ? "materials"
        : first);

  const bar = useRef<HTMLElement>(null);
  // The open tab may be past the edge of a phone.
  useLayoutEffect(() => {
    const tab = bar.current?.querySelector<HTMLElement>("[aria-current]");
    if (!bar.current || !tab) return;
    bar.current.scrollLeft =
      tab.offsetLeft - (bar.current.clientWidth - tab.offsetWidth) / 2;
  }, [open]);
  const view = useRef<HTMLDivElement>(null);
  const before = useRef(open);
  /** How far each tab was scrolled, for the way back from a topic. */
  const places = useRef<Partial<Record<CourseTab, number>>>({});
  // Before the next frame, which would tell where the page is now as if it
  // were the place in the tab that just closed.
  useLayoutEffect(() => {
    const page = bar.current?.closest("main");
    if (!page || !bar.current || !view.current) return;
    if (before.current !== open) {
      before.current = open;
      // A new tab starts at its top. A topic brings itself into view.
      const past =
        bar.current.getBoundingClientRect().bottom -
        view.current.getBoundingClientRect().top;
      if (!place)
        page.scrollTop =
          places.current[open] ?? page.scrollTop - Math.max(0, past);
    }
    const keep = () => {
      places.current[open] = page.scrollTop;
    };
    page.addEventListener("scroll", keep, { passive: true });
    return () => page.removeEventListener("scroll", keep);
  }, [open, place]);

  return (
    <div>
      <nav
        ref={bar}
        aria-label="Parts of this course"
        // Over the space at the top of a page, so that it sticks to the edge.
        // Five names are wider than a small phone, so there they scroll.
        className="bg-page border-line sticky -top-6 z-10 -mx-4.5 flex [scrollbar-width:none] border-b px-4.5 max-lg:gap-4 max-lg:overflow-x-auto lg:mx-0 lg:gap-6 lg:px-0"
      >
        {names.map((name) => (
          <StayLink
            key={name}
            href={href + "&tab=" + name}
            aria-current={name === open ? "page" : undefined}
            className={cn(
              "flex min-h-12 items-center border-b-2 text-base -outline-offset-2 max-lg:flex-auto max-lg:justify-center lg:-mb-px",
              name === open
                ? "border-action text-ink font-semibold"
                : "text-muted-foreground hover:text-ink border-transparent",
            )}
          >
            {tabs[name]}
          </StayLink>
        ))}
      </nav>
      <div ref={view}>
        {names.map((name) => (
          <section
            key={name}
            aria-label={tabs[name]}
            hidden={name !== open}
            className={cn("flex-col gap-8 pt-6", name === open && "flex")}
          >
            {parts[name]}
          </section>
        ))}
      </div>
    </div>
  );
}
