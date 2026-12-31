"use client";

import { useId, useState } from "react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import Choice from "@/components/shared/choice";
import { Button } from "@/components/ui/button";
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
        These count for every course and semester, unless you give one its own
        below.
      </p>
      <div className="grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

type Own = {
  /** It has its own number, not the one for all. */
  own: boolean;
  standard: number;
};

export function SemesterPrices({
  level,
  percent,
  courses,
  ...rest
}: Own & {
  level: string;
  percent: number;
  courses: (Own & { code: string; title: string; amount: number })[];
}) {
  return (
    <ul className="divide-line divide-y">
      <OwnNumber
        key={percent + "%" + rest.own}
        name="Percent off the full semester"
        value={percent}
        least={0}
        most={99}
        usual={rest.standard + "%"}
        own={rest.own}
        save={(next) => setSemesterDiscount(level, next)}
      />
      {courses.map(({ code, title, amount, own, standard }) => (
        <OwnNumber
          key={code + amount + own}
          name={`${code} · ${title}`}
          value={amount}
          least={1}
          most={HIGHEST_PRICE}
          usual={taka(standard)}
          own={own}
          save={(next) => setPrice(code, next)}
        />
      ))}
    </ul>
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
  const id = useId();
  const [typed, type] = useState(String(value));
  const action = useScheduleAction(typed);
  return (
    <li>
      <form
        className="flex flex-wrap items-center gap-x-3 gap-y-2 py-3"
        onSubmit={(event) => {
          event.preventDefault();
          void action.run(() => save(Number(typed)));
        }}
      >
        <Label
          htmlFor={id}
          className="min-w-0 flex-1 basis-64 text-base font-normal"
        >
          {name}
        </Label>
        <Input
          id={id}
          type="number"
          required
          min={least}
          max={most}
          className="w-28"
          value={typed}
          onChange={({ target }) => type(target.value)}
        />
        <Button
          variant="outline"
          disabled={action.pending || typed === String(value)}
        >
          Save
        </Button>
        {own && (
          <Button
            type="button"
            variant="ghost"
            disabled={action.pending}
            onClick={() => void action.run(() => save(null))}
          >
            Use {usual}
          </Button>
        )}
        <ActionError error={action.error} className="basis-full" />
      </form>
    </li>
  );
}

export function Codes({
  codes,
  courses,
}: {
  codes: { course: string; code: string; percent: number }[];
  courses: { code: string; title: string; level: string }[];
}) {
  const [course, choose] = useState(courses[0]?.code ?? "");
  const [code, setCode] = useState("");
  const [percent, setPercent] = useState("");
  const action = useScheduleAction(course + code + percent);
  const levelOf = new Map(courses.map((c) => [c.code, c.level]));
  return (
    <div className="grid gap-4">
      <p className="text-muted-foreground max-w-prose text-base">
        A code takes something off one course, and many students can use it. It
        does not work for a full semester. Saving a code again changes its
        percent.
      </p>
      <form
        className="flex flex-wrap items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          void action.run(
            () => setDiscount(course, code, Number(percent)),
            () => {
              setCode("");
              setPercent("");
            },
          );
        }}
      >
        <Choice
          label="Course"
          options={courses.map((c) => [c.code, `${c.code} · ${c.title}`])}
          group={(value) => "Semester " + levelOf.get(value)}
          value={course}
          onChange={choose}
          className="max-w-full sm:w-72"
        />
        <Input
          aria-label="Discount code"
          placeholder="Code"
          required
          minLength={3}
          maxLength={32}
          className="w-40"
          value={code}
          onChange={({ target }) => setCode(target.value)}
        />
        <Input
          aria-label="Percent off"
          placeholder="Percent off"
          type="number"
          required
          min={1}
          max={99}
          className="w-32"
          value={percent}
          onChange={({ target }) => setPercent(target.value)}
        />
        <Button variant="outline" disabled={action.pending}>
          Save code
        </Button>
        <ActionError error={action.error} className="basis-full" />
      </form>
      <ul className="divide-line divide-y">
        {codes.map((one) => (
          <li
            key={one.course + one.code}
            className="flex flex-wrap items-center justify-between gap-3 py-2 text-base"
          >
            <span>
              {one.code} · {one.course} · {one.percent}% off
            </span>
            <Button
              variant="ghost"
              className="text-danger"
              aria-label={`Remove ${one.code} from ${one.course}`}
              disabled={action.pending}
              onClick={() =>
                void action.run(() => setDiscount(one.course, one.code, null))
              }
            >
              Remove
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
