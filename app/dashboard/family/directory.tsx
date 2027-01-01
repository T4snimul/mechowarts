"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import {
  ArrowLeft,
  ListFilter,
  SlidersHorizontal,
  UserSearch,
} from "lucide-react";
import Choice from "@/components/shared/choice";
import FoldSection, { FoldAll } from "@/components/shared/fold";
import { foldName } from "@/components/shared/fold-cookie";
import { TopBarTools } from "@/components/shared/toolbar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/** More people than this fold away even when they are the only group. */
const MANY = 12;

type Member = {
  id: string;
  name: string;
  /** Everything a search can find this person by. */
  keywords: (string | null | undefined)[];
  /** Left out when `children` show the people. */
  card?: ReactNode;
  /** What the filters look at, by the key of the filter. */
  facets?: Record<string, string[]>;
};
/** One filter above the people. Its answers are what the people have. */
export type Facet = {
  /** Its word in the address. */
  key: string;
  label: string;
  /** The choice that shows everybody, such as "Any blood group". */
  all: string;
};
export type DirectoryGroup<M extends Member = Member> = {
  title: string;
  members: M[];
};

/**
 * A grid of people, grouped, that filters while you type. Each group folds into
 * its title, but never while somebody is looked for. The search and
 * filters sit in the top bar. Phones fold them into one button there. Give it
 * `children` to show the people it finds in another way than a grid. With
 * `facets` it has a row of filters above the people, and the groups are the
 * first of them.
 */
