import type { ReactNode } from "react";
import TitleBlock, { type Fact } from "./title-block";

/**
 * The one message of a page, a sentence about it and what to do. The facts
 * stand beside it in a title block.
 */
export default function PageHeader({
  eyebrow,
  title,
  detail,
  facts,
  actions,
  children,
}: {
  eyebrow?: ReactNode;
  title: string;
  detail?: ReactNode;
  /** Two to four, such as the week and the date of the finals. */
  facts?: Fact[];
  /** The tools of the page, such as the semester. */
  actions?: ReactNode;
  /** The main button, with at most two beside it. */
  children?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
      <div className="flex min-w-0 flex-col gap-2 max-sm:w-full">
        {eyebrow && (
          <div className="text-muted-foreground text-sm tabular-nums">
            {eyebrow}
          </div>
        )}
        <h1 className="text-title text-ink wrap-anywhere">{title}</h1>
        {detail && (
          <p className="text-muted-foreground max-w-prose text-base">
            {detail}
          </p>
        )}
        {children && (
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {children}
          </div>
        )}
      </div>
      {(facts || actions) && (
        <div className="flex flex-wrap items-center justify-end gap-3 max-sm:w-full max-sm:justify-start">
          {actions}
          {facts && <TitleBlock facts={facts} />}
        </div>
      )}
    </header>
  );
}
