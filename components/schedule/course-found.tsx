import ResourceLink from "@/components/shared/resource-link";
import type { ReactNode } from "react";
import { ArrowRight, FileText, Play } from "lucide-react";
import Link from "next/link";
import StayLink from "@/components/shared/stay-link";
import WarmLink from "@/components/shared/warm-link";
import { questionsHref } from "@/lib/questions/marking";
import type { CourseTab } from "./course-tabs";

/** Something in a course that a search can find. */
export type CourseEntry = {
  /** The tab it is in. */
  tab: CourseTab;
  title: string;
  detail: string;
  /** What else a search looks through. */
  words?: string;
} & (
  | { href: string }
  /** Another view of the course page, which is already loaded. */
  | { stay: string }
  /** Opens in a new tab of the browser. */
  | { url: string }
);

/** "Op-amp" and "op amp" are the same to whoever searches. */
const plain = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

/** What has all of the words. Those with all of them in the title come first. */
export function findEntries(entries: CourseEntry[], text: string) {
  const words = plain(text).split(" ").filter(Boolean);
  if (!words.length) return null;
  const has = (text: string) => {
    const whole = plain(text);
    return words.every((word) => whole.includes(word));
  };
  const found = entries.filter(({ title, detail, words = "" }) =>
    has([title, detail, words].join(" ")),
  );
  const named = new Set(found.filter(({ title }) => has(title)));
  return [...named, ...found.filter((entry) => !named.has(entry))];
}

/** What a search found in a course, under the names of its tabs. */
export default function CourseFound({
  found,
  text,
  tabs,
  bank,
  onLeave,
}: {
  found: CourseEntry[];
  text: string;
  /** The tabs in their order, with their names. */
  tabs: [CourseTab, string][];
  /** The course whose questions can be searched in the question bank. */
  bank?: string;
  /** Something on this page was opened. */
  onLeave: () => void;
}) {
  return (
    <section
      aria-label="Search results"
      // As tall as the screen, so that the search stays in its place.
      className="flex min-h-svh flex-col gap-8 pt-6"
    >
      <p role="status" className="text-base wrap-anywhere">
        {found.length
          ? found.length + " found in this course"
          : `Nothing in this course matches “${text}”.`}
      </p>
      {tabs.map(([tab, name]) => {
        const some = found.filter((entry) => entry.tab === tab);
        if (!some.length) return null;
        return (
          <section key={tab} aria-label={name} className="flex flex-col gap-3">
            <h2 className="text-section flex items-baseline gap-2">
              {name}
              <span className="text-muted-foreground text-sm font-normal tabular-nums">
                {some.length}
              </span>
            </h2>
            <ul className="border-line divide-line divide-y border-y">
              {some.map((entry, i) => (
                <li key={i}>{row(entry)}</li>
              ))}
            </ul>
          </section>
        );
      })}
      {bank && (
        <Link
          href={questionsHref({ course: bank, q: text })}
          prefetch={false}
          className="section-link w-fit text-base"
        >
          <span className="min-w-0 wrap-anywhere">
            Search inside the questions for “{text}”
          </span>
          <ArrowRight aria-hidden className="size-4 shrink-0" />
        </Link>
      )}
    </section>
  );

  function row(entry: CourseEntry): ReactNode {
    const Icon =
      entry.tab === "lessons"
        ? Play
        : entry.tab === "materials"
          ? FileText
          : null;
    const look =
      "hover:bg-muted flex min-h-14 items-start gap-3 py-3 text-left lg:px-2";
    const content = (
      <>
        {Icon && (
          <Icon aria-hidden className="text-action mt-1 size-4 shrink-0" />
        )}
        <span className="min-w-0 wrap-anywhere">
          <span className="block text-base font-semibold">{entry.title}</span>
          <span className="text-muted-foreground line-clamp-2 text-sm tabular-nums">
            {entry.detail}
          </span>
        </span>
      </>
    );
    if ("url" in entry)
      return (
        <ResourceLink fileTitle={entry.title} href={entry.url} className={look}>
          {content}
        </ResourceLink>
      );
    return "stay" in entry ? (
      <StayLink href={entry.stay} onClick={onLeave} className={look}>
        {content}
      </StayLink>
    ) : (
      <WarmLink cold href={entry.href} className={look}>
        {content}
      </WarmLink>
    );
  }
}