export default function Directory<M extends Member>({
  label,
  placeholder,
  orders = ["Default order", "Name, A to Z"],
  orderBy = "name",
  groups,
  missing = "Try a shorter search.",
  facets,
  children,
}: {
  label: string;
  placeholder: string;
  /** The order the members come in, and the one to offer beside it. */
  orders?: [string, string];
  orderBy?: "name" | "id";
  groups: DirectoryGroup<M>[];
  /** What to say after a search that finds nobody. */
  missing?: string;
  /** The filters. The first one is the group, without a key in the members. */
  facets?: [group: Facet, ...others: Facet[]];
  children?: (found: M[]) => ReactNode;
}) {
  const params = useSearchParams();
  const asked = params?.get("q") ?? "";
  const [query, setQuery] = useState(asked);
  const [sorted, setSorted] = useState(params?.get("sort") === orderBy);
  const [groupFacet, ...others] = facets ?? [];
  const [only, setOnly] = useState(
    (groupFacet && params?.get(groupFacet.key)) ?? "",
  );
  const [chosen, setChosen] = useState<Record<string, string>>(() =>
    Object.fromEntries(others.map(({ key }) => [key, params?.get(key) ?? ""])),
  );
  const [unfolded, setUnfolded] = useState(false);
  const [searching, setSearching] = useState(!!query || sorted);
  const [filtering, setFiltering] = useState(false);
  /** What the address asked for last, and what was written into it here. */
  const [seen, setSeen] = useState(asked);
  const [written, setWritten] = useState(asked);
  if (asked !== seen) {
    setSeen(asked);
    // "Go to" looks for somebody while this page is open.
    if (asked !== written) {
      setWritten(asked);
      setQuery(asked);
      setSearching(!!asked || sorted);
      setOnly("");
      setChosen({});
    }
  }
  const opener = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const id = useId();

  // An answer from an old address that nobody has any more counts for nothing.
  const choices = others
    .map((facet) => {
      const answers = new Set(
        groups.flatMap(({ members }) =>
          members.flatMap((member) => member.facets?.[facet.key] ?? []),
        ),
      );
      return {
        ...facet,
        answers: [...answers].sort((a, b) => a.localeCompare(b)),
        answer: answers.has(chosen[facet.key]) ? chosen[facet.key] : "",
      };
    })
    .filter(({ answers }) => answers.length);
  const group = groups.some(({ title }) => title === only) ? only : "";
  const filters = choices.filter(({ answer }) => answer);
  const inAddress = groupFacet
    ? JSON.stringify([
        [groupFacet.key, group],
        ...others.map(({ key }) => [
          key,
          filters.find((filter) => filter.key === key)?.answer ?? "",
        ]),
      ])
    : "[]";

  // Keeps the address shareable without asking the server again.
  useEffect(() => {
    const timer = setTimeout(() => {
      const next = new URLSearchParams(window.location.search);
      next.delete("q");
      next.delete("sort");
      if (query.trim()) next.set("q", query.trim());
      if (sorted) next.set("sort", orderBy);
      for (const [key, answer] of JSON.parse(inAddress) as [string, string][]) {
        // Taken out first, so the same filters always make the same address.
        next.delete(key);
        if (answer) next.set(key, answer);
      }
      const search = next.size ? "?" + next : "";
      if (search !== window.location.search) {
        setWritten(query.trim());
        window.history.replaceState(
          null,
          "",
          window.location.pathname + search,
        );
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [query, sorted, orderBy, inAddress]);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = groups
    .filter((group) => group.members.length)
    .map((group) => {
      const members = group.members.filter((member) => {
        const text = [member.name, ...member.keywords].join(" ").toLowerCase();
        return (
          words.every((word) => text.includes(word)) &&
          filters.every(({ key, answer }) =>
            member.facets?.[key]?.includes(answer),
          )
        );
      });
      if (sorted) members.sort((a, b) => a[orderBy].localeCompare(b[orderBy]));
      return { ...group, members };
    });
  const visible = shown.filter(({ title }) => !group || title === group);
  // Somebody can be in two groups.
  const people = (some: typeof shown) =>
    new Set(some.flatMap(({ members }) => members.map(({ id }) => id))).size;
  const count = people(visible);
  const total = people(shown);
  const narrowed = filters.length + (group ? 1 : 0);
  // The menu of the search has the groups when there is no row of filters.
  const counting = words.length > 0 || (!!facets && narrowed > 0);

  function clearSearch() {
    setQuery("");
    setSorted(false);
    if (!facets) setOnly("");
  }
  function clear() {
    clearSearch();
    setOnly("");
    setChosen({});
  }
  function closeSearch() {
    clearSearch();
    setSearching(false);
    opener.current?.focus();
  }
  const option = (value: string, text: string, matches?: number) => (
    <DropdownMenuRadioItem key={value} value={value} className="text-base">
      <span className="flex-1">{text}</span>
      {matches !== undefined && (
        <span className="text-muted-foreground text-sm tabular-nums">
          {matches}
        </span>
      )}
    </DropdownMenuRadioItem>
  );
  const grouped = shown.length > 1;
  const inMenu = grouped && !facets;
  const folds = (grouped || total > MANY) && !words.length && !narrowed;
  const nameOf = (title: string) => foldName(label, title);
  const grid = (members: M[]) => (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-4">
      {members.map((member) => (
        <li key={member.id} className="min-w-0">
          {member.card}
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <TopBarTools>
        <Button
          ref={opener}
          data-guide="search"
          variant="ghost"
          size="icon-lg"
          aria-label={"Search " + label}
          title="Search"
          className="text-muted-foreground lg:hidden"
          onClick={() => {
            flushSync(() => setSearching(true));
            input.current?.focus();
          }}
        >
          <UserSearch className="size-5" aria-hidden />
        </Button>
        <form
          role="search"
          data-guide="search"
          onSubmit={(event) => {
            event.preventDefault();
            input.current?.blur();
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape" && !filtering) closeSearch();
          }}
          className={cn(
            "bg-sheet flex items-center gap-2",
            searching
              ? "max-lg:absolute max-lg:inset-0 max-lg:z-10 max-lg:px-2 max-lg:pt-[env(safe-area-inset-top)]"
              : "max-lg:hidden",
          )}
        >
          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            aria-label="Close search"
            className="text-muted-foreground lg:hidden"
            onClick={closeSearch}
          >
            <ArrowLeft className="size-5" aria-hidden />
          </Button>
          <Input
            ref={input}
            name="q"
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
            aria-label={"Search " + label}
            className="min-w-0 flex-1 lg:w-56 xl:w-80"
          />
          <DropdownMenu open={filtering} onOpenChange={setFiltering}>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="outline"
                aria-label={
                  facets
                    ? "Sort " + label
                    : "Filter and sort, " + (group || "everyone")
                }
                className={cn(
                  "max-lg:size-11 max-lg:p-0",
                  ((inMenu && group) || sorted) &&
                    "border-action bg-selected text-action",
                )}
              >
                <ListFilter aria-hidden />
                <span className="max-lg:hidden">
                  {inMenu ? group || "Everyone" : "Sort"}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              {inMenu && (
                <>
                  <DropdownMenuLabel id={id + "show"}>Show</DropdownMenuLabel>
                  <DropdownMenuRadioGroup
                    aria-labelledby={id + "show"}
                    value={group}
                    onValueChange={setOnly}
                  >
                    {option("", "Everyone", total)}
                    {shown.map(({ title, members }) =>
                      option(title, title, members.length),
                    )}
                  </DropdownMenuRadioGroup>
                  <DropdownMenuSeparator />
                </>
              )}
              <DropdownMenuLabel id={id + "sort"}>Sort by</DropdownMenuLabel>
              <DropdownMenuRadioGroup
                aria-labelledby={id + "sort"}
                value={sorted ? orderBy : ""}
                onValueChange={(order) => setSorted(!!order)}
              >
                {option("", orders[0])}
                {option(orderBy, orders[1])}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </form>
      </TopBarTools>
      {groupFacet && (
        <div
          role="group"
          aria-label={"Filter " + label}
          data-guide="filters"
          className="flex flex-wrap gap-2"
        >
          <Choice
            label={groupFacet.label}
            value={group}
            onChange={setOnly}
            options={[
              ["", groupFacet.all],
              ...groups.map(({ title }) => [title, title] as const),
            ]}
            className={cn(
              "max-sm:flex-1",
              group && "border-action bg-selected text-action",
            )}
          />
          {choices.length > 0 && (
            <Button
              type="button"
              variant="outline"
              aria-expanded={unfolded}
              className="sm:hidden"
              onClick={() => setUnfolded(!unfolded)}
            >
              <SlidersHorizontal aria-hidden />
              Filters{filters.length ? ` (${filters.length})` : ""}
            </Button>
          )}
          {choices.map(({ key, label, all, answers, answer }) => (
            <div
              key={key}
              className={cn("max-sm:w-full", !unfolded && "max-sm:hidden")}
            >
              <Choice
                label={label}
                value={answer}
                onChange={(next) => setChosen({ ...chosen, [key]: next })}
                options={[
                  ["", all],
                  ...answers.map((one) => [one, one] as const),
                ]}
                className={cn(
                  "max-sm:w-full",
                  answer && "border-action bg-selected text-action",
                )}
              />
            </div>
          ))}
        </div>
      )}
      <div
        className={cn(
          "flex flex-wrap items-center gap-x-4",
          !words.length && !narrowed && "sr-only",
        )}
      >
        <p role="status" className="text-base wrap-anywhere">
          {!counting
            ? ""
            : count
              ? count + (count === 1 ? " match" : " matches")
              : narrowed && facets
                ? "Nobody matches these filters."
                : "No matches for “" + query.trim() + "”. " + missing}
        </p>
        {(!!words.length || narrowed > 0) && (
          <Button variant="ghost" onClick={clear}>
            Clear
          </Button>
        )}
      </div>
      {children?.(visible.flatMap(({ members }) => members))}
      {!children && folds && grouped && (
        <FoldAll
          names={visible.map(({ title }) => nameOf(title))}
          className="-my-4 self-end"
        />
      )}
      {(children ? [] : visible).map(({ title, members }) =>
        !members.length ? null : folds ? (
          <FoldSection
            key={title}
            name={nameOf(title)}
            title={title}
            note={String(members.length)}
          >
            {grid(members)}
          </FoldSection>
        ) : (
          <section key={title} aria-label={title}>
            {grouped && <h2 className="text-section mb-3">{title}</h2>}
            {grid(members)}
          </section>
        ),
      )}
    </>
  );
}
