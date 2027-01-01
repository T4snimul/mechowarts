"use client";

import { useId, useState } from "react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import { X } from "lucide-react";
import ConfirmAction from "@/components/shared/confirm-action";
import CoursePart from "@/components/shared/course-part";
import FilterPills from "@/components/shared/filter-pills";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  saveCourseSettings,
  setDiscount,
  setPrice,
  setSemesterDiscount,
} from "@/lib/course-access/actions";
import { HIGHEST_PRICE, type CourseSettings } from "@/lib/course-access/rules";
import { taka } from "@/lib/notes/words";
import { cn } from "@/lib/utils";
import type { ActionResult } from "@/lib/schedule/types";

const fields: {
  key: keyof CourseSettings;
  label: string;
  least: number;
  most: number;
}[] = [
  {
    key: "perCredit",
    label: "Taka for each credit",
    least: 1,
    most: 10_000,
  },
  {
    key: "semesterPercent",
    label: "Percent off a full semester",
    least: 0,
    most: 99,
  },
  {
    key: "freeTheory",
    label: "Free lessons of a theory course",
    least: 1,
    most: 1000,
  },
  {
    key: "freeLab",
    label: "Free lessons of a lab, 1.5 credits or more",
    least: 1,
    most: 1000,
  },
  {
    key: "freeSmallLab",
    label: "Free lessons of a smaller lab",
    least: 1,
    most: 1000,
  },
  {
    key: "freeQuestions",
    label: "Free questions of each course",
    least: 1,
    most: 1000,
  },
];

/** What counts for every course and semester without a number of its own. */
export function General({ settings }: { settings: CourseSettings }) {
  const id = useId();
  const [typed, type] = useState(() =>
    Object.fromEntries(fields.map(({ key }) => [key, String(settings[key])])),
  );
  const action = useScheduleAction(JSON.stringify(typed));
  const changed = fields.some(
    ({ key }) => typed[key] !== String(settings[key]),
  );
  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        void action.run(() =>
          saveCourseSettings(
            Object.fromEntries(
              fields.map(({ key }) => [key, Number(typed[key])]),
            ) as CourseSettings,
          ),
        );
      }}
    >
      <p className="text-muted-foreground max-w-prose text-base">
        These count for every course and semester, unless you gave one its own
        number.
      </p>
      <div className="grid items-end gap-4 sm:grid-cols-2">
        {fields.map(({ key, label, least, most }) => (
          <div key={key} className="grid gap-2">
            <Label htmlFor={id + key}>{label}</Label>
            <Input
              id={id + key}
              type="number"
              required
              min={least}
              max={most}
              value={typed[key]}
              onChange={({ target }) => type({ ...typed, [key]: target.value })}
            />
          </div>
        ))}
      </div>
      <Button className="w-fit" disabled={!changed || action.pending}>
        Save for all courses
      </Button>
      <ActionError error={action.error} />
    </form>
  );
}

type Semester = {
  level: string;
  /** Off the full semester, and whether that is its own number. */
  percent: number;
  own: boolean;
  amount: number;
  full: number;
  courses: {
    code: string;
    title: string;
    type: "theory" | "lab";
    credits: string;
    amount: number;
    own: boolean;
    /** What it costs without a price of its own. */
    standard: number;
  }[];
};
type Code = { course: string; code: string; percent: number };

const columns =
  "@2xl:grid @2xl:grid-cols-[minmax(0,1fr)_3.5rem_13rem_minmax(0,13rem)] @2xl:items-center @2xl:gap-4";

/** What each course costs, one semester at a time. */
export function Prices({
  semesters,
  codes,
  settings,
}: {
  semesters: Semester[];
  codes: Code[];
  settings: CourseSettings;
}) {
  const [level, setLevel] = useState(semesters[0]?.level ?? "");
  const semester = semesters.find((one) => one.level === level);
  if (!semester)
    return (
      <p className="text-muted-foreground text-base">
        No course is for sale yet.
      </p>
    );
  const { percent, own, amount, full, courses } = semester;
  return (
    <div className="@container grid grid-cols-1 gap-4">
      <FilterPills
        label="Semester"
        options={semesters.map(({ level }) => ({ value: level, label: level }))}
        value={level}
        onChange={setLevel}
      />
      <div>
        <div
          aria-hidden
          className={cn(
            columns,
            "text-muted-foreground border-ink border-b pb-2 text-sm font-medium @max-2xl:hidden",
          )}
        >
          <span>Course</span>
          <span className="text-right">Credits</span>
          <span>Price in taka</span>
          <span>Discount code</span>
        </div>
        <ul className="divide-line divide-y">
          {courses.map((course) => (
            <li
              key={course.code}
              className={cn(
                columns,
                "flex flex-wrap items-center gap-x-4 gap-y-2 py-3 text-base",
              )}
            >
              <div className="flex w-full min-w-0 items-center gap-3">
                <CoursePart code={course.code} lab={course.type === "lab"} />
                <p className="min-w-0 wrap-anywhere">
                  <span className="text-ink block leading-snug font-semibold">
                    {course.title}
                  </span>
                  <span className="text-muted-foreground block text-sm">
                    {course.code}
                  </span>
                </p>
              </div>
              <p className="text-muted-foreground tabular-nums @2xl:text-right">
                {Number(course.credits)}
                <span className="@2xl:sr-only"> credits</span>
              </p>
              <OwnNumber
                key={course.code + course.amount + course.own}
                name={`Price of ${course.code}`}
                value={course.amount}
                least={1}
                most={HIGHEST_PRICE}
                usual={taka(course.standard)}
                own={course.own}
                save={(next) => setPrice(course.code, next)}
              />
              <Codes
                course={course}
                codes={codes.filter((one) => one.course === course.code)}
              />
            </li>
          ))}
          <li
            className={cn(
              columns,
              "flex flex-wrap items-center gap-x-4 gap-y-2 py-3 text-base",
            )}
          >
            <p className="min-w-0 @max-2xl:w-full @2xl:col-span-2">
              <span className="text-ink block font-semibold">
                The whole semester
              </span>
              <span className="text-muted-foreground block text-sm tabular-nums">
                {taka(amount)}
                {amount < full && ` instead of ${taka(full)}`}
              </span>
            </p>
            <OwnNumber
              key={level + percent + own}
              name={`Percent off semester ${level}`}
              value={percent}
              least={0}
              most={99}
              usual={settings.semesterPercent + "%"}
              own={own}
              save={(next) => setSemesterDiscount(level, next)}
            />
            <p className="text-muted-foreground">percent off</p>
          </li>
        </ul>
      </div>
      <p className="text-muted-foreground max-w-prose text-base">
        {taka(settings.perCredit)} for each credit, unless you type another
        price. A full semester is {settings.semesterPercent}% less.
      </p>
    </div>
  );
}

