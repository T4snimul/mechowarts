"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { unsavedEdits, useDrafts } from "@/lib/schedule/draft";
import { counted } from "@/lib/schedule/names";

/** The schedule has its own bar, and Chat needs all of its height. */
const WITHOUT = ["/dashboard/schedule/", "/dashboard/chat"];

/**
 * Reminds an editor of a schedule they did not save, on other pages and
 * before the tab closes.
 */
export default function UnsavedSchedule() {
  const drafts = useDrafts((state) => state.drafts);
  const path = usePathname();
  const open = Object.entries(drafts).flatMap(([id, draft]) => {
    const count = unsavedEdits(draft).length;
    return count ? [{ id, count, ...draft }] : [];
  });
  const any = open.length > 0;
  useEffect(() => {
    if (!any) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [any]);
  if (WITHOUT.some((start) => path.startsWith(start))) return null;
  return open.map(({ id, count, seriesCode, href }) => (
    <p
      key={id}
      className="border-line bg-selected mb-4 rounded-lg border px-3 py-2 text-sm"
    >
      <span className="font-semibold">
        {counted(count, "unsaved change")} in the schedule of {seriesCode}{" "}
        Series.
      </span>{" "}
      <Link href={href} className="underline underline-offset-2">
        Go back and save
      </Link>
    </p>
  ));
}
