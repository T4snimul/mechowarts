import type { ReactNode } from "react";

/** The list of questions inside its sheet, with a thin line between them. */
export const PAPER = "divide-line grid grid-cols-1 divide-y";
/** One of them, as wide as is good to read. */
export const PAPER_ROW =
  "grid max-w-[48rem] grid-cols-1 gap-4 py-7 first:pt-1 last:pb-1";

/** A page that is only for working on questions, so it is narrower. */
export const PaperPage = ({ children }: { children: ReactNode }) => (
  <div className="stack mx-auto w-full max-w-4xl">{children}</div>
);
