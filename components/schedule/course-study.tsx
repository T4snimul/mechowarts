"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronDown, FileText, Play } from "lucide-react";
import { TopicMark } from "@/components/shared/topic-row";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import type {
  StudyChapter,
  StudyLesson,
  StudyPlan,
  StudyUnit,
} from "@/lib/lessons/study-plan";
import { setTopicStudyAction } from "@/lib/schedule/actions";
import { drivePreviewUrl } from "@/lib/schedule/drive";
import { counted } from "@/lib/schedule/names";
import type { TopicStudy } from "@/lib/schedule/topics";
import { cn } from "@/lib/utils";
import ActionError from "./action-error";
import { useScheduleAction } from "./use-schedule-action";

/**
 * The syllabus of a course, by chapter. Each topic stands beside the lessons
 * and slides to learn it from.
 */
export default function CourseStudy({
  plan: { chapters, next },
  href,
  tick,
  study,
  taught,
}: {
  plan: StudyPlan;
  /** The page of the course, which every lesson adds its name to. */
  href: string;
  /** The course whose topics the student can mark as learned here. */
  tick?: string;
  /** What the student knows. Nothing for a course that is not theirs. */
  study?: TopicStudy;
  /** What happened in class, by topic. Nothing before the course begins. */
  taught?: ReadonlyMap<string, string>;
}) {
  /** The topic a link leads to, also one of the lessons on this page. */
  const wanted = useSearchParams().get("topic");
  const action = useScheduleAction();
  const known = (key: string) => study?.get(key) === "Learned";
  // A tap shows at once, and gives way when the page brings the same answer.
  const [taps, setTaps] = useState<ReadonlyMap<string, boolean>>(new Map());
  const waiting = [...taps].filter(([key, learned]) => learned !== known(key));
  if (waiting.length < taps.size) setTaps(new Map(waiting));
  const learned = (key: string) => taps.get(key) ?? known(key);

  const has = (test: (unit: StudyUnit) => boolean) =>
    chapters.findIndex(({ units }) => units.some(test));
  const chapterOf = (topic: string) =>
    has(({ topics }) => topics.some(({ key }) => key === topic));
  // Decided once, so that the last tick of a chapter does not close it.
  const [open, setOpen] = useState(() => {
    const first = wanted
      ? chapterOf(wanted)
      : next
        ? has(({ lessons }) => lessons.some(({ id }) => id === next.id))
        : tick
          ? has(({ topics }) => topics.some(({ key }) => !known(key)))
          : -1;
    return new Set(first < 0 ? [] : [first]);
  });
  const [shown, setShown] = useState(wanted);
  if (wanted !== shown) {
    setShown(wanted);
    const chapter = wanted ? chapterOf(wanted) : -1;
    if (chapter >= 0) setOpen(new Set(open).add(chapter));
  }
  const all = open.size === chapters.length;
  useEffect(() => {
    if (!wanted) return;
    // A chapter that was closed is on the page one moment later.
    const frame = requestAnimationFrame(() => {
      const mark = document.getElementById("topic-" + wanted);
      mark?.scrollIntoView?.({ block: "center" });
      mark?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [wanted]);

  async function toggle(topicKey: string) {
    if (!tick) return;
    const next = !learned(topicKey);
    setTaps((all) => new Map(all).set(topicKey, next));
    const ok = await action.run(() =>
      setTopicStudyAction({
        courseId: tick,
        topicKey,
        status: next ? "Learned" : null,
      }),
    );
    if (!ok)
      setTaps((all) => {
        const rest = new Map(all);
        rest.delete(topicKey);
        return rest;
      });
  }

  /** How far a chapter is, in one line. */
  function progress({ units }: StudyChapter) {
    const keys = units.flatMap(({ topics }) => topics.map(({ key }) => key));
    if (study)
      return `${keys.filter(learned).length} of ${keys.length} learned`;
    return taught
      ? `${keys.filter((key) => taught.get(key) === "Taught").length} of ${keys.length} taught`
      : counted(keys.length, "topic");
  }

  return (
    <div data-guide="syllabus" className="flex flex-col gap-3">
      {(tick || chapters.length > 1) && (
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <p className="text-muted-foreground text-sm">
            {tick &&
              "A finished lesson ticks its topics. Tick the ones you already know yourself."}
          </p>
          {chapters.length > 1 && (
            <Button
              variant="ghost"
              className="text-action -mx-3 px-3"
              onClick={() => setOpen(new Set(all ? [] : chapters.keys()))}
            >
              {all ? "Close all" : "Open all"}
            </Button>
          )}
        </div>
      )}
      <ActionError error={action.error} />
      {chapters.length > 1 ? (
        <div className="border-line divide-line divide-y border-y">
          {chapters.map((chapter, i) => (
            <Collapsible
              key={chapter.units[0]?.topics[0]?.key ?? chapter.title}
              open={open.has(i)}
              onOpenChange={(next) =>
                setOpen((now) => {
                  const rest = new Set(now);
                  if (next) rest.add(i);
                  else rest.delete(i);
                  return rest;
                })
              }
            >
              <h2>
                <CollapsibleTrigger className="group/chapter hover:bg-muted flex min-h-14 w-full items-center gap-3 py-3 text-left text-base lg:px-2">
                  <ChevronDown
                    aria-hidden
                    className="size-4 shrink-0 -rotate-90 transition-transform group-data-[state=open]/chapter:rotate-0 motion-reduce:transition-none"
                  />
                  <span className="min-w-0 flex-1 font-semibold wrap-anywhere">
                    {chapter.title}
                  </span>
                  <span className="text-muted-foreground shrink-0 text-sm tabular-nums">
                    {progress(chapter)}
                  </span>
                </CollapsibleTrigger>
              </h2>
              <CollapsibleContent className="lg:pl-7">
                {units(chapter)}
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      ) : (
        <div className="border-line border-b *:*:first:border-t-0">
          {units(chapters[0])}
        </div>
      )}
    </div>
  );

  function units({ units }: StudyChapter) {
    return (
      <ul>
        {units.map((unit) => (
          <li
            key={unit.topics[0].key}
            className="border-line grid gap-x-8 gap-y-1 border-t py-3 lg:grid-cols-2"
          >
            <ul aria-label="Topics" className="min-w-0">
              {unit.topics.map(topicRow)}
            </ul>
            {!!(unit.lessons.length + unit.slides.length) && (
              <ul
                aria-label="Learn them from"
                // On a phone they are below their topics, so step them in.
                className="min-w-0 max-lg:pl-9"
              >
                {unit.lessons.map(lessonRow)}
                {unit.slides.map(({ id, title, url }) => (
                  <li key={id}>
                    <Source
                      icon={<FileText aria-hidden className="size-4" />}
                      title={title}
                      detail="Slides"
                      url={drivePreviewUrl(url) ?? url}
                    />
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    );
  }

  function topicRow({ key, text }: StudyUnit["topics"][number]) {
    const status = taught?.get(key);
    const done = study ? learned(key) : status === "Taught";
    const note = study || !done ? inClass(status) : undefined;
    const name = (
      <span className="min-w-0 py-0.5">
        <span
          className={cn(
            "block text-base wrap-anywhere",
            key === wanted && "text-action font-semibold",
          )}
        >
          {text}
          {!tick && done && (
            <span className="sr-only">{study ? ", learned" : ", taught"}</span>
          )}
        </span>
        {note && (
          <span className="text-muted-foreground block text-sm">{note}</span>
        )}
      </span>
    );
    const row = "flex min-h-11 w-full items-start gap-3 py-2 text-left";
    return (
      <li key={key}>
        {tick ? (
          <button
            id={"topic-" + key}
            type="button"
            aria-pressed={done}
            aria-label={"I know " + text}
            onClick={() => void toggle(key)}
            className={cn(row, "hover:bg-muted -mx-1.5 rounded-md px-1.5")}
          >
            <TopicMark done={done} />
            {name}
          </button>
        ) : (
          <div id={"topic-" + key} tabIndex={-1} className={row}>
            {(study || taught) && <TopicMark done={done} />}
            {name}
          </div>
        )}
      </li>
    );
  }

  function lessonRow({ id, title, minutes, done, steps, rare }: StudyLesson) {
    const finished = done === steps;
    return (
      <li key={id} data-guide="lesson">
        <Source
          icon={
            finished ? (
              <TopicMark done />
            ) : (
              <Play aria-hidden className="size-4" />
            )
          }
          title={title}
          detail={[
            finished
              ? "Lesson, done"
              : done
                ? `Lesson, ${done} of ${steps} steps done`
                : `Lesson, ${minutes} min`,
            // Worth knowing before a class test: this one can wait.
            rare,
          ]
            .filter(Boolean)
            .join(" · ")}
          href={href + "&lesson=" + id}
          next={id === next?.id}
        />
      </li>
    );
  }
}

/** A lesson or a slide. A slide opens in a new tab. */
function Source({
  icon,
  title,
  detail,
  href,
  url,
  next,
}: {
  icon: ReactNode;
  title: string;
  detail: string;
  href?: string;
  url?: string;
  /** The one to go on with. */
  next?: boolean;
}) {
  const look =
    "group/source hover:bg-muted -mx-1.5 flex min-h-11 items-start gap-3 rounded-md px-1.5 py-2";
  const content = (
    <>
      <span className="text-action grid size-6 shrink-0 place-items-center">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="text-action block text-base font-semibold wrap-anywhere group-hover/source:underline">
          {title}
        </span>
        <span className="text-muted-foreground block text-sm tabular-nums">
          {next && "Next · "}
          {detail}
        </span>
      </span>
    </>
  );
  return href ? (
    <Link href={href} className={look}>
      {content}
    </Link>
  ) : (
    <a href={url} target="_blank" rel="noreferrer" className={look}>
      {content}
    </a>
  );
}

function inClass(status = "Planned") {
  if (status === "Planned") return undefined;
  return status === "In progress"
    ? "Being taught in class"
    : status + " in class";
}
