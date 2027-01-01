"use client";

import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { todayInDhaka } from "@/lib/schedule/dates";
import type { CoverCourse, CoverTeacher } from "@/lib/report-cover";
import { useHydrated } from "@/lib/use-hydrated";
import CoverForm, { COLUMNS } from "./cover-form";

export type CoverMakerProps = {
  people: CoverTeacher[];
  /** The signed in student. Without one, people type their own details. */
  student?: {
    name: string;
    roll: string;
    department: string;
    session: string;
    courses: CoverCourse[];
  };
  /** The title of the page, which stands beside the cover. */
  children?: ReactNode;
};

/** The form starts from what this browser remembers, so it waits for it. */
export default function CoverMaker(props: CoverMakerProps) {
  return useHydrated() ? (
    <CoverForm {...props} today={todayInDhaka()} />
  ) : (
    <div className={COLUMNS}>
      <div className="stack">
        {props.children}
        <Skeleton className="h-96 w-full rounded-xl" />
      </div>
      <Skeleton className="h-96 w-full rounded-xl lg:h-[38rem]" />
    </div>
  );
}
