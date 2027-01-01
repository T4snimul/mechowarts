"use client";

import type { ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import ViewLinks from "@/components/shared/view-links";

/** The questions of a course by topic or by exam. All are on the page. */
export default function QuestionViews({
  href,
  views,
}: {
  /** The tab with the questions, which every view adds its name to. */
  href: string;
  /** The first one has no name, and opens when the address has none. */
  views: { name?: string; label: string; content: ReactNode }[];
}) {
  const asked = useSearchParams().get("asked");
  const open = views.find(({ name }) => name === asked) ?? views[0];
  return (
    <div className="sheet">
      <div className="relative grid grid-cols-1 gap-5">
        {views.length > 1 && (
          <div className="no-scrollbar -mx-4 overflow-x-auto px-4 whitespace-nowrap *:w-max lg:mx-0 lg:px-0">
            <ViewLinks
              stay
              label="Questions by"
              links={views.map((view) => ({
                label: view.label,
                href: href + (view.name ? "&asked=" + view.name : ""),
                open: view === open,
              }))}
            />
          </div>
        )}
        {views.map((view) => (
          <section
            key={view.label}
            aria-label={view.label}
            hidden={view !== open}
          >
            {view.content}
          </section>
        ))}
      </div>
    </div>
  );
}
