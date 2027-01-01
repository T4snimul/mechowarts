import type { ComponentProps } from "react";
import EmptyNote from "@/components/shared/empty-note";

/** A whole page with one thing to say: a part that is drawn, but not there. */
export default function PageNote(
  props: Omit<ComponentProps<typeof EmptyNote>, "level">,
) {
  return (
    <div className="sheet flex flex-wrap items-center gap-x-8 gap-y-5 py-8 sm:px-8 sm:py-10">
      <svg
        aria-hidden
        viewBox="0 0 96 96"
        fill="none"
        className="stroke-dash size-24 shrink-0"
      >
        <circle cx="48" cy="48" r="34" strokeWidth="2" strokeDasharray="6 5" />
        <circle cx="48" cy="48" r="14" strokeWidth="2" strokeDasharray="5 4" />
        <path
          d="M48 2v92M2 48h92"
          className="stroke-line"
          strokeDasharray="14 4 3 4"
        />
      </svg>
      <div className="min-w-0 flex-1 basis-64">
        <EmptyNote level="h1" {...props} />
      </div>
    </div>
  );
}
