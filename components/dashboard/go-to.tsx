"use client";

import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  startTransition,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { flushSync } from "react-dom";
import {
  Calculator,
  ChevronDown,
  ExternalLink,
  FileText,
  History,
  ListChecks,
  MessageCircleQuestion,
  Moon,
  Play,
  UserRound,
  UserSearch,
  type LucideIcon,
} from "lucide-react";
import PersonAvatar from "@/components/schedule/teacher-avatar";
import CoursePart from "@/components/shared/course-part";
import {
  Command,
  CommandDialog,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { calculate } from "@/lib/go-to/calculate";
import type { ComingUp, GoToIndex, OwnCourse } from "@/lib/go-to/types";
import { openToGuests } from "@/lib/guest-rules";
import { questionsHref } from "@/lib/questions/marking";
import { courseHref } from "@/lib/schedule/machines";
import { plain, prepare, rank, type Ready } from "./go-to-find";
import { loadIndex } from "./go-to-index";
import {
  addRecent,
  clearRecent,
  readRecent,
  type Recent,
} from "./go-to-recent";
import {
  chat,
  managePlace,
  openTabs,
  places,
  profilePlace,
  tabHref,
  type Can,
  type Place,
  type Tab,
} from "./places";

type Props = {
  /** Whose device memory it uses. */
  who: string;
  /** Where the student is now. */
  place: Place | undefined;
  tab: Tab | undefined;
  params: URLSearchParams;
  can: Can;
  guest: boolean;
  onNavigate: (href: string) => void;
};

const GROUPS = {
  course: "Courses",
  date: "Tests and deadlines",
  lesson: "Lessons",
  topic: "Syllabus topics",
  material: "Slides, books and notes",
  person: "People",
  page: "Pages",
  switch: "Switches",
} as const;
type Kind = keyof typeof GROUPS;
const isKind = (kind: string): kind is Kind => Object.hasOwn(GROUPS, kind);

/** One line of the list, wherever it comes from. */
type Row = {
  kind: Kind;
  title: string;
  detail: string;
  /** An address in the app, one of the web, or "dark" for that switch. */
  to: string;
  icon?: LucideIcon;
  code?: string;
  lab?: boolean;
  photo?: string;
  /** From another semester, so it comes after the same from this one. */
  other?: boolean;
  board?: boolean;
  /** It only shows when one of these is typed too, such as "slides". */
  asks?: string[];
  ready: Ready;
};

/** Each group shows its best few, and the rest after one more press. */
const FEW = 4;
const NOTHING = new URLSearchParams();
const DARK = "dark";

/** Every page this student may open, in the order of the menu. */
function pagesFor({ place: here, params, can, guest }: Props): Row[] {
  return [...places, managePlace, profilePlace, chat].flatMap((place) => {
    const tabs: Tab[] = place.tabs.length
      ? openTabs(place, can, guest)
      : guest && !openToGuests(place.href)
        ? []
        : [place];
    return tabs.map((tab) => {
      const detail =
        tab.about ?? (tab.label === place.label ? "" : place.label);
      return {
        kind: "page" as const,
        title: tab.label,
        detail,
        // The series and semester stay, as they do between tabs.
        to: tabHref(place, tab, place === here ? params : NOTHING),
        icon: place.icon ?? UserRound,
        board: !!tab.board,
        ready: prepare(tab.label, [detail, place.label]),
      };
    });
  });
}

/** What students open in a course, by the words they would type for it. */
const PARTS: {
  name: string;
  words: string[];
  href: (course: OwnCourse) => string | null;
}[] = [
  {
    name: "Materials",
    words: ["materials", "slides", "books", "notes", "pdf"],
    href: (course) => courseHref(course) + "&tab=materials",
  },
  {
    name: "Questions",
    words: ["questions", "past", "papers", "practice", "practise", "bank"],
    href: ({ type, code }) =>
      type === "theory" ? questionsHref({ course: code }) : null,
  },
  {
    name: "Submissions",
    words: ["submissions", "assignments", "reports", "hand"],
    href: (course) => courseHref(course) + "&tab=submissions",
  },
  {
    name: "Syllabus",
    words: ["syllabus", "topics", "chapters"],
    href: (course) => courseHref(course) + "&tab=syllabus",
  },
  {
    name: "Start focus",
    words: ["focus", "timer", "study", "start", "pomodoro"],
    href: ({ id }) => "/dashboard/pomodoro?course=" + encodeURIComponent(id),
  },
];

const courseRow = (course: OwnCourse): Row => ({
  kind: "course",
  title: course.title,
  detail: course.code,
  to: courseHref(course),
  code: course.code,
  lab: course.type === "lab",
  ready: prepare(course.title, [course.code]),
});

/** Everything that was loaded, in the order that counts among equals. */
function rowsOf({ courses, found }: GoToIndex): Row[] {
  const all = [
    ...courses.map(courseRow),
    ...courses.flatMap((course) =>
      PARTS.flatMap(({ name, words, href }): Row[] => {
        const to = href(course);
        return to
          ? [
              {
                ...courseRow(course),
                title: `${name}, ${course.title}`,
                to,
                asks: words,
                ready: prepare(course.title, [course.code, ...words]),
              },
            ]
          : [];
      }),
    ),
    ...found.map(({ words, ...one }) => ({
      ...one,
      to: "url" in one ? one.url : one.href,
      ready: prepare(one.title, [one.detail, words]),
    })),
  ];
  // The same file can be there twice, and nobody needs it twice.
  return [...new Map(all.map((row) => [valueOf(row.kind, row), row])).values()];
}

const comingRow = ({ title, detail, href, code }: ComingUp): Row => ({
  kind: "date",
  title,
  detail,
  to: href,
  code,
  ready: prepare(title),
});
const recentRow = ({ kind, ...one }: Recent): Row => ({
  ...one,
  kind: isKind(kind) ? kind : "page",
  // A page finds its own icon below. This is for one that is gone.
  icon: History,
  ready: prepare(one.title),
});

/** The groups of a search, the one with the best find on top. */
function search(rows: Row[], text: string, recent: Recent[]) {
  const words = plain(text).split(" ");
  const opened = new Set(recent.map(({ to }) => to));
  const groups = new Map<Kind, { row: Row; score: number }[]>();
  for (const row of rows) {
    const score = rank(text, row.ready);
    if (!score) continue;
    if (
      row.asks &&
      !words.some(
        (word) =>
          word.length > 2 && row.asks!.some((ask) => ask.startsWith(word)),
      )
    )
      continue;
    const all = groups.get(row.kind) ?? [];
    groups.set(row.kind, all);
    all.push({
      row,
      score: score + (opened.has(row.to) ? 0.5 : 0) - (row.other ? 0.5 : 0),
    });
  }
  const order = Object.keys(GROUPS);
  return [...groups]
    .map(([kind, all]) => {
      const sorted = all.toSorted((a, b) => b.score - a.score);
      return { kind, best: sorted[0].score, rows: sorted.map((a) => a.row) };
    })
    .toSorted(
      (a, b) =>
        b.best - a.best || order.indexOf(a.kind) - order.indexOf(b.kind),
    );
}

/** Finds anything in the app by its name, and works out a sum. */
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
      description="Type the name of a lesson, a course, a person or a page, or a sum."
      className="sm:top-[12vh] sm:max-w-xl"
    >
      <Choices {...props} onDone={() => onOpenChange(false)} />
    </CommandDialog>
  );
}