function OwnNumber({
  name,
  value,
  least,
  most,
  usual,
  own,
  save,
}: {
  name: string;
  value: number;
  least: number;
  most: number;
  usual: string;
  own: boolean;
  /** Nothing goes back to the usual one. */
  save: (next: number | null) => Promise<ActionResult<void>>;
}) {
  const [typed, type] = useState(String(value));
  const action = useScheduleAction(typed);
  const changed = typed !== String(value);
  return (
    <form
      className="flex min-w-0 flex-wrap items-center gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        void action.run(() => save(Number(typed)));
      }}
    >
      <Input
        aria-label={name}
        type="number"
        required
        min={least}
        max={most}
        className="w-22 tabular-nums"
        value={typed}
        onChange={({ target }) => type(target.value)}
      />
      {changed ? (
        <Button size="sm" variant="outline" disabled={action.pending}>
          Save
        </Button>
      ) : (
        own && (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="text-action px-2"
            disabled={action.pending}
            onClick={() => void action.run(() => save(null))}
          >
            Use {usual}
          </Button>
        )
      )}
      <ActionError error={action.error} className="basis-full" />
    </form>
  );
}

/** The codes that take something off one course, and a new one. */
function Codes({
  course: { code: course, title },
  codes,
}: {
  course: { code: string; title: string };
  codes: Code[];
}) {
  const [adding, setAdding] = useState(false);
  const [code, setCode] = useState("");
  const [percent, setPercent] = useState("");
  const action = useScheduleAction(code + percent);
  const removing = useScheduleAction();
  const id = useId();
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
      {codes.map((one) => (
        <span
          key={one.code}
          className="bg-selected text-action inline-flex max-w-full items-center rounded-sm pl-2 text-sm font-medium"
        >
          <span className="truncate">
            {one.code}, {one.percent}% off
          </span>
          <ConfirmAction
            title={`Remove ${one.code}?`}
            description={`Students can’t use it for ${course} any more. Payments that were sent with it stay as they are.`}
            confirm="Remove"
            onConfirm={() =>
              void removing.run(() => setDiscount(course, one.code, null))
            }
          >
            <Button
              size="icon-xs"
              variant="ghost"
              className="max-lg:size-11"
              aria-label={`Remove ${one.code} from ${course}`}
              disabled={removing.pending}
            >
              <X aria-hidden />
            </Button>
          </ConfirmAction>
        </span>
      ))}
      <ActionError error={removing.error} />
      <Dialog
        open={adding}
        onOpenChange={(open) => !action.pending && setAdding(open)}
      >
        <DialogTrigger asChild>
          <button
            type="button"
            className="section-link"
            aria-label={`Add a discount code for ${course}`}
          >
            Add one
          </button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Discount code for {course}</DialogTitle>
            <DialogDescription>
              It takes something off {title}, and many students can use it. It
              does not work for a full semester. Saving a code again changes its
              percent.
            </DialogDescription>
          </DialogHeader>
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              void action.run(
                () => setDiscount(course, code, Number(percent)),
                () => {
                  setCode("");
                  setPercent("");
                  setAdding(false);
                },
              );
            }}
          >
            <div className="grid gap-2">
              <Label htmlFor={id + "code"}>Code</Label>
              <Input
                id={id + "code"}
                required
                minLength={3}
                maxLength={32}
                value={code}
                onChange={({ target }) => setCode(target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor={id + "percent"}>Percent off</Label>
              <Input
                id={id + "percent"}
                type="number"
                required
                min={1}
                max={99}
                value={percent}
                onChange={({ target }) => setPercent(target.value)}
              />
            </div>
            <ActionError error={action.error} />
            <Button disabled={action.pending}>Save code</Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
