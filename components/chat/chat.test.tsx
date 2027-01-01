// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import Chat from "./chat";
import {
  addMembers,
  leaveGroup,
  olderMessages,
  refreshChat,
  sendMessage,
} from "@/lib/chat/actions";

vi.mock("@/lib/chat/actions", () => ({
  refreshChat: vi.fn(),
  sendMessage: vi.fn(),
  olderMessages: vi.fn(),
  addMembers: vi.fn(async () => ({ ok: true })),
  leaveGroup: vi.fn(async () => ({ ok: true })),
}));
// Its panel has tests of its own. Here it only says whom it is for.
vi.mock("@/components/challenges/send-challenge", () => ({
  default: ({ rolls = [] }: { rolls?: string[] }) => (
    <button>{["Challenge", ...rolls].join(" ")}</button>
  ),
}));
/** Most tests are not about who is listed. */
const everyone = [
  "2308001",
  "2308002",
  "2308003",
  "2408001",
  "2408002",
  "2408003",
  "2408004",
  "2408005",
  "2408006",
  "2408007",
];
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
      unobserve() {}
    },
  );
});
it("shows who is online and drops the status when refreshing fails", async () => {
  const initial = {
    groups: [],
    me: "2408001",
    messages: [],
    previews: [],
    more: false,
    upTo: 0,
    online: ["2408001", "2408002", "2308003"],
  };
  vi.mocked(refreshChat).mockResolvedValue(initial);
  render(
    <Chat
      people={[
        { roll: "2408002", name: "Anika", image: null },
        { roll: "2408004", name: "Rafi", image: null },
      ]}
      initial={initial}
      incomplete={false}
      contacts={everyone}
    />,
  );
  expect(screen.getByText("2 classmates, 1 online")).toBeTruthy();
  expect(screen.getByRole("button", { name: /Rafi/ }).textContent).not.toMatch(
    /Online/,
  );
  fireEvent.click(screen.getByRole("button", { name: /Anika.*Online/ }));
  expect(screen.getByText("2408002, online")).toBeTruthy();

  vi.mocked(refreshChat).mockRejectedValue(new Error("offline"));
  // Refreshes are skipped while one is running, so keep asking.
  await waitFor(() => {
    fireEvent.focus(window);
    expect(screen.getByText("2408002, offline")).toBeTruthy();
  });
});
it("searches by roll, keeps drafts separate and retries a DM without duplicating it", async () => {
  const me = "2308001",
    roll = "2408002";
  const initial = {
    groups: [],
    me,
    messages: [],
    previews: [],
    more: false,
    upTo: 0,
    online: [],
  };
  const message = {
    id: 3,
    sender: me,
    recipient: roll,
    createdAt: new Date().toISOString(),
    body: "Lab notes",
  };
  vi.mocked(refreshChat).mockImplementation(async (thread) =>
    thread === roll
      ? {
          ...initial,
          messages: [{ ...message, id: 2, body: "Previous" }],
          more: true,
        }
      : initial,
  );
  vi.mocked(olderMessages).mockResolvedValue({
    me,
    more: false,
    messages: [{ ...message, id: 1, body: "First message" }],
  });
  vi.mocked(sendMessage)
    .mockRejectedValueOnce(Error())
    .mockResolvedValue({ message });
  render(
    <Chat
      people={[{ roll, name: "Anika", image: null }]}
      initial={initial}
      incomplete={false}
      contacts={everyone}
    />,
  );
  const field = () => screen.getByRole("textbox", { name: /Message / });
  const send = () => screen.getByRole("button", { name: "Send message" });
  expect(send().hasAttribute("disabled")).toBe(true);
  fireEvent.change(field(), { target: { value: "Group draft" } });
  fireEvent.change(screen.getByLabelText("Search by name or roll"), {
    target: { value: "2408" },
  });
  fireEvent.click(screen.getByRole("button", { name: /Anika/ }));
  await screen.findByText("Previous");
  fireEvent.click(screen.getByText("Load earlier messages"));
  await screen.findByText("First message");
  expect(olderMessages).toHaveBeenCalledWith(roll, 2);
  expect((field() as HTMLTextAreaElement).value).toBe("");
  fireEvent.change(field(), { target: { value: message.body } });
  fireEvent.click(send());
  await screen.findByText(/Message not sent/);
  fireEvent.click(send());
  await waitFor(() => expect((field() as HTMLTextAreaElement).value).toBe(""));
  const calls = vi.mocked(sendMessage).mock.calls;
  expect(calls[0][0]).toMatchObject({
    thread: roll,
    body: message.body,
    expectedRoll: me,
  });
  expect(calls[1]).toEqual(calls[0]);
  fireEvent.click(screen.getByLabelText("Clear search"));
  fireEvent.click(screen.getByRole("button", { name: /23 Series/ }));
  expect((field() as HTMLTextAreaElement).value).toBe("Group draft");
});

