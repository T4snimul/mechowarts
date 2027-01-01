import type { ReactNode } from "react";
import {
  Bookmark,
  ClipboardCheck,
  Flag,
  RotateCcw,
  Swords,
  type LucideIcon,
} from "lucide-react";
import Block from "@/components/shared/block";
import WarmLink from "@/components/shared/warm-link";
import { questionsHref } from "@/lib/questions/marking";

/** Lists under Yours, each a page of its own. */
export const own = {
  tests: "My tests",
  challenges: "Challenges",
  reported: "Reported mistakes",
};

type Counts = {
  course: string;
  /** When it was opened, for the lists that get shorter. */
  since: number;
  wrong: number;
  saved: number;
  /** Left out where nobody counted them. */
  tests?: number;
  challenges: number;
  /** Challenges that wait for this student. */
  turns: number;
  reported: number;
};

/** What a student tried, saved and took, and what they do with others. */
export default function Yours({
  counts: { course, since, ...counts },
  whole,
}: {
  counts: Counts;
  /** On its own page, which says what each of them is. */
  whole?: boolean;
}) {
  const rows: {
    icon: LucideIcon;
    title: string;
    detail: string;
    aside: ReactNode;
    view: string;
    from?: { since: number; n: number };
  }[] = [
    {
      icon: RotateCcw,
      title: "To try again",
      detail: "Questions you got wrong",
      aside: counts.wrong || "None",
      view: "wrong",
      from: { since, n: 1 },
    },
    {
      icon: Bookmark,
      title: "Saved",
      detail: "Questions you kept to come back to",
      aside: counts.saved || "None",
      view: "saved",
      from: { since, n: 1 },
    },
    {
      icon: ClipboardCheck,
      title: own.tests,
      detail: "Every test you took, with its marks",
      aside: counts.tests === undefined ? null : counts.tests || "None",
      view: "tests",
    },
    {
      icon: Swords,
      title: own.challenges,
      detail: "Send one, or see how yours went",
      aside: counts.turns ? (
        <span className="text-action font-semibold">
          Your turn in {counts.turns}
        </span>
      ) : (
        counts.challenges || "None"
      ),
      view: "challenges",
    },
    {
      icon: Flag,
      title: own.reported,
      detail: "Answers that students think are wrong",
      aside: counts.reported || "None",
      view: "reported",
    },
  ];
  return (
    <Block title={whole ? "Your lists" : "Yours"} guide="question-views">
      <ul className="divide-line -mt-2 -mb-3 divide-y">
        {rows.map(({ icon: Icon, title, detail, aside, view, from }) => (
          <li key={view}>
            <WarmLink
              cold
              href={questionsHref({ course, view, ...from })}
              className="group flex min-h-12 items-center gap-3 py-2.5"
            >
              <Icon aria-hidden className="text-ink size-5 shrink-0" />
              <span className="min-w-0 flex-1">
                <span className="text-ink block text-base font-semibold group-hover:underline group-hover:underline-offset-4">
                  {title}
                </span>
                {whole && (
                  <span className="text-muted-foreground block text-sm">
                    {detail}
                  </span>
                )}
              </span>
              <span className="text-muted-foreground shrink-0 text-sm tabular-nums">
                {aside}
              </span>
            </WarmLink>
          </li>
        ))}
      </ul>
    </Block>
  );
}
