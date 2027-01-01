"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { Dialog } from "radix-ui";
import { FileUp, Plus, Search } from "lucide-react";
import Block from "@/components/shared/block";
import Choice from "@/components/shared/choice";
import CoursePart from "@/components/shared/course-part";
import EmptyNote from "@/components/shared/empty-note";
import FilterPills from "@/components/shared/filter-pills";
import PageHeader from "@/components/shared/page-header";
import { useAskFirst } from "@/components/shared/use-ask-first";
import FormSheet from "@/components/questions/form-sheet";
import QuestionForm, { type Topic } from "@/components/questions/question-form";
import QuestionText from "@/components/questions/question-text";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  SheetBody,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { saveQuestion } from "@/lib/questions/actions";
import type {
  BankFilters,
  BankList,
  QuestionView,
} from "@/lib/questions/manage";
import { askedWhere, gist, manageHref, reasons } from "@/lib/questions/marking";
import { counted, listed } from "@/lib/schedule/names";
import { cn } from "@/lib/utils";
import { useWide } from "../use-wide";
import ImportQuestions from "./import";
import QuestionPanel from "./question-panel";

const lists: [BankList, string][] = [
  ["reported", "Reported"],
  ["draft", "New"],
  ["checked", "Checked"],
  ["retired", "Retired"],
];

const empty: Record<BankList, { title: string; text: string }> = {
  reported: {
    title: "Nothing is reported",
    text: "When a student thinks something is wrong with a question, it waits for you here.",
  },
  draft: {
    title: "No new questions",
    text: "Questions you write or import start here. They can be used right away.",
  },
  checked: {
    title: "No checked questions yet",
    text: "If you are sure of an answer, open the question and mark it as checked.",
  },
  retired: {
    title: "No retired questions",
    text: "Retire a question to stop using it without losing it.",
  },
};

function title(ready: number, reported: number) {
  if (reported)
    return reported === 1
      ? "1 question was reported"
      : `${reported} questions were reported`;
  if (!ready) return "No questions for this course yet";
  return ready === 1 ? "1 question is ready" : `${ready} questions are ready`;
}

/** One line about a question: its topic, its marks and where it was asked. */
const about = ({ topic, marks }: QuestionView, asked: string[]) =>
  [topic ?? "Any topic", marks && counted(marks, "mark"), ...asked]
    .filter(Boolean)
    .join(" · ");