it("shows a message at once and marks other conversations as unread", async () => {
  localStorage.clear();
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
      unobserve() {}
    },
  );
  const me = "2408001",
    roll = "2408002";
  const createdAt = new Date().toISOString();
  const dm = { id: 5, sender: roll, recipient: me, createdAt, body: "Hello" };
  const initial = {
    groups: [],
    me,
    messages: [],
    previews: [dm],
    more: false,
    upTo: 0,
    online: [],
  };
  vi.mocked(refreshChat).mockResolvedValue({
    ...initial,
    previews: [{ ...dm, id: 6, body: "Are you there?" }],
  });
  let deliver: (sent: Awaited<ReturnType<typeof sendMessage>>) => void;
  vi.mocked(sendMessage).mockReset();
  vi.mocked(sendMessage).mockReturnValue(
    new Promise((resolve) => (deliver = resolve)),
  );
  render(
    <Chat
      people={[{ roll, name: "Anika", image: null }]}
      initial={initial}
      incomplete={false}
      contacts={everyone}
    />,
  );
  await screen.findByText("Are you there?");
  expect(screen.getByRole("button", { name: /Anika.*Unread/ })).toBeTruthy();

  const field = screen.getByRole("textbox", {
    name: /Message /,
  }) as HTMLTextAreaElement;
  fireEvent.change(field, { target: { value: "See https://ruet.ac.bd." } });
  fireEvent.click(screen.getByRole("button", { name: "Send message" }));
  expect(field.value).toBe("");
  expect(screen.getByText("Sending…")).toBeTruthy();
  expect(screen.getByRole("link", { name: "https://ruet.ac.bd" })).toBeTruthy();
  deliver!({
    message: {
      id: 7,
      sender: me,
      recipient: null,
      createdAt,
      body: "See https://ruet.ac.bd.",
    },
  });
  await waitFor(() => expect(screen.queryByText("Sending…")).toBeNull());
  expect(screen.getAllByText(/^See/).length).toBeGreaterThan(0);
});

const nothing = {
  groups: [],
  me: "2408001",
  messages: [],
  previews: [],
  more: false,
  upTo: 0,
  online: [],
};
const people = [
  { roll: "2408002", name: "Nafis 😛 Iqbal", image: null },
  { roll: "2408004", name: "Rafi", image: null },
];
const conversation = () => screen.getByRole("region").className;

it("opens the series chat from a link, and the list without one", () => {
  vi.mocked(refreshChat).mockResolvedValue(nothing);
  const chat = (initialThread?: string) => (
    <Chat
      people={people}
      initial={{ ...nothing }}
      incomplete={false}
      contacts={everyone}
      initialThread={initialThread}
    />
  );
  const { rerender } = render(chat("series"));
  expect(conversation()).toContain("max-lg:flex");
  fireEvent.click(screen.getByLabelText("Back to conversations"));
  expect(conversation()).toContain("max-lg:hidden");
  // Reply opens the same address again.
  rerender(chat("series"));
  expect(conversation()).toContain("max-lg:flex");
  rerender(chat());
  expect(conversation()).toContain("max-lg:hidden");
});

