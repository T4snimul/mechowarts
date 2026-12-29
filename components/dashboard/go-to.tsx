"use client";

import { useRouter } from "next/navigation";
import {
  startTransition,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { openToGuests } from "@/lib/guest-rules";
import { courseHref } from "@/lib/schedule/machines";
import type { OwnCourse } from "@/lib/schedule/own-courses";
import { loadCourses } from "./go-to-courses";
import {
  chat,
  places,
  profilePlace,
  tabHref,
  type Place,
  type Tab,
} from "./places";

type Props = {
  /** Where the student is now. */
  place: Place | undefined;
  tab: Tab | undefined;
  params: URLSearchParams;
  can: Record<NonNullable<Tab["only"]>, boolean>;
  guest: boolean;
  onNavigate: (href: string) => void;
};

/** Every page this student may open, in the order of the menu. */
function pagesFor({ place: here, params, can, guest }: Props) {
  return [...places, profilePlace, chat].flatMap((place) => {
    const tabs: Tab[] = place.tabs.length ? place.tabs : [place];
    return tabs
      .filter(
        ({ only, href }) =>
          (!only || can[only]) && (!guest || openToGuests(href)),
      )
      .map((tab) => ({
        title: tab.label,
        detail: tab.more ?? (tab.label === place.label ? "" : place.label),
        // The series and semester stay, as they do between tabs.
        href: tabHref(place, tab, place === here ? params : NOTHING),
        words: place.label,
        board: !!tab.board,
      }));
  });
}
const NOTHING = new URLSearchParams();

const split = (text: string) => text.toLowerCase().split(/\s+/).filter(Boolean);

/**
 * Something is found when it has every word that was typed. A title with words
 * that start like them comes first, then other titles, then descriptions.
 */
export function rank(search: string, title: string, others: string[]) {
  const words = split(search);
  const starts = split(title);
  if (words.every((word) => starts.some((start) => start.startsWith(word))))
    return 1;
  const has = (text: string) => words.every((word) => text.includes(word));
  if (has(title.toLowerCase())) return 0.7;
  return has([title, ...others].join(" ").toLowerCase()) ? 0.4 : 0;
}

/** Jumps to a page or a course by its name. */
export default function GoTo({
  open,
  onOpenChange,
  returnTo,
  ...props
}: Props & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** What has the focus again afterwards. */
  returnTo: RefObject<HTMLElement | null>;
}) {
  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      onCloseAutoFocus={() => returnTo.current?.focus()}
      title="Go to"
      description="Type the name of a page, or the name or code of a course."
    >
      <Choices {...props} onDone={() => onOpenChange(false)} />
    </CommandDialog>
  );
}

function Choices({ onDone, ...props }: Props & { onDone: () => void }) {
  const { tab, guest, onNavigate } = props;
  const router = useRouter();
  const pages = pagesFor(props);
  const first = pages[0].href;
  const [courses, setCourses] = useState<OwnCourse[] | "failed" | undefined>(
    guest ? [] : undefined,
  );
  const [chosen, setChosen] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (guest) return;
    let left = false;
    loadCourses().then(
      (found) => {
        if (left) return;
        setCourses(found);
        // They come above the pages. Start there, unless somebody already did.
        if (found.length && !input.current?.value)
          setChosen((now) => (now === first ? courseHref(found[0]) : now));
      },
      () => !left && setCourses("failed"),
    );
    return () => {
      left = true;
    };
  }, [guest, first]);

  const go = (href: string, board = false) => {
    onDone();
    // Boards share one page that is already loaded.
    if (board && tab?.board) window.history.pushState(null, "", href);
    else
      startTransition(() => {
        onNavigate(href);
        router.push(href);
      });
  };

  return (
    <Command
      label="Page or course"
      value={chosen}
      onValueChange={setChosen}
      filter={(_, search, [title = "", ...others] = []) =>
        rank(search, title, others)
      }
    >
      <CommandInput ref={input} placeholder="Page or course" maxLength={80} />
      <CommandList>
        <CommandEmpty>No page or course has that name.</CommandEmpty>
        {!Array.isArray(courses) && (
          <p
            role="status"
            className="text-muted-foreground px-4.5 pt-3.5 text-sm"
          >
            {courses
              ? "Your courses could not be loaded. Check your connection."
              : "Loading your courses…"}
          </p>
        )}
        {Array.isArray(courses) && courses.length > 0 && (
          <CommandGroup heading="Your courses">
            {courses.map((course) => {
              const href = courseHref(course);
              return (
                <CommandItem
                  key={href}
                  value={href}
                  // Many write a code without its space.
                  keywords={[
                    course.title,
                    course.code,
                    course.code.replaceAll(" ", ""),
                  ]}
                  onSelect={() => go(href)}
                >
                  <Row title={course.title} detail={course.code} />
                </CommandItem>
              );
            })}
          </CommandGroup>
        )}
        <CommandGroup heading="Pages">
          {pages.map(({ title, detail, href, words, board }) => (
            <CommandItem
              key={href}
              value={href}
              keywords={[title, detail, words]}
              onSelect={() => go(href, board)}
            >
              <Row title={title} detail={detail} />
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

function Row({ title, detail }: { title: string; detail: string }) {
  return (
    <span className="flex min-w-0 flex-1 items-baseline justify-between gap-4 text-base">
      <span className="min-w-0">{title}</span>
      <span className="text-muted-foreground max-w-1/2 shrink-0 text-right text-sm tabular-nums">
        {detail}
      </span>
    </span>
  );
}