export default function QuestionBank({
  courses,
  course,
  topics,
  used,
  ready,
  count,
  list,
  filters,
  questions,
  opened = null,
  reported,
}: {
  courses: { code: string; title: string; level: string }[];
  course: string;
  /** Every topic of the course, for writing a question. */
  topics: Topic[];
  /** The topics that have questions, to choose from. */
  used: { id: string; name: string }[];
  /** How many questions students can practise. */
  ready: number;
  count: Record<BankList, number>;
  list: BankList;
  filters: BankFilters;
  questions: QuestionView[];
  /** The question that a link asked for. */
  opened?: QuestionView | null;
  /** Every course that has reported questions, with how many. */
  reported: { code: string; title: string; count: number }[];
}) {
  const router = useRouter();
  const [loading, start] = useTransition();
  const [open, setOpen] = useState(opened);
  const [adding, setAdding] = useState<"one" | "many" | null>(null);
  const { topic, kind, text } = filters;
  const show = (next: Parameters<typeof manageHref>[0]) =>
    start(() =>
      router.push(
        manageHref({ course, state: list, topic, kind, q: text, ...next }),
      ),
    );
  const clear = { topic: undefined, kind: undefined, q: undefined };
  // It can leave the list while it is open, and what was typed has to stay.
  const index = questions.findIndex(({ id }) => id === open?.id);
  const wide = useWide();
  // With room for it, a question is always open beside the list.
  const question =
    (open && (questions[index] ?? open)) ||
    (wide ? (questions[0] ?? null) : null);
  const at = questions.findIndex(({ id }) => id === question?.id);
  /** Goes up to show the same question from its start again. */
  const [round, setRound] = useState(0);
  const wanted = useRef<QuestionView | null>(null);
  const turnTo = (next: QuestionView | null) => {
    setOpen(next);
    setRound((n) => n + 1);
  };
  const ask = useAskFirst(
    wide,
    () => turnTo(wanted.current),
    `${question?.id} ${round}`,
  );
  const leaveFor = (next: QuestionView | null) => {
    wanted.current = next;
    ask.onOpenChange(false);
  };
  const here = reported.find(({ code }) => code === course)?.count ?? 0;
  const name = courses.find(({ code }) => code === course)?.title ?? course;
  const all = reported.reduce((sum, { count }) => sum + count, 0);
  const levels = new Map(courses.map(({ code, level }) => [code, level]));

  return (
    <div className="stack page-width">
      <PageHeader
        title={title(ready, here)}
        detail={
          here
            ? `Students can still practise on all ${counted(ready, "question")} of ${name}.`
            : "Students practise on every question that isn’t retired. They report mistakes and fix them together."
        }
        actions={
          <div className="flex flex-wrap items-center gap-2 max-sm:w-full">
            <div className="flex min-w-0 items-center gap-2 max-sm:w-full">
              <CoursePart code={course} size="sm" />
              <Choice
                label="Course"
                value={course}
                onChange={(code) =>
                  show({ course: code, state: undefined, ...clear })
                }
                options={courses.map(
                  ({ code, title }) => [code, code + " · " + title] as const,
                )}
                group={(code) => "Semester " + levels.get(code)}
                className="max-w-full min-w-0 max-sm:flex-1 sm:max-w-72"
              />
            </div>
            <div className="flex flex-wrap gap-2" data-guide="add-questions">
              <Button variant="outline" onClick={() => setAdding("many")}>
                <FileUp aria-hidden /> Import
              </Button>
              <Button
                variant={here ? "outline" : "default"}
                onClick={() => setAdding("one")}
              >
                <Plus aria-hidden /> Add a question
              </Button>
            </div>
          </div>
        }
      />
      {reported.some(({ code }) => code !== course) && (
        <p className="text-base">
          {all === 1
            ? "1 question is reported in all your courses: "
            : all + " questions are reported in all your courses: "}
          {reported.map(({ code, title, count }, i) => (
            <span key={code}>
              {i > 0 && ", "}
              <Link
                href={manageHref({ course: code, state: "reported" })}
                className="text-action underline"
              >
                {title}
              </Link>{" "}
              {count}
            </span>
          ))}
        </p>
      )}
      <div data-guide="questions" className="stack">
        <FilterPills
          label="Show"
          value={list}
          onChange={(state) => show({ state })}
          options={lists.map(([value, label]) => ({
            value,
            label,
            count: count[value],
          }))}
        />
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,12rem)]">
          <form
            role="search"
            className="relative"
            onSubmit={(event) => {
              event.preventDefault();
              const q = String(new FormData(event.currentTarget).get("q"));
              show({ q: q.trim() || undefined });
            }}
          >
            <Search
              aria-hidden
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
            />
            <Input
              key={text}
              type="search"
              name="q"
              defaultValue={text}
              aria-label="Search this course"
              placeholder="Search this course"
              enterKeyHint="search"
              maxLength={80}
              className="pl-9"
              // The browser's own button to empty the box sends nothing.
              onChange={(event) => {
                if (!event.target.value && text) show({ q: undefined });
              }}
            />
          </form>
          <Choice
            label="Topic"
            value={topic ?? ""}
            onChange={(topic) => show({ topic })}
            options={[
              ["", "Any topic"],
              ...used.map(({ id, name }) => [id, name] as const),
            ]}
            className="w-full"
          />
          <Choice
            label="Kind of question"
            value={kind ?? ""}
            onChange={(kind) => show({ kind })}
            options={[
              ["", "Any kind"],
              ["choice", "Pick one of four"],
              ["number", "Work out a number"],
              ["written", "Written answer"],
            ]}
            className="w-full"
          />
        </div>
        {questions.length ? (
          <div
            className={cn(
              "grid items-start gap-4.5",
              wide && "grid-cols-[minmax(0,22rem)_minmax(0,1fr)]",
            )}
          >
            <Block aria-label="Questions" className="p-2!">
              <ul
                aria-busy={loading}
                className={cn("divide-line divide-y", loading && "opacity-60")}
              >
                {questions.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-current={wide && item.id === question?.id}
                      onClick={() => (wide ? leaveFor(item) : setOpen(item))}
                      className={cn(
                        "flex w-full flex-col gap-1 rounded-sm p-3 text-left",
                        wide && item.id === question?.id
                          ? "bg-selected"
                          : "hover:bg-muted",
                      )}
                    >
                      {!!item.reports.length && (
                        <span className="text-ink text-base font-semibold">
                          {[
                            ...new Set(
                              item.reports.map(({ reason }) => reasons[reason]),
                            ),
                          ].join(", ")}
                        </span>
                      )}
                      <span className="text-ink line-clamp-2 w-full text-base font-normal wrap-anywhere [&_.katex-display]:my-0! [&_.katex-display>.katex]:text-left!">
                        {gist(item.body).length ? (
                          <QuestionText pieces={gist(item.body)} />
                        ) : (
                          "A picture or a table"
                        )}
                      </span>
                      <span className="text-muted-foreground text-sm font-normal wrap-anywhere">
                        {item.reports.length
                          ? "Reported by " +
                            listed([
                              ...new Set(
                                item.reports.map(({ by, mine }) =>
                                  mine ? "you" : by,
                                ),
                              ),
                            ])
                          : about(
                              item,
                              item.askedIn.length
                                ? [
                                    "asked in " +
                                      item.askedIn.toReversed().join(", "),
                                  ]
                                : [],
                            )}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              {count[list] > questions.length && (
                <Button
                  variant="outline"
                  className="m-2"
                  disabled={loading}
                  onClick={() => show({ most: questions.length + 60 })}
                >
                  Show more
                </Button>
              )}
            </Block>
            {wide && question && (
              // The same panel as on a phone, only without covering the page.
              <Dialog.Root
                open
                modal={false}
                onOpenChange={() => leaveFor(question)}
              >
                <Dialog.Content
                  className="sheet flex flex-col p-0! text-sm outline-none"
                  onOpenAutoFocus={(event) => event.preventDefault()}
                  onInteractOutside={(event) => event.preventDefault()}
                  onEscapeKeyDown={(event) => event.preventDefault()}
                  onChange={ask.onChange}
                >
                  {panel(question)}
                  {ask.question}
                </Dialog.Content>
              </Dialog.Root>
            )}
          </div>
        ) : topic || kind || text ? (
          <Block>
            <EmptyNote
              title="Nothing found in this list"
              action={
                <Button variant="outline" onClick={() => show(clear)}>
                  Show all questions
                </Button>
              }
            >
              Look in the other lists above, or clear the search and the
              filters.
            </EmptyNote>
          </Block>
        ) : (
          <Block>
            <EmptyNote title={empty[list].title}>{empty[list].text}</EmptyNote>
          </Block>
        )}
      </div>

      {!wide && (
        <FormSheet
          open={!!question}
          onOpenChange={() => setOpen(null)}
          about={question?.id}
          className="sm:max-w-xl"
        >
          {question && panel(question)}
        </FormSheet>
      )}
      <FormSheet
        open={!!adding}
        onOpenChange={() => setAdding(null)}
        className="sm:max-w-xl"
      >
        <SheetHeader>
          <SheetTitle>
            {adding === "many" ? "Import questions" : "Add a question"}
          </SheetTitle>
          <SheetDescription>
            {course}. Students can practise on what you add right away.
          </SheetDescription>
        </SheetHeader>
        <SheetBody>
          {adding === "many" ? (
            <ImportQuestions
              course={course}
              topic={topics[0]?.text}
              onDone={() => {
                setAdding(null);
                show({ state: "draft", ...clear });
              }}
            />
          ) : (
            adding && (
              <QuestionForm
                topics={topics}
                asked
                save={({ topicKey, question, exams, figures }) =>
                  saveQuestion({ course, topicKey, question, exams, figures })
                }
                onDone={() => {
                  setAdding(null);
                  show({ state: "draft", ...clear });
                }}
              />
            )
          )}
        </SheetBody>
      </FormSheet>
    </div>
  );

  function panel(question: QuestionView) {
    return (
      <QuestionPanel
        key={question.id + round}
        question={question}
        course={course}
        topics={topics}
        about={about(question, askedWhere(question))}
        // Checking many in a row is common, so the next one opens.
        onDone={() => turnTo(at < 0 ? null : (questions[at + 1] ?? null))}
        onClose={() => turnTo(null)}
      />
    );
  }
}
