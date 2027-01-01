"use client";

import SendChallenge from "@/components/challenges/send-challenge";
import EmptyNote from "@/components/shared/empty-note";
import LinkedText from "@/components/shared/linked-text";
import SignInAgain from "@/components/shared/sign-in-again";
import GroupMembers from "./group-members";
import NewGroup from "./new-group";
import SendIntro from "./send-intro";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ChevronDown,
  MessageSquareText,
  Search,
  Send,
  Users,
  X,
} from "lucide-react";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyMedia,
} from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldLabel } from "@/components/ui/field";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { Message, MessageContent } from "@/components/ui/message";
import {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
  useMessageScroller,
} from "@/components/ui/message-scroller";
import { Skeleton } from "@/components/ui/skeleton";
import { initials } from "@/lib/initials";
import { cn } from "@/lib/utils";
import { refreshChat, olderMessages, sendMessage } from "@/lib/chat/actions";
import {
  GROUP,
  isRoom,
  MESSAGE_LIMIT,
  mergeMessages,
  threadFor,
  type ChatMessage,
  type Person,
} from "@/lib/chat/model";
import { MOST_OTHERS } from "@/lib/challenges/rules";
import { introText, isSenior, type IntroDetails } from "@/lib/chat/intro";
import { loadRead, markRead, useChatRead } from "@/lib/chat/read";
import { addDays, todayInDhaka } from "@/lib/schedule/dates";
import { inUse } from "@/lib/use-beat";

type Snapshot = Awaited<ReturnType<typeof refreshChat>>;
type Page = Pick<Snapshot, "messages" | "more">;
/** A message on its way to the server. */
type Outgoing = { clientId: string; thread: string; body: string };

const CHAT = "/dashboard/chat";
// Matches the lg breakpoint, where the list and conversation sit side by side.
const sideBySide = () =>
  window.matchMedia?.("(min-width: 64rem)").matches ?? true;
const day = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Dhaka",
  day: "numeric",
  month: "short",
  year: "numeric",
});
const time = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Dhaka",
  hour: "numeric",
  minute: "2-digit",
});
function dayLabel(date: Date) {
  const today = todayInDhaka();
  const sent = todayInDhaka(date);
  if (sent === today) return "Today";
  return sent === addDays(today, -1) ? "Yesterday" : day.format(date);
}
function previewTime(date: Date) {
  const label = dayLabel(date);
  if (label === "Today") return time.format(date);
  return label.replace(" " + todayInDhaka().slice(0, 4), "");
}
// The dot is decorative: every place that shows it also says "Online".
function Face({ person, online }: { person: Person; online?: boolean }) {
  if (isRoom(person.roll))
    return (
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-lg border",
          person.roll === GROUP
            ? "bg-action text-on-action border-transparent"
            : "border-line bg-sheet text-ink",
        )}
      >
        <Users aria-hidden className="size-5" />
      </span>
    );
  return (
    <Avatar size="lg">
      {person.image && <AvatarImage src={person.image} alt="" />}
      <AvatarFallback>
        {initials(person.name) || person.roll.slice(-3)}
      </AvatarFallback>
      {online && <AvatarBadge aria-hidden className="bg-online ring-paper" />}
    </Avatar>
  );
}

