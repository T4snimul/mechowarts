import type { ReactNode } from "react";

export type Fact = { label: string; value: ReactNode };

/**
 * Two to four facts about the page in one frame, like the corner of an
 * engineering drawing. `PageHeader` shows it beside the title.
 */
export default function TitleBlock({ facts }: { facts: Fact[] }) {
  return (
    <dl className="border-ink divide-ink bg-sheet flex w-fit max-w-full shrink-0 divide-x border tabular-nums max-sm:w-full">
      {facts.map(({ label, value }) => (
        <div
          key={label}
          className="min-w-0 px-3.5 py-1.5 max-sm:flex-1 max-sm:px-2.5 sm:min-w-22"
        >
          <dt className="text-muted-foreground text-sm">{label}</dt>
          <dd className="text-ink text-base font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