it("counts what others said last week as unread on a new device", () => {
  localStorage.clear();
  vi.mocked(refreshChat).mockResolvedValue(nothing);
  const from = (
    id: number,
    sender: string,
    recipient: string,
    days: number,
  ) => ({
    id,
    sender,
    recipient,
    body: "Message " + id,
    createdAt: new Date(Date.now() - days * 86_400_000).toISOString(),
  });
  const me = nothing.me;
  render(
    <Chat
      people={people}
      initial={{
        ...nothing,
        previews: [
          from(1, "2408002", me, 1),
          from(2, "2408003", me, 9),
          from(3, me, "2408004", 1),
        ],
      }}
      incomplete={false}
      contacts={everyone}
    />,
  );
  expect(screen.getAllByRole("button", { name: /Unread/ })).toHaveLength(1);
  // It comes before everything that is read.
  expect(
    within(screen.getByRole("group", { name: "Unread" })).getByText(
      "Message 1",
    ),
  ).toBeTruthy();
  expect(
    screen.getByRole("button", { name: /Message 1.*Unread/ }).textContent,
  ).toContain("NI");
});

const lab = "7561b482-696a-43b6-8aee-170f574022e2";
it("says that a group is not yours instead of opening it empty", () => {
  vi.mocked(refreshChat).mockResolvedValue(nothing);
  render(
    <Chat
      people={people}
      initial={nothing}
      incomplete={false}
      contacts={everyone}
      initialThread={lab}
    />,
  );
  expect(screen.getByText("You are not in this group")).toBeTruthy();
  expect(screen.queryByRole("textbox", { name: /^Message/ })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Go to my chats" }));
  expect(screen.getByRole("textbox", { name: /24 Series/ })).toBeTruthy();
});

it("shows who is in a group, adds a student and leaves", async () => {
  const group = { roll: lab, name: "Lab", members: ["2408001", "2408004"] };
  vi.mocked(refreshChat).mockResolvedValue({ ...nothing, groups: [group] });
  render(
    <Chat
      people={people}
      initial={{ ...nothing, groups: [group] }}
      incomplete={false}
      contacts={everyone}
      initialThread={lab}
    />,
  );
  fireEvent.click(screen.getByRole("button", { name: "2 members" }));
  expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(
    ["2408001", "RARafi2408004"].map((text) => expect.stringContaining(text)),
  );
  fireEvent.click(screen.getByRole("button", { name: "Add students" }));
  // Rafi is in it already.
  expect(screen.getAllByRole("checkbox")).toHaveLength(1);
  fireEvent.click(screen.getByRole("checkbox"));
  fireEvent.click(screen.getByRole("button", { name: "Add to the group" }));
  await screen.findByRole("button", { name: "3 members" });
  expect(addMembers).toHaveBeenCalledWith({
    group: lab,
    members: ["2408002"],
    expectedRoll: "2408001",
  });

  fireEvent.click(screen.getByRole("button", { name: "3 members" }));
  fireEvent.click(screen.getByRole("button", { name: "Leave group" }));
  expect(leaveGroup).not.toHaveBeenCalled();
  vi.mocked(refreshChat).mockResolvedValue(nothing);
  fireEvent.click(screen.getByRole("button", { name: "Leave group" }));
  await screen.findByRole("textbox", { name: /24 Series/ });
  expect(leaveGroup).toHaveBeenCalledWith({
    group: lab,
    expectedRoll: "2408001",
  });
  expect(screen.queryByText("Lab")).toBeNull();
});

it("makes links of addresses, also without https", () => {
  const body = "See www.ruet.ac.bd, or awww. and https://a.com/x.";
  const message = {
    id: 1,
    sender: "2408002",
    recipient: null,
    createdAt: new Date().toISOString(),
    body,
  };
  vi.mocked(refreshChat).mockResolvedValue(nothing);
  render(
    <Chat
      people={people}
      initial={{ ...nothing, messages: [message] }}
      incomplete={false}
      contacts={everyone}
    />,
  );
  expect(
    screen
      .getAllByRole<HTMLAnchorElement>("link")
      .map((link) => link.getAttribute("href")),
  ).toEqual(["https://www.ruet.ac.bd", "https://a.com/x"]);
});
it("offers a challenge with whoever the conversation is with", () => {
  const me = "2408001";
  const rivals = ["2408002", "2408003", "2408004", "2408005", "2408006"].concat(
    "2408007",
  );
  const group = (id: string, members: string[]) => ({
    roll: `00000000-0000-4000-8000-00000000000${id}`,
    name: "Group " + id,
    members: [me, ...members],
  });
  const groups = [
    group("1", ["2408003", "2408002", "2308001"]),
    group("2", rivals),
    group("3", ["2308001"]),
  ];
  const initial = {
    groups,
    me,
    messages: [],
    previews: [],
    more: false,
    upTo: 0,
    online: [],
  };
  vi.mocked(refreshChat).mockResolvedValue(initial);
  const offer = (thread: string | undefined, some = rivals) => {
    render(
      <Chat
        people={[...rivals, "2308001"].map((roll) => ({
          roll,
          name: "Student " + roll,
          image: null,
        }))}
        initial={initial}
        initialThread={thread}
        incomplete={false}
        contacts={everyone}
        rivals={some}
      />,
    );
    const button = screen.queryByRole("button", { name: /^Challenge/ });
    const text = button?.textContent;
    cleanup();
    return text;
  };
  expect(offer("2408003")).toBe("Challenge 2408003");
  // Somebody of another series can't be challenged.
  expect(offer("2308001")).toBeUndefined();
  expect(offer(undefined)).toBe("Challenge");
  expect(offer(groups[0].roll)).toBe("Challenge 2408003 2408002");
  // Too many for one challenge, so the student chooses.
  expect(offer(groups[1].roll)).toBe("Challenge");
  expect(offer(groups[2].roll)).toBeUndefined();
  expect(offer(undefined, [])).toBeUndefined();
});

it("asks only for what is new, and for everything after joining a group", async () => {
  const me = "2408001";
  const at = "2026-12-01T00:00:00Z";
  const say = (id: number, body: string) => ({
    id,
    sender: "2408002",
    recipient: null,
    createdAt: at,
    body,
  });
  const initial = { ...nothing, me, messages: [say(1, "The first one")] };
  const lab = { roll: crypto.randomUUID(), name: "Lab", members: [me] };
  vi.mocked(refreshChat).mockReset();
  vi.mocked(refreshChat)
    .mockResolvedValueOnce({ ...initial, upTo: 1 })
    .mockResolvedValueOnce({
      ...initial,
      messages: [say(2, "The second one")],
      upTo: 2,
    })
    .mockResolvedValue({ ...initial, messages: [], groups: [lab], upTo: 2 });
  render(
    <Chat
      people={[]}
      initial={initial}
      incomplete={false}
      contacts={everyone}
    />,
  );
  const asked = () => vi.mocked(refreshChat).mock.calls.map(([, had]) => had);
  const again = async (times: number) =>
    waitFor(() => {
      if (asked().length < times) fireEvent.focus(window);
      expect(asked().length).toBeGreaterThanOrEqual(times);
    });
  await again(2);
  // What was there stays, although it is not sent again.
  await screen.findByText("The second one");
  expect(screen.getByText("The first one")).toBeTruthy();
  await again(5);
  expect(asked().slice(0, 5)).toEqual([undefined, 1, 2, undefined, 2]);
});

it("offers a junior a message to introduce themselves to a senior", async () => {
  const initial = {
    groups: [],
    me: "2408001",
    messages: [],
    previews: [],
    more: false,
    upTo: 0,
    online: [],
  };
  vi.mocked(refreshChat).mockResolvedValue(initial);
  vi.mocked(sendMessage).mockReset().mockResolvedValue({
    error: "Please send the message again.",
  });
  render(
    <Chat
      people={[
        { roll: "2308002", name: "Rafi", image: null },
        { roll: "2408002", name: "Anika", image: null },
      ]}
      initial={initial}
      incomplete={false}
      contacts={everyone}
      intro={{
        details: {
          roll: "2408001",
          name: "Tanim",
          series: "24",
          school: "Zilla School, Bogura",
        },
        calls: { "2308002": "ভাই" },
      }}
    />,
  );
  // Not to a classmate, and not to the class group.
  expect(screen.queryByRole("button", { name: "Send intro" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: /Anika/ }));
  await screen.findByText("Start the conversation");
  expect(screen.queryByRole("button", { name: "Send intro" })).toBeNull();

  fireEvent.click(screen.getByRole("button", { name: /Rafi/ }));
  const button = await screen.findByRole("button", { name: "Send intro" });
  expect(
    screen.getByRole("link", { name: "Add your college and hometown" }),
  ).toBeTruthy();
  const box = screen.getByLabelText<HTMLTextAreaElement>("Message Rafi");
  fireEvent.change(box, { target: { value: "My draft" } });
  fireEvent.click(button);
  await screen.findByText("Please send the message again.");
  const [first] = vi.mocked(sendMessage).mock.calls[0];
  expect(first).toMatchObject({ thread: "2308002", expectedRoll: "2408001" });
  expect(first.body).toContain("আসসালামু আলাইকুম ভাই, আমি Tanim।");
  expect(first.body).toContain("আমার স্কুলঃ Zilla School, Bogura");
  expect(box.value).toBe("My draft");

  // Sent again, it can't arrive twice.
  fireEvent.click(screen.getByRole("button", { name: "Send intro" }));
  await waitFor(() => expect(sendMessage).toHaveBeenCalledTimes(2));
  expect(vi.mocked(sendMessage).mock.calls[1][0].clientId).toBe(first.clientId);
  await screen.findByText("Please send the message again.");

  fireEvent.click(screen.getByRole("button", { name: "Change it first" }));
  expect(box.value).toBe("My draft\n" + first.body);
  expect(document.activeElement).toBe(box);
});

it("lists only their series, friends and conversations that have begun", () => {
  const preview = {
    id: 1,
    sender: "2208001",
    recipient: "2408001",
    body: "Hello",
    createdAt: new Date().toISOString(),
  };
  const initial = {
    groups: [],
    me: "2408001",
    messages: [],
    previews: [preview],
    more: false,
    upTo: 0,
    online: [],
  };
  vi.mocked(refreshChat).mockResolvedValue(initial);
  render(
    <Chat
      people={[
        { roll: "2408002", name: "Classmate", image: null },
        { roll: "2308002", name: "Friend", image: null },
        { roll: "2308003", name: "Stranger", image: null },
        { roll: "2208001", name: "Wrote before", image: null },
      ]}
      contacts={["2408002", "2308002"]}
      initial={initial}
      incomplete={false}
    />,
  );
  for (const name of [/Classmate/, /Friend/, /Wrote before/])
    expect(screen.getByRole("button", { name })).toBeTruthy();
  expect(screen.queryByText("Stranger")).toBeNull();
  fireEvent.change(screen.getByLabelText("Search by name or roll"), {
    target: { value: "2308003" },
  });
  expect(screen.queryByText("Stranger")).toBeNull();
  // Nor can they be put into a group.
  fireEvent.click(screen.getByRole("button", { name: "New group" }));
  expect(screen.getByText("Classmate")).toBeTruthy();
  expect(screen.queryByText("Stranger")).toBeNull();
  expect(screen.queryByText("Wrote before")).toBeNull();
});