function previewMap(previews: ChatMessage[], me: string) {
  return new Map(previews.map((m) => [threadFor(m, me), m]));
}
export default function Chat({
  people,
  contacts: listed,
  initial,
  incomplete,
  initialThread,
  rivals = [],
  intro,
}: {
  /** Everyone, for the names in groups and older conversations. */
  people: Person[];
  /** The rolls to list: their own series, and friends. */
  contacts: string[];
  initial: Snapshot;
  incomplete: boolean;
  /** The conversation in the address. Without one a phone shows the list. */
  initialThread?: string;
  /** The classmates this student can challenge. */
  rivals?: string[];
  /** What a junior says about themselves, and how to call each senior. */
  intro?: { details: IntroDetails; calls: Record<string, string> };
}) {
  const { me } = initial;
  const [thread, setThread] = useState(initialThread ?? GROUP);
  const [mobileOpen, setMobileOpen] = useState(!!initialThread);
  const [search, setSearch] = useState("");
  const [previews, setPreviews] = useState(() =>
    previewMap(initial.previews, me),
  );
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<ChatMessage[]>([]);
  const [outgoing, setOutgoing] = useState<Outgoing[]>([]);
  const [failed, setFailed] = useState<Record<string, string>>({});
  // Resending the same text keeps its id, so it can never arrive twice.
  const retries = useRef(new Map<string, Outgoing>());
  const [pages, setPages] = useState<Record<string, Page>>({
    [thread]: initial,
  });
  const read = useChatRead((state) => state.read);
  useEffect(() => loadRead(me, initial.previews), [me, initial.previews]);

  // A link such as Reply can open the same conversation a second time, so this
  // follows every visit and not only a new address.
  const [visit, setVisit] = useState(initial);
  if (initial !== visit) {
    setVisit(initial);
    setThread(initialThread ?? GROUP);
    setMobileOpen(!!initialThread);
  }
  // On a phone an open conversation is its own step, so Back returns to the list.
  useEffect(() => {
    function back() {
      if (window.location.pathname !== CHAT) return;
      const target = new URLSearchParams(window.location.search).get("thread");
      setMobileOpen(!!target);
      if (target) setThread(target);
    }
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);
  const series = me.slice(0, 2);
  const [groups, setGroups] = useState(initial.groups);
  const [online, setOnline] = useState(() => new Set(initial.online));
  const room: Person = { roll: GROUP, name: series + " Series", image: null };
  const directory = new Map(people.map((p) => [p.roll, p]));
  for (const roll of previews.keys())
    if (!isRoom(roll) && !directory.has(roll))
      directory.set(roll, { roll, name: roll, image: null });
  const latest = (roll: string) => previews.get(roll)?.id ?? 0;
  const rooms = groups
    .map((g) => ({ ...g, image: null }))
    .sort((a, b) => latest(b.roll) - latest(a.roll));
  const group = groups.find((g) => g.roll === thread);
  const active: Person =
    thread === GROUP
      ? room
      : group
        ? { ...group, image: null }
        : (directory.get(thread) ?? {
            roll: thread,
            name: thread,
            image: null,
          });
  // An address someone sent, of a chat that isn't open to this student.
  const closed = isRoom(thread)
    ? thread !== GROUP && !group
    : !directory.has(thread) && !incomplete;
  /** Whom a challenge from this conversation goes to. */
  const against = (group?.members ?? [thread]).filter((roll) =>
    rivals.includes(roll),
  );
  const canPlay = thread === GROUP ? rivals.length > 0 : against.length > 0;
  const query = search.trim().toLowerCase();
  const mayPick = people.filter((p) => listed.includes(p.roll));
  const contacts = [...directory.values()]
    .filter(
      (p) =>
        p.roll !== me &&
        // A conversation that has begun stays, or its messages would be lost.
        (listed.includes(p.roll) || previews.has(p.roll)) &&
        (p.name.toLowerCase().includes(query) || p.roll.includes(query)),
    )
    .sort((a, b) => latest(b.roll) - latest(a.roll));
  const isUnread = ({ roll }: Person) => {
    const preview = previews.get(roll);
    return (
      !!read &&
      !!preview &&
      preview.sender !== me &&
      preview.id > (read[roll] ?? 0)
    );
  };
  const chats = [
    ...[room, ...rooms].filter((g) => g.name.toLowerCase().includes(query)),
    ...contacts.filter((p) => previews.has(p.roll)),
  ];
  const unread = chats
    .filter(isUnread)
    .sort((a, b) => latest(b.roll) - latest(a.roll));
  const seen = chats.filter((p) => !isUnread(p));
  const others = contacts.filter((p) => !previews.has(p.roll));
  // Somebody who searches looks for one person, and not for who is there.
  const here = query ? [] : others.filter((p) => online.has(p.roll));
  const rest = query ? others : others.filter((p) => !online.has(p.roll));
  const inSeries = (roll: string) => roll !== me && roll.startsWith(series);
  const classmates = people.filter(({ roll }) => inSeries(roll)).length;
  const classmatesOnline = [...online].filter(inSeries).length;
  function open(roll: string) {
    const url = CHAT + "?thread=" + roll;
    if (sideBySide() || mobileOpen)
      window.history.replaceState(
        { fromList: window.history.state?.fromList },
        "",
        url,
      );
    else window.history.pushState({ fromList: true }, "", url);
    setThread(roll);
    setMobileOpen(true);
  }
  function close() {
    if (window.history.state?.fromList) return window.history.back();
    window.history.replaceState(null, "", CHAT);
    setMobileOpen(false);
  }
  /** Out of a conversation that is not open to this student any more. */
  function leave() {
    close();
    setThread(GROUP);
  }
  function row(person: Person) {
    const preview = previews.get(person.roll);
    const group = isRoom(person.roll);
    const unread = isUnread(person);
    const prefix =
      preview?.sender === me
        ? "You: "
        : group && preview
          ? (directory.get(preview.sender)?.name ?? preview.sender) + ": "
          : "";
    return (
      <button
        key={person.roll}
        type="button"
        onClick={() => open(person.roll)}
        aria-current={thread === person.roll ? "true" : undefined}
        className={cn(
          "hover:bg-steel/60 focus-visible:ring-ring flex w-full min-w-0 items-center gap-3 rounded-lg p-2.5 text-left focus-visible:ring-2 focus-visible:ring-inset",
          // A phone shows this list only while nothing is open.
          thread === person.roll && "lg:bg-selected",
        )}
      >
        <Face person={person} online={online.has(person.roll)} />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="flex items-baseline gap-2">
            <span className="text-ink min-w-0 flex-1 truncate text-base font-semibold">
              {person.name}
            </span>
            {preview && (
              <time
                dateTime={preview.createdAt}
                title={day.format(new Date(preview.createdAt))}
                className={cn(
                  "text-sm tabular-nums",
                  unread ? "text-action" : "text-muted-foreground",
                )}
              >
                {previewTime(new Date(preview.createdAt))}
              </time>
            )}
          </span>
          <span className="text-muted-foreground flex items-center gap-2 text-sm">
            <span
              className={cn(
                "min-w-0 flex-1 truncate",
                unread && "text-ink font-semibold",
              )}
            >
              {preview
                ? prefix + preview.body
                : group
                  ? person.roll === GROUP
                    ? "Class group"
                    : "Private group"
                  : person.roll}
            </span>
            {online.has(person.roll) && <span className="text-sm">Online</span>}
            {unread && (
              <span className="bg-action size-2.5 shrink-0 rounded-full">
                <span className="sr-only">Unread</span>
              </span>
            )}
          </span>
        </span>
      </button>
    );
  }
  const draft = drafts[thread] ?? "";
  /** Sends the draft, or another text that leaves the draft as it is. */
  async function send(ready?: string) {
    const body = (ready ?? draft).trim();
    if (!body) return;
    const retry = retries.current.get(thread);
    const request =
      retry?.body === body
        ? retry
        : { clientId: crypto.randomUUID(), thread, body };
    retries.current.delete(thread);
    setOutgoing((current) => [...current, request]);
    if (!ready) setDrafts((current) => ({ ...current, [thread]: "" }));
    setFailed((current) => ({ ...current, [thread]: "" }));
    let error = "Message not sent. Check your connection and try again.";
    let message: ChatMessage | undefined;
    try {
      const result = await sendMessage({ ...request, expectedRoll: me });
      if (result.message) message = result.message;
      else error = result.error;
    } catch {}
    setOutgoing((current) =>
      current.filter((m) => m.clientId !== request.clientId),
    );
    if (message) {
      const saved = message;
      setSent((current) => [...current, saved]);
      setPreviews((prev) => new Map(prev).set(thread, saved));
      return;
    }
    retries.current.set(thread, request);
    setFailed((current) => ({ ...current, [thread]: error }));
    // The intro still has its button.
    if (ready) return;
    // Put the text back, after anything typed since.
    setDrafts((current) => ({
      ...current,
      [thread]: [current[thread], body].filter(Boolean).join("\n"),
    }));
  }
  const hello =
    intro && !closed && isSenior(thread, me)
      ? introText(intro.details, intro.calls[thread])
      : "";
  return (
    <div className="flex h-full min-h-0">
      <aside
        aria-label="Conversations"
        className={cn(
          "border-line min-h-0 w-full shrink-0 flex-col border-r lg:flex lg:w-72 xl:w-80",
          mobileOpen ? "max-lg:hidden" : "max-lg:flex",
        )}
      >
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 pt-5 pb-3">
          {/* The bar of a phone says it already. */}
          <h1 className="text-title text-ink max-lg:sr-only">Chat</h1>
          <NewGroup
            people={mayPick}
            me={me}
            created={(g) => {
              setGroups((prev) => [
                g,
                ...prev.filter((p) => p.roll !== g.roll),
              ]);
              setSearch("");
              open(g.roll);
            }}
          />
          <div className="relative max-lg:-order-1 lg:col-span-2">
            <label className="sr-only" htmlFor="chat-search">
              Search by name or roll
            </label>
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <Input
              id="chat-search"
              type="search"
              className="bg-sheet rounded-lg pr-9 pl-9 [&::-webkit-search-cancel-button]:hidden"
              placeholder="Name or roll"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            {search && (
              <Button
                variant="ghost"
                size="icon-sm"
                className="absolute top-1/2 right-1 -translate-y-1/2"
                aria-label="Clear search"
                onClick={() => setSearch("")}
              >
                <X />
              </Button>
            )}
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-1.5 pb-4">
          <Rows title="Unread">{unread.map(row)}</Rows>
          <Rows title="Groups">
            {seen.filter((p) => isRoom(p.roll)).map(row)}
          </Rows>
          <Rows title="Messages">
            {seen.filter((p) => !isRoom(p.roll)).map(row)}
          </Rows>
          {incomplete && (
            <p
              role="status"
              className="text-muted-foreground px-2.5 py-2 text-sm"
            >
              Some students could not be loaded. Refresh to try again.
            </p>
          )}
          {here.length > 0 && (
            <div role="group" aria-labelledby="online-now">
              <h2 id="online-now" className={rowsTitle}>
                Online now
              </h2>
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(4rem,1fr))] gap-y-2 pt-1">
                {here.map((person) => (
                  <li key={person.roll} className="min-w-0">
                    <button
                      type="button"
                      title={person.name}
                      aria-current={thread === person.roll ? "true" : undefined}
                      onClick={() => open(person.roll)}
                      className={cn(
                        "hover:bg-steel/60 focus-visible:ring-ring flex w-full flex-col items-center gap-1 rounded-lg px-1 py-2 focus-visible:ring-2 focus-visible:ring-inset",
                        thread === person.roll && "lg:bg-selected",
                      )}
                    >
                      <Face person={person} online />
                      <span className="text-ink w-full truncate text-center text-sm">
                        {person.name}
                      </span>
                      <span className="sr-only">Online</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {query ? (
            <Rows title="Students">{rest.map(row)}</Rows>
          ) : (
            rest.length > 0 && (
              <details className="group">
                <summary className="text-action focus-visible:ring-ring mt-3 flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-lg px-2.5 text-base focus-visible:ring-2 focus-visible:ring-inset [&::-webkit-details-marker]:hidden">
                  {rest.length === 1
                    ? "1 more student"
                    : rest.length + " more students"}
                  <ChevronDown
                    aria-hidden
                    className="size-5 shrink-0 transition-transform group-open:rotate-180"
                  />
                </summary>
                {rest.map(row)}
              </details>
            )
          )}
          {!contacts.length && (
            <p className="text-muted-foreground px-2.5 py-6 text-sm">
              {query
                ? "Nobody in your series or among your friends matches."
                : "Your series and your friends will appear here."}
            </p>
          )}
        </div>
      </aside>
      <section
        aria-label={active.name}
        className={cn(
          "min-h-0 min-w-0 flex-1 flex-col lg:flex",
          mobileOpen ? "max-lg:flex" : "max-lg:hidden",
        )}
      >
        <div className="border-line mx-4 flex min-h-18 shrink-0 items-center gap-3 border-b py-3 lg:mx-6">
          <Button
            className="lg:hidden"
            variant="ghost"
            size="icon-sm"
            aria-label="Back to conversations"
            onClick={close}
          >
            <ArrowLeft />
          </Button>
          {closed ? (
            <h2 className="font-semibold">Chat</h2>
          ) : (
            <>
              {!isRoom(thread) && (
                <Face person={active} online={online.has(active.roll)} />
              )}
              <div className="min-w-0 flex-1">
                <h2 className="text-section text-ink truncate">
                  {active.name}
                </h2>
                <p className="text-muted-foreground text-sm">
                  {thread === GROUP ? (
                    classmates ? (
                      `${classmates} ${classmates === 1 ? "classmate" : "classmates"}, ${classmatesOnline || "nobody"} online`
                    ) : (
                      "Class group"
                    )
                  ) : group ? (
                    <GroupMembers
                      key={group.roll}
                      me={me}
                      room={group}
                      people={directory}
                      choices={mayPick}
                      added={(rolls) =>
                        setGroups((current) =>
                          current.map((g) =>
                            g.roll === group.roll
                              ? {
                                  ...g,
                                  members: [
                                    ...new Set([...g.members, ...rolls]),
                                  ].sort(),
                                }
                              : g,
                          ),
                        )
                      }
                      left={() => {
                        setGroups((current) =>
                          current.filter((g) => g.roll !== group.roll),
                        );
                        leave();
                      }}
                    />
                  ) : (
                    active.roll +
                    (online.has(active.roll) ? ", online" : ", offline")
                  )}
                </p>
              </div>
              {canPlay && (
                <SendChallenge
                  small
                  className="shrink-0"
                  name={group || thread === GROUP ? undefined : active.name}
                  // In a larger group the student chooses who plays.
                  rolls={against.length > MOST_OTHERS ? [] : against}
                />
              )}
            </>
          )}
        </div>
        {closed ? (
          <div className="px-4.5 py-5 lg:px-6">
            <EmptyNote
              title={
                isRoom(thread)
                  ? "You are not in this group"
                  : "This student is not here"
              }
              action={<Button onClick={leave}>Go to my chats</Button>}
            >
              {isRoom(thread)
                ? "Only its members can read it. Someone in the group can add you."
                : "Nobody with roll " + thread + " has an account now."}
            </EmptyNote>
          </div>
        ) : (
          <>
            <Transcript
              key={thread}
              thread={thread}
              me={me}
              visible={mobileOpen}
              page={pages[thread] ?? null}
              setPages={setPages}
              directory={directory}
              sent={sent}
              outgoing={outgoing}
              setGroups={setGroups}
              setOnline={setOnline}
              setPreviews={setPreviews}
              open={open}
              suggestion={
                intro &&
                hello && (
                  <SendIntro
                    text={hello}
                    details={intro.details}
                    onSend={() => void send(hello)}
                    onEdit={() => {
                      setDrafts({
                        ...drafts,
                        [thread]: [draft, hello].filter(Boolean).join("\n"),
                      });
                      document.getElementById("chat-message")?.focus();
                    }}
                  />
                )
              }
            />
            <form
              data-bottom-bar
              className="flex flex-col gap-2 px-4 pt-1 pb-4 lg:px-6"
              onSubmit={(event) => {
                event.preventDefault();
                void send();
              }}
            >
              {failed[thread] && (
                <Alert variant="destructive">
                  <AlertDescription>{failed[thread]}</AlertDescription>
                  <SignInAgain message={failed[thread]} />
                </Alert>
              )}
              <div className="relative">
                <Field>
                  <FieldLabel htmlFor="chat-message" className="sr-only">
                    Message {active.name}
                  </FieldLabel>
                  <Textarea
                    id="chat-message"
                    className="bg-sheet max-h-36 min-h-13 rounded-lg py-3.5 pr-14"
                    rows={1}
                    placeholder={"Write to " + active.name}
                    maxLength={MESSAGE_LIMIT}
                    value={draft}
                    enterKeyHint="send"
                    onChange={(e) => {
                      setDrafts({ ...drafts, [thread]: e.target.value });
                      if (failed[thread])
                        setFailed({ ...failed, [thread]: "" });
                    }}
                    onKeyDown={(event) => {
                      if (
                        event.key === "Enter" &&
                        !event.shiftKey &&
                        !event.nativeEvent.isComposing
                      ) {
                        event.preventDefault();
                        event.currentTarget.form?.requestSubmit();
                      }
                    }}
                  />
                </Field>
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-action absolute right-1 bottom-1 size-11 rounded-lg"
                  type="submit"
                  aria-label="Send message"
                  disabled={!draft.trim()}
                  // Keeps the phone keyboard open between messages.
                  onMouseDown={(event) => event.preventDefault()}
                >
                  <Send />
                </Button>
              </div>
              {draft.length > MESSAGE_LIMIT - 300 && (
                <span className="text-muted-foreground text-right text-sm">
                  {draft.length} / {MESSAGE_LIMIT}
                </span>
              )}
            </form>
          </>
        )}
      </section>
    </div>
  );
}
/** Follows your own message, even after reading further up. */
function ScrollToSent({ sending }: { sending: string | undefined }) {
  const { scrollToEnd } = useMessageScroller();
  useEffect(() => {
    if (sending) scrollToEnd();
  }, [sending, scrollToEnd]);
  return null;
}
const rowsTitle =
  "text-muted-foreground px-2.5 pt-4 pb-1 text-sm font-semibold";
/** One part of the list, which is left out when nothing is in it. */
function Rows({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode[];
}) {
  if (!children.length) return null;
  return (
    <div role="group" aria-label={title}>
      <h2 className={rowsTitle}>{title}</h2>
      {children}
    </div>
  );
}
function TextBubble({ mine, body }: { mine: boolean; body: string }) {
  return (
    <Bubble
      align={mine ? "end" : "start"}
      variant={mine ? "default" : "outline"}
      className="max-w-[min(85%,38rem)]"
    >
      <BubbleContent
        className={cn(
          "rounded-xl px-3.5 py-2.5 text-base wrap-anywhere whitespace-pre-wrap",
          mine ? "rounded-tr-sm" : "rounded-tl-sm",
        )}
      >
        <LinkedText>{body}</LinkedText>
      </BubbleContent>
    </Bubble>
  );
}
function Transcript({
  thread,
  me,
  visible,
  page,
  setPages,
  directory,
  sent,
  outgoing,
  setGroups,
  setOnline,
  setPreviews,
  open,
  suggestion,
}: {
  thread: string;
  me: string;
  /** Whether a phone is showing this conversation instead of the list. */
  visible: boolean;
  page: Page | null;
  setPages: React.Dispatch<React.SetStateAction<Record<string, Page>>>;
  directory: Map<string, Person>;
  sent: ChatMessage[];
  outgoing: Outgoing[];
  setGroups: React.Dispatch<React.SetStateAction<Snapshot["groups"]>>;
  setOnline: React.Dispatch<React.SetStateAction<Set<string>>>;
  setPreviews: React.Dispatch<React.SetStateAction<Map<string, ChatMessage>>>;
  open: (roll: string) => void;
  /** What to send first, while nobody has written anything. */
  suggestion?: React.ReactNode;
}) {
  const setPage = useCallback(
    (update: (current: Page | null) => Page | null) =>
      setPages((current) => {
        const next = update(current[thread] ?? null);
        return next ? { ...current, [thread]: next } : current;
      }),
    [setPages, thread],
  );
  const [offline, setOffline] = useState(false);
  const [loading, setLoading] = useState(false);
  const [olderError, setOlderError] = useState(false);
  useEffect(() => {
    let stopped = false,
      busy = false;
    // The first time it asks for everything, and then for what is new.
    let upTo: number | undefined;
    let rooms: Set<string> | undefined;
    async function refresh() {
      if (busy || document.hidden) return;
      busy = true;
      try {
        const result = await refreshChat(thread, upTo);
        if (stopped) return;
        if (result.me !== me) {
          window.location.reload();
          return;
        }
        // A group they were just added to has older messages.
        const joined =
          rooms && result.groups.some(({ roll }) => !rooms?.has(roll));
        rooms = new Set(result.groups.map(({ roll }) => roll));
        upTo = joined ? undefined : result.upTo;
        setOffline(false);
        setOnline(new Set(result.online));
        setPage((current) => {
          if (
            !current?.messages.length ||
            (result.more &&
              result.messages[0].id >
                current.messages[current.messages.length - 1].id)
          )
            return result;
          return {
            messages: mergeMessages(current.messages, result.messages),
            more: current.more,
          };
        });
        setGroups(result.groups);
        setPreviews((current) => {
          const next = new Map(current);
          for (const m of result.previews) {
            const key = threadFor(m, me);
            if ((next.get(key)?.id ?? 0) < m.id) next.set(key, m);
          }
          return next;
        });
      } catch {
        if (stopped) return;
        setOffline(true);
        // Without a refresh these statuses would only go stale.
        setOnline(new Set());
      } finally {
        busy = false;
      }
    }
    void refresh();
    // Once a minute is enough for a conversation nobody has touched for a while.
    let rounds = 0;
    const timer = window.setInterval(() => {
      if (inUse() || ++rounds % 9 === 0) void refresh();
    }, 7000);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      stopped = true;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, [me, thread, setPage, setPreviews, setGroups, setOnline]);
  async function earlier() {
    if (!page?.messages.length || loading) return;
    setLoading(true);
    setOlderError(false);
    try {
      const result = await olderMessages(thread, page.messages[0].id);
      if (result.me !== me) {
        window.location.reload();
        return;
      }
      setPage((current) =>
        current && current.messages[0]?.id === page.messages[0].id
          ? {
              messages: mergeMessages(current.messages, result.messages),
              more: result.more,
            }
          : current,
      );
    } catch {
      setOlderError(true);
    } finally {
      setLoading(false);
    }
  }
  const messages = mergeMessages(
    page?.messages ?? [],
    sent.filter(
      (m) =>
        threadFor(m, me) === thread && m.id > (page?.messages.at(-1)?.id ?? 0),
    ),
  );
  const waiting = outgoing.filter((m) => m.thread === thread);
  const newest = messages.at(-1)?.id ?? 0;
  const readable = useChatRead((state) => !!state.read);
  useEffect(() => {
    if (!newest || !readable) return;
    const mark = () => {
      if (!document.hidden && (visible || sideBySide()))
        markRead(me, thread, newest);
    };
    mark();
    document.addEventListener("visibilitychange", mark);
    return () => document.removeEventListener("visibilitychange", mark);
  }, [me, thread, newest, visible, readable]);
  return (
    <>
      {offline && (
        <Alert className="mx-4 mt-3 w-auto lg:mx-6">
          <AlertDescription>
            Couldn’t refresh messages. Retrying automatically.
          </AlertDescription>
        </Alert>
      )}
      {!messages.length && !waiting.length ? (
        !page ? (
          <div
            className="flex-1 space-y-4 overflow-hidden p-5"
            role="status"
            aria-label="Loading messages"
          >
            <Skeleton className="h-12 w-2/5" />
            <Skeleton className="ml-auto h-12 w-1/3" />
          </div>
        ) : (
          <Empty className="min-h-0 flex-1 justify-center-safe overflow-auto max-sm:p-4">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <MessageSquareText />
              </EmptyMedia>
              <EmptyTitle>Start the conversation</EmptyTitle>
              <EmptyDescription>
                {thread === GROUP
                  ? "Everyone in your series can read messages here."
                  : isRoom(thread)
                    ? "Only group members can read messages here."
                    : "Only you and this student can read this conversation."}
              </EmptyDescription>
            </EmptyHeader>
            {suggestion}
          </Empty>
        )
      ) : (
        <MessageScrollerProvider autoScroll defaultScrollPosition="end">
          <ScrollToSent sending={waiting.at(-1)?.clientId} />
          <MessageScroller className="flex-1">
            <MessageScrollerViewport
              preserveScrollOnPrepend
              aria-label="Messages"
            >
              <MessageScrollerContent className="gap-1.5 px-4 py-5 lg:px-6">
                {page?.more && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="self-center"
                    disabled={loading}
                    onClick={earlier}
                  >
                    {loading
                      ? "Loading…"
                      : olderError
                        ? "Retry loading earlier messages"
                        : "Load earlier messages"}
                  </Button>
                )}
                {messages.map((message, i) => {
                  const mine = message.sender === me;
                  const person = directory.get(message.sender);
                  const date = new Date(message.createdAt);
                  const newDay =
                    !i ||
                    day.format(date) !==
                      day.format(new Date(messages[i - 1].createdAt));
                  const last = messages[i - 1];
                  const room = isRoom(thread);
                  const starts = newDay || last.sender !== message.sender;
                  const showSender = room && !mine && starts;
                  // Messages of the same minute share one time.
                  const showTime =
                    starts ||
                    time.format(date) !== time.format(new Date(last.createdAt));
                  return (
                    <MessageScrollerItem
                      messageId={String(message.id)}
                      key={message.id}
                    >
                      {newDay && (
                        <Marker variant="separator" className="my-2">
                          <MarkerContent>{dayLabel(date)}</MarkerContent>
                        </Marker>
                      )}
                      <Message
                        align={mine ? "end" : "start"}
                        className={cn("gap-3", starts && !newDay && "mt-3")}
                      >
                        {room && !mine && (
                          <span aria-hidden className="w-10 shrink-0">
                            {showSender && (
                              <Face
                                person={
                                  person ?? {
                                    roll: message.sender,
                                    name: "",
                                    image: null,
                                  }
                                }
                              />
                            )}
                          </span>
                        )}
                        <MessageContent className="gap-1">
                          {(showSender || showTime) && (
                            <p className="text-muted-foreground flex flex-wrap items-baseline gap-x-2 text-sm">
                              {showSender &&
                                (person ? (
                                  <button
                                    type="button"
                                    className="text-ink hover:text-action relative text-base font-semibold after:absolute after:-inset-x-1 after:-inset-y-2.5"
                                    onClick={() => open(person.roll)}
                                  >
                                    {person.name}
                                  </button>
                                ) : (
                                  <span className="text-ink text-base font-semibold">
                                    {message.sender}
                                  </span>
                                ))}
                              <time
                                dateTime={message.createdAt}
                                className={cn(
                                  "tabular-nums",
                                  mine && "ml-auto",
                                )}
                              >
                                {time.format(date)}
                              </time>
                            </p>
                          )}
                          <TextBubble mine={mine} body={message.body} />
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  );
                })}
                {waiting.map((message) => (
                  <MessageScrollerItem
                    messageId={message.clientId}
                    key={message.clientId}
                  >
                    <Message align="end">
                      <MessageContent className="gap-1">
                        <p className="text-muted-foreground text-right text-sm">
                          Sending…
                        </p>
                        <TextBubble mine body={message.body} />
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      )}
    </>
  );
}