/** The same thing can be in two groups, and each line needs its own name.
 * The list takes spaces off its ends. */
const valueOf = (group: string, { to, title, detail }: Row) =>
  [group, to, title, detail].join(" ").trim();

function Choices({ onDone, ...props }: Props & { onDone: () => void }) {
  const { who, tab, guest, onNavigate } = props;
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const pages = pagesFor(props);
  const [index, setIndex] = useState<GoToIndex | "failed" | undefined>(
    // The guest copy has nobody's courses to ask for.
    guest ? { courses: [], next: [], found: [] } : undefined,
  );
  const [recent, setRecent] = useState(() => readRecent(who));
  const [text, setText] = useState("");
  const [whole, setWhole] = useState<Kind>();
  const [chosen, setChosen] = useState("");
  const [copied, setCopied] = useState<"yes" | "no">();
  /** When it was opened. A class that is over by then is not next. */
  const [opened] = useState(Date.now);
  const input = useRef<HTMLInputElement>(null);

  const firstPage = valueOf("page", pages[0]);
  useEffect(() => {
    if (guest) return;
    let left = false;
    loadIndex().then(
      (found) => {
        if (left) return;
        setIndex(found);
        // These come above the pages. Start at the top, unless somebody
        // already chose or typed.
        const top = found.next.some(({ ends }) => ends > Date.now())
          ? "next"
          : found.courses.length && !readRecent(who).length
            ? "course"
            : null;
        if (!top || input.current?.value) return;
        const row =
          top === "next"
            ? comingRow(found.next.find(({ ends }) => ends > Date.now())!)
            : courseRow(found.courses[0]);
        setChosen((now) =>
          now === firstPage || now.startsWith("recent ")
            ? valueOf(top, row)
            : now,
        );
      },
      () => !left && setIndex("failed"),
    );
    return () => {
      left = true;
    };
  }, [guest, firstPage, who]);

  const loaded = typeof index === "object" ? index : undefined;
  const rows = useMemo(() => (loaded ? rowsOf(loaded) : []), [loaded]);
  const dark = resolvedTheme === "dark";
  const theme: Row = {
    kind: "switch",
    title: dark ? "Turn dark mode off" : "Turn dark mode on",
    detail: "Changes it on this device",
    to: DARK,
    icon: Moon,
    ready: prepare("Dark mode", ["light theme night look"]),
  };

  const words = text.trim();
  const answer = calculate(text);
  const groups = words ? search([...rows, ...pages, theme], text, recent) : [];
  const next = (loaded?.next ?? [])
    .filter(({ ends }) => ends > opened)
    .slice(0, 2);

  const go = (row: Row) => {
    if (row.to === DARK) {
      setTheme(dark ? "light" : "dark");
      return onDone();
    }
    const { title, detail, to, kind, code, lab } = row;
    addRecent(who, { title, detail, to, kind, code, lab });
    onDone();
    if (!to.startsWith("/")) window.open(to, "_blank", "noopener,noreferrer");
    // Boards share one page that is already loaded.
    else if (row.board && tab?.board) window.history.pushState(null, "", to);
    else
      startTransition(() => {
        onNavigate(to);
        router.push(to);
      });
  };
  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied("yes");
    } catch {
      setCopied("no");
    }
  };

  const item = (group: string, row: Row) => (
    <CommandItem
      key={valueOf(group, row)}
      value={valueOf(group, row)}
      onSelect={() => go(row)}
      className="gap-3"
    >
      <Line {...row} pages={pages} />
    </CommandItem>
  );
  /** A search of a page, for what is too much to load here. */
  const further = [
    {
      title: "Search the questions",
      icon: MessageCircleQuestion,
      to: questionsHref({ q: words.slice(0, 80) }),
    },
    {
      title: "Search the students",
      icon: UserSearch,
      to: "/dashboard/family/students?q=" + encodeURIComponent(words),
    },
  ].filter(() => !guest);

  return (
    <Command
      label="What to find"
      value={chosen}
      onValueChange={setChosen}
      shouldFilter={false}
      className="max-sm:min-h-full"
    >
      <CommandInput
        ref={input}
        value={text}
        onValueChange={(next) => {
          setText(next);
          setWhole(undefined);
          setCopied(undefined);
        }}
        placeholder="Lesson, course, person, page or sum"
        enterKeyHint="go"
        maxLength={80}
      />
      <CommandList className="sm:max-h-[min(30rem,65vh)]">
        {index === undefined || index === "failed" ? (
          <p
            role="status"
            className="text-muted-foreground px-4.5 pt-3.5 text-sm"
          >
            {index
              ? "Lessons, courses and people could not be loaded. Check your connection."
              : "Loading your lessons, courses and people…"}
          </p>
        ) : (
          words &&
          !answer &&
          !groups.length && (
            <p
              role="status"
              className="text-muted-foreground px-4.5 pt-3.5 text-base wrap-anywhere"
            >
              Nothing here is called “{words}”.
            </p>
          )
        )}
        {answer && (
          <CommandGroup heading="Answer">
            <CommandItem
              value="answer"
              onSelect={() => copy(answer.value)}
              className="gap-3"
            >
              <Line
                icon={Calculator}
                title={"= " + answer.value}
                detail={answer.detail}
              />
              <span
                role="status"
                className="text-muted-foreground shrink-0 text-sm"
              >
                {copied === "yes"
                  ? "Copied"
                  : copied
                    ? "Could not copy"
                    : "Copy"}
              </span>
            </CommandItem>
          </CommandGroup>
        )}
        {words ? (
          <>
            {groups.map(({ kind, rows }) => {
              const shown = whole === kind ? rows : rows.slice(0, FEW);
              return (
                <CommandGroup key={kind} heading={GROUPS[kind]}>
                  {shown.map((row) => item(kind, row))}
                  {shown.length < rows.length && (
                    <CommandItem
                      value={"all " + kind}
                      onSelect={() => {
                        // Go on where the list was cut off. First, because
                        // the list starts over when what is chosen goes away.
                        flushSync(() =>
                          setChosen(valueOf(kind, rows[FEW - 1])),
                        );
                        setWhole(kind);
                      }}
                      className="text-action gap-3 text-base"
                    >
                      <span className="grid size-8 shrink-0 place-items-center">
                        <ChevronDown aria-hidden />
                      </span>
                      Show all {rows.length}
                    </CommandItem>
                  )}
                </CommandGroup>
              );
            })}
            {/* Not before the rest, or Enter would choose it too early. */}
            {index !== undefined && !answer && further.length > 0 && (
              <CommandGroup heading="Look further">
                {further.map(({ title, icon, to }) => (
                  <CommandItem
                    key={to}
                    value={"further " + to}
                    className="gap-3"
                    onSelect={() => {
                      onDone();
                      startTransition(() => {
                        onNavigate(to);
                        router.push(to);
                      });
                    }}
                  >
                    <Line icon={icon} title={title} detail={`For “${words}”`} />
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </>
        ) : (
          <>
            {next.length > 0 && (
              <CommandGroup heading="Next">
                {next.map((one) => item("next", comingRow(one)))}
              </CommandGroup>
            )}
            {recent.length > 0 && (
              <CommandGroup heading="Opened from here">
                {recent.map((one) => item("recent", recentRow(one)))}
                <CommandItem
                  value="forget"
                  onSelect={() => {
                    clearRecent(who);
                    setRecent([]);
                  }}
                  className="text-muted-foreground pl-14"
                >
                  Clear this list
                </CommandItem>
              </CommandGroup>
            )}
            {!!loaded?.courses.length && (
              <CommandGroup heading="Your courses">
                {loaded.courses.map((course) =>
                  item("course", courseRow(course)),
                )}
              </CommandGroup>
            )}
            <CommandGroup heading="Pages">
              {pages.map((page) => item("page", page))}
            </CommandGroup>
          </>
        )}
      </CommandList>
    </Command>
  );
}

/** A picture, the name, and below it what it is. */
function Line({
  title,
  detail,
  pages = [],
  ...look
}: Pick<Row, "title" | "detail"> &
  Partial<Pick<Row, "kind" | "icon" | "code" | "lab" | "photo" | "to">> & {
    pages?: Row[];
  }) {
  return (
    <>
      {picture(title, look, pages)}
      <span className="grid min-w-0 flex-1 text-base">
        <span className="wrap-anywhere">{title}</span>
        {detail && (
          <span className="text-muted-foreground truncate text-sm tabular-nums">
            {detail}
          </span>
        )}
      </span>
      {look.to && /^https?:/.test(look.to) && (
        <>
          <ExternalLink aria-hidden className="text-muted-foreground" />
          <span className="sr-only">Opens in a new tab</span>
        </>
      )}
    </>
  );
}

const icons: Partial<Record<Kind, LucideIcon>> = {
  lesson: Play,
  topic: ListChecks,
  material: FileText,
};
function picture(
  title: string,
  { kind, icon, code, lab, photo, to }: Partial<Row>,
  pages: Row[],
): ReactNode {
  if (kind === "person") return <PersonAvatar name={title} photo={photo} />;
  if ((kind === "course" || kind === "date") && code)
    return <CoursePart code={code} lab={lab} size="sm" />;
  const Icon =
    (kind && icons[kind]) ??
    pages.find((page) => page.to === to)?.icon ??
    icon ??
    FileText;
  return (
    <span className="text-action grid size-8 shrink-0 place-items-center">
      <Icon aria-hidden className="size-5" />
    </span>
  );
}
