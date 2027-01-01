"use client";
import { useState } from "react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { CalendarSync, ListFilter } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Choice, { type ChoiceOption } from "@/components/shared/choice";
import Toolbar from "@/components/shared/toolbar";
import ViewLinks from "@/components/shared/view-links";
import { Button } from "@/components/ui/button";
import type { SemesterOption, SeriesOption } from "@/lib/schedule/types";
import {
  calendarDate,
  type CalendarFilters,
  moveMonth,
  type CalendarView,
} from "@/lib/schedule/calendar";
import { addDays } from "@/lib/schedule/dates";
import { labLabels } from "@/lib/schedule/groups";
import type { ShownTeacher } from "@/lib/schedule/teachers";
import { cn } from "@/lib/utils";
import SchedulePickers from "./schedule-pickers";
import { teacherOptions } from "./teacher-names";
import WeekPicker from "./week-picker";

const views: [CalendarView, string][] = [
  ["day", "Day"],
  ["week", "Week"],
  ["month", "Month"],
  ["semester", "Semester"],
];

export default function CalendarNavigation({
  filters,
  courses,
  teachers,
  series,
  options,
  semesters,
  semester,
  week,
  today,
  label,
  view,
  date,
  weekTitle,
  showGroups,
  group,
  own,
  home,
  google,
}: {
  filters: CalendarFilters;
  courses: { id: string; code: string; title: string }[];
  teachers: ShownTeacher[];
  series: string;
  options: SeriesOption[];
  semesters: SemesterOption[];
  semester?: SemesterOption;
  week?: string;
  today: string;
  label: string;
  view: CalendarView;
  date: string;
  weekTitle: string;
  showGroups: boolean;
  group: string | null;
  /** The half of the student. */
  own: string | null;
  /** The half that shows when the address names none. */
  home: string | null;
  /** The student can have it in Google Calendar. */
  google?: boolean;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const href = (target: string, g = group, mode = view, f = filters) => {
    const query = new URLSearchParams({
      series,
      semester: semester?.id ?? "",
      week: target,
      view: mode,
    });
    if (g !== home) query.set("group", g ?? "all");
    if (f.weekends) query.set("weekends", "1");
    for (const key of ["kind", "teacher", "course"] as const)
      if (f[key]) query.set(key, f[key]);
    return "/dashboard/schedule/class-routine?" + query;
  };
  const step = (offset: number) =>
    view === "month"
      ? moveMonth(date, offset)
      : view === "day"
        ? calendarDate(date, offset, filters.weekends)
        : addDays(date, offset * 7);
  const pickers = (className?: string) => (
    <SchedulePickers
      seriesOptions={options}
      selectedSeries={series}
      semesterOptions={semesters}
      selectedSemesterId={semester?.id}
      className={className}
    />
  );
  const several = options.length > 1 || semesters.length > 1;
  if (!week) return <Toolbar>{pickers()}</Toolbar>;
  const shownView = view === "semester" ? "week" : view;
  const arrow = (name: string, offset: number, className: string) => {
    const Icon = offset < 0 ? ChevronLeft : ChevronRight;
    return (
      <Button
        size="icon"
        variant="ghost"
        className={cn("xl:border-line xl:bg-sheet", className)}
        asChild
      >
        <Link
          aria-label={name + " " + view}
          title={name + " " + view}
          href={href(step(offset))}
        >
          <Icon className="size-5" aria-hidden />
        </Link>
      </Button>
    );
  };
  const active = [
    filters.kind,
    filters.course,
    filters.teacher,
    group !== home,
    filters.weekends,
  ].filter(Boolean).length;
  const todayHref = href(today, group, shownView);
  const viewChoice = (className: string) => (
    <Choice
      label="Calendar view"
      className={className}
      value={view}
      options={views}
      onChange={(mode) => {
        router.push(href(date, group, mode as CalendarView));
        setOpen(false);
      }}
    />
  );
  // On wide screens the dates are the title, and the ways to move and the views
  // stand at the other end. One row at every size. Without room, the view and the semester are with the
  // filters, and Today is in the dialog of the week.
  return (
    <Toolbar>
      <div className="flex min-w-0 items-center gap-1 max-sm:flex-1 max-sm:gap-0 xl:mr-auto xl:gap-1.5">
        {view !== "semester" && arrow("Previous", -1, "xl:order-2 xl:ml-5")}
        <WeekPicker
          week={week}
          label={label}
          detail={view === "week" || view === "day" ? weekTitle : undefined}
          todayHref={todayHref}
          title
        />
        {view !== "semester" && arrow("Next", 1, "xl:order-4")}
        <Button
          asChild
          variant="outline"
          className="border-line max-xl:hidden xl:order-3"
        >
          <Link href={todayHref}>Today</Link>
        </Button>
      </div>
      <div className="hidden min-[88rem]:block">
        <ViewLinks
          label="Calendar view"
          links={views.map(([mode, label]) => ({
            label,
            href: href(date, group, mode),
            open: mode === view,
          }))}
        />
      </div>
      {viewChoice("max-sm:hidden min-[88rem]:hidden")}
      {several && (
        <div className="hidden min-w-0 gap-2 2xl:flex">{pickers()}</div>
      )}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="max-xl:min-w-11 max-xl:gap-1 max-xl:px-2"
          >
            <ListFilter aria-hidden />
            <span className="sr-only sm:hidden">View and filters</span>
            <span className="max-xl:sr-only max-sm:hidden">Filters</span>
            {active > 0 && (
              <span>
                <span className="max-xl:hidden">· </span>
                {active}
              </span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="end"
          className="flex max-h-[min(88dvh,var(--radix-popover-content-available-height))] w-80 max-w-[calc(100vw-1rem)] flex-col p-0"
        >
          <form
            className="flex min-h-0 flex-col"
            onSubmit={(e) => {
              e.preventDefault();
              const values = new FormData(e.currentTarget);
              const get = (key: string) => String(values.get(key) ?? "");
              router.push(
                href(date, showGroups ? get("group") || null : group, view, {
                  weekends: values.has("weekends"),
                  course: get("course"),
                  kind: get("kind"),
                  teacher: get("teacher"),
                }),
              );
              setOpen(false);
            }}
          >
            <div className="grid gap-4 overflow-y-auto p-4">
              <div className="grid gap-1 sm:hidden">
                <span className="text-sm">View</span>
                {viewChoice("w-full")}
              </div>
              <h2 className="text-section">Filters</h2>
              {several && (
                <div className="grid gap-1 2xl:hidden">
                  <span className="text-sm">
                    {options.length > 1 ? "Series and semester" : "Semester"}
                  </span>
                  {pickers("w-full")}
                </div>
              )}
              {field("Event type", "kind", filters.kind, [
                ["", "All events"],
                ["class", "Classes"],
                ["lab", "Labs"],
                ["test", "Class tests"],
                ["final", "Semester exams"],
                ["due", "Deadlines"],
              ])}
              {field("Course", "course", filters.course, [
                ["", "All courses"],
                ...courses.map(
                  (c) => [c.id, c.code + " · " + c.title] as const,
                ),
              ])}
              {field("Teacher", "teacher", filters.teacher, [
                ["", "All teachers"],
                ...teacherOptions(
                  teachers.map((t) => ({ ...t, id: t.teacherName })),
                ),
              ])}
              {showGroups &&
                field("Lab group", "group", group ?? "", [
                  ["", "All rolls"],
                  ...(["first", "second"] as const).map(
                    (g) =>
                      [
                        g,
                        labLabels[g] + (g === own ? ", your half" : ""),
                      ] as const,
                  ),
                ])}
              <label className="flex min-h-11 items-center gap-3 text-base">
                <Checkbox name="weekends" defaultChecked={filters.weekends} />
                Show weekends
              </label>
              {google && (
                <Link
                  href="/dashboard/profile#google-calendar"
                  className="text-primary flex min-h-11 items-center gap-3 text-base underline underline-offset-4"
                >
                  <CalendarSync className="size-5 shrink-0" aria-hidden />
                  See it in Google Calendar
                </Link>
              )}
            </div>
            <div className="border-line flex justify-between gap-2 border-t p-4">
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  router.push(
                    href(date, home, view, {
                      weekends: false,
                      course: "",
                      teacher: "",
                      kind: "",
                    }),
                  );
                  setOpen(false);
                }}
              >
                Clear all
              </Button>
              <Button>Show results</Button>
            </div>
          </form>
        </PopoverContent>
      </Popover>
    </Toolbar>
  );

  function field(
    label: string,
    name: string,
    value: string,
    options: ChoiceOption[],
  ) {
    return (
      <div className="grid min-w-0 gap-1">
        <span className="text-sm">{label}</span>
        <Choice
          label={label}
          name={name}
          defaultValue={value}
          options={options}
          className="w-full"
        />
      </div>
    );
  }
}
