"use client";

import { ListFilter } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { locate } from "@/components/dashboard/places";
import Toolbar from "@/components/shared/toolbar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { SemesterOption, SeriesOption } from "@/lib/schedule/types";
import { cn } from "@/lib/utils";
import SchedulePickers from "./schedule-pickers";

/** Which series and semester a board shows. Small screens fold the choice. */
export default function BoardToolbar({
  series,
  options,
  semesters,
  semester,
}: {
  series: string;
  options: SeriesOption[];
  semesters: SemesterOption[];
  semester?: SemesterOption;
}) {
  const query = useSearchParams();
  const { tab } = locate("/dashboard/schedule/exam-schedule?" + query);
  const several = options.length > 1 || semesters.length > 1;
  const pickers = (className?: string) => (
    <SchedulePickers
      seriesOptions={options}
      selectedSeries={series}
      semesterOptions={semesters}
      selectedSemesterId={semester?.id}
      className={className}
    />
  );
  return (
    <Toolbar>
      {/* The tabs that say it are on the other side of the bar. */}
      <p
        className={cn(
          "text-section text-ink min-w-0 truncate lg:mr-2",
          several && "max-sm:hidden",
        )}
      >
        {tab?.label}
      </p>
      {several ? (
        <>
          <div className="hidden min-w-0 gap-2 xl:flex">{pickers()}</div>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                aria-label={[
                  series + " Series",
                  semester && "semester " + semester.level,
                  "choose another",
                ]
                  .filter(Boolean)
                  .join(", ")}
                className="max-sm:w-11 max-sm:px-0 xl:hidden"
              >
                <ListFilter aria-hidden />
                <span className="max-sm:hidden">
                  {[series, semester?.level].filter(Boolean).join(" · ")}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="grid w-72 gap-2 xl:hidden">
              <h2 className="text-section">
                {options.length > 1 ? "Series and semester" : "Semester"}
              </h2>
              {pickers("w-full")}
            </PopoverContent>
          </Popover>
        </>
      ) : (
        semester && (
          <p className="text-muted-foreground truncate text-sm max-xl:hidden">
            {series} Series · Semester {semester.level}
          </p>
        )
      )}
    </Toolbar>
  );
}
