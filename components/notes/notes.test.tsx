// @vitest-environment jsdom
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { act } from "react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  courseExtras,
  decidePayment,
  finishPages,
  publishNote,
  saveNote,
  sendPayment,
} from "@/lib/notes/actions";
import type { NoteRow, NoteView } from "@/lib/notes/data";
import { SIGNED_OUT } from "@/lib/signed-out";
import CourseNotes from "./course-notes";
import { sendPages } from "./make-pages";
import NoteForm, { AddNote } from "./note-form";
import NotePage from "./note-page";
import { OwnerTools, PaymentRow } from "./note-tools";
import Reader from "./reader";

const router = vi.hoisted(() => ({
  refresh: vi.fn(),
  push: vi.fn(),
  replace: vi.fn(),
}));
const address = vi.hoisted(() => ({ query: "" }));
vi.mock("next/navigation", () => ({
  useRouter: () => router,
  useSearchParams: () => new URLSearchParams(address.query),
}));
vi.mock("@/lib/notes/actions", () => ({
  courseExtras: vi.fn(async () => ({
    ok: true,
    data: {
      topics: ["Fourier series"],
      slides: [{ id: "s1", title: "Lecture 1" }],
      books: [],
    },
  })),
  saveNote: vi.fn(async () => ({ ok: true, data: { id: "n1" } })),
  finishPages: vi.fn(async () => ({ ok: true })),
  publishNote: vi.fn(async () => ({ ok: true })),
  removeNote: vi.fn(async () => ({ ok: true, data: { kept: false } })),
  sendPayment: vi.fn(async () => ({ ok: true })),
  decidePayment: vi.fn(async () => ({ ok: true })),
}));
vi.mock("./make-pages", () => ({ sendPages: vi.fn() }));
beforeEach(() => {
  vi.clearAllMocks();
  address.query = "";
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const course = {
  code: "EEE 2297",
  title: "Signals",
  level: "2-2",
  type: "theory" as const,
};
const back = "/course?tab=materials";
const around = { courses: [course], back };
const adding = { course: course.code, href: "/course?a=1", paid: true };
const button = (name: string | RegExp) => screen.getByRole("button", { name });
const page = (page: number) => ({ page, width: 700, height: 990 });
const note = (part: Partial<NoteView> = {}): NoteView => ({
  id: "n1",
  title: "Solved examples",
  topics: [],
  about: null,
  state: "published",
  driveUrl: null,
  price: 50,
  payTo: "01712345678",
  ownerAway: false,
  buyers: { paid: 0, waiting: 0 },
  payments: [],
  course,
  owner: { roll: "2308007", name: "Nadia Islam", image: null },
  links: [],
  pages: [page(1), page(2), page(3)],
  mine: false,
  full: false,
  admin: false,
  purchase: null,
  ...part,
});

it("shares a Drive link with slides and a video", async () => {
  const user = userEvent.setup();
  const done = vi.fn();
  render(<NoteForm course="EEE 2297" onDone={done} />);
  await user.type(screen.getByLabelText("Title"), "Solved examples");
  await user.click(await screen.findByLabelText("Lecture 1"));
  expect(courseExtras).toHaveBeenCalledWith("EEE 2297");
  await user.type(
    screen.getByLabelText("Google Drive link"),
    "https://drive.google.com/drive/folders/1AbC",
  );
  await user.click(button("Add a link"));
  await user.type(screen.getByLabelText("Title of link 1"), "Lecture");
  await user.type(
    screen.getByLabelText("Address of link 1"),
    "https://youtu.be/x",
  );
  await user.click(button("Share notes"));
  await waitFor(() => expect(done).toHaveBeenCalledWith("n1", "free"));
  expect(saveNote).toHaveBeenCalledWith({
    id: undefined,
    note: {
      kind: "free",
      title: "Solved examples",
      course: "EEE 2297",
      topics: [],
      about: "",
      links: [
        { kind: "slide", id: "s1" },
        { kind: "link", title: "Lecture", url: "https://youtu.be/x" },
      ],
      driveUrl: "https://drive.google.com/drive/folders/1AbC",
    },
  });
});

it("asks before the form closes over what was typed", async () => {
  const user = userEvent.setup();
  render(
    <>
      <AddNote {...adding} />
      <OwnerTools note={note({ mine: true })} {...around} />
    </>,
  );
  for (const opener of ["Add note", "Edit"]) {
    await user.click(button(opener));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    await user.click(button(opener));
    await user.type(screen.getByLabelText("Title"), " two");
    await user.keyboard("{Escape}");
    await user.click(button("Keep writing"));
    expect(screen.getByLabelText<HTMLInputElement>("Title").value).toMatch(
      / two$/,
    );
    await user.keyboard("{Escape}");
    await user.click(button("Close it"));
    expect(screen.queryByRole("dialog")).toBeNull();
  }
});

it("doesn't offer to sell when paid notes are not set up", () => {
  render(<NoteForm course="EEE 2297" onDone={vi.fn()} />);
  expect(screen.queryByRole("button", { name: "Paid" })).toBeNull();
});

it("shows a buyer one page, and how to pay", async () => {
  const user = userEvent.setup();
  render(<NotePage note={note()} {...around} />);
  expect(screen.getAllByRole("img", { name: /^Page/ })).toHaveLength(1);
  expect(screen.getByText("01712345678")).toBeTruthy();
  await user.type(screen.getByLabelText("Transaction ID"), "BLP4X7K2QM");
  await user.click(button("I have paid"));
  expect(sendPayment).toHaveBeenCalledWith({
    id: "n1",
    reference: "BLP4X7K2QM",
  });
});

it("asks nobody for money while the owner can't sign in", () => {
  const away = { ownerAway: true, payTo: null };
  const { rerender } = render(<NotePage note={note(away)} {...around} />);
  expect(screen.getByText(/pages, can’t be bought now/)).toBeTruthy();
  expect(screen.getByText(/Please don’t send money/)).toBeTruthy();
  expect(screen.queryByLabelText("Transaction ID")).toBeNull();

  const show = (state: "waiting" | "refused" | "paid") =>
    rerender(
      <NotePage
        note={note({
          ...away,
          full: state === "paid",
          purchase: { state, reference: "BLP4X7K2QM" },
        })}
        {...around}
      />,
    );
  show("waiting");
  expect(screen.getByText("Your payment can’t be checked now")).toBeTruthy();
  expect(
    screen.getByText(/BLP4X7K2QM.*class representative of 23 Series/),
  ).toBeTruthy();
  show("refused");
  expect(screen.getByText(/did not find transaction ID BLP4/)).toBeTruthy();
  expect(screen.queryByRole("button", { name: "I have paid" })).toBeNull();
  // Whoever bought it reads on, and hears nothing about it.
  show("paid");
  expect(screen.getAllByRole("img", { name: /^Page/ })).toHaveLength(3);
  expect(screen.queryByText(/can’t sign in/)).toBeNull();
});

it("lets a buyer correct their payment after the note went off sale", async () => {
  const user = userEvent.setup();
  const purchase = { state: "refused" as const, reference: "BLP4X7K2QM" };
  render(<NotePage note={note({ state: "archived", purchase })} {...around} />);
  expect(screen.getByText("These notes are not on sale any more")).toBeTruthy();
  expect(screen.queryByText("01712345678")).toBeNull();
  await user.click(button("I have paid"));
  expect(sendPayment).toHaveBeenCalled();
});

it.each([
  [404, "These notes are no longer here.", null],
  [401, SIGNED_OUT, "Try again"],
  [500, "Page 1 could not be opened.", "Try again"],
])("says why a page did not open (%i)", async (status, text, again) => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({ error: text }, { status })),
  );
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(private see: (seen: { isIntersecting: boolean }[]) => void) {}
      observe() {
        this.see([{ isIntersecting: true }]);
      }
      disconnect() {}
    },
  );
  render(<Reader id="n1" title="Notes" pages={[page(1)]} total={1} />);
  expect((await screen.findByRole("alert")).textContent).toBe(text);
  expect(!!screen.queryByRole("button", { name: "Try again" })).toBe(!!again);
  expect(!!screen.queryByRole("link", { name: "Sign in" })).toBe(
    status === 401,
  );
});

it("opens every page after the payment, without asking for money", () => {
  const purchase = { state: "paid" as const, reference: "BLP4X7K2QM" };
  render(<NotePage note={note({ full: true, purchase })} {...around} />);
  expect(screen.getAllByRole("img", { name: /^Page/ })).toHaveLength(3);
  expect(screen.queryByLabelText("Transaction ID")).toBeNull();
  expect(screen.queryByRole("button", { name: "Delete" })).toBeNull();
});

it("sends the owner's file, then publishes it", async () => {
  const user = userEvent.setup();
  vi.mocked(sendPages).mockResolvedValue({ pages: 2 });
  const draft = note({ mine: true, full: true, state: "draft", pages: [] });
  const { container, rerender } = render(<NotePage note={draft} {...around} />);
  const file = new File(["%PDF"], "notes.pdf", { type: "application/pdf" });
  await user.upload(
    container.querySelector<HTMLInputElement>('input[type="file"]')!,
    file,
  );
  await waitFor(() =>
    expect(finishPages).toHaveBeenCalledWith({ id: "n1", pages: 2 }),
  );
  rerender(
    <NotePage note={{ ...draft, pages: [page(1), page(2)] }} {...around} />,
  );
  // The button comes after the pages, and says how many there are.
  expect(screen.getByText("Look through your 2 pages")).toBeTruthy();
  expect(
    screen
      .getByRole("img", { name: "Page 2 of 2" })
      .compareDocumentPosition(button("Publish for 50 taka")),
  ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  await user.click(button("Publish for 50 taka"));
  expect(publishNote).not.toHaveBeenCalled();
  expect(screen.getByText("Publish 2 pages for 50 taka?")).toBeTruthy();
  await user.click(button("Publish"));
  expect(publishNote).toHaveBeenCalledWith({ id: "n1", pages: 2 });
  rerender(
    <NotePage
      note={{ ...draft, state: "published", pages: [page(1), page(2)] }}
      {...around}
    />,
  );
  expect(screen.getByText("Your notes are on sale for 50 taka")).toBeTruthy();
  expect(screen.getByText(/On sale for 50 taka, 2 pages/)).toBeTruthy();
});

it("tells the administrator whose files they are, and who hears of it", async () => {
  const user = userEvent.setup();
  const free = { price: null, payTo: null, driveUrl: "https://x", admin: true };
  render(<NotePage note={note(free)} {...around} />);
  await user.click(button("Delete"));
  const question = screen.getByRole("alertdialog").textContent;
  expect(question).toContain("The files on Google Drive stay as they are.");
  expect(question).toContain("The bell tells Nadia Islam about it.");
  await user.keyboard("{Escape}");
  cleanup();
  render(<NotePage note={note({ ...free, mine: true })} {...around} />);
  await user.click(button("Delete"));
  expect(screen.getByRole("alertdialog").textContent).toMatch(
    /Your files on Google Drive stay as they are\.(?!.*bell)/,
  );
});

it("tells the administrator who paid before they delete a note", async () => {
  const user = userEvent.setup();
  const ask = async (paid: number, waiting: number) => {
    render(
      <NotePage
        note={note({ full: true, admin: true, buyers: { paid, waiting } })}
        {...around}
      />,
    );
    await user.click(button("Delete"));
    const text = screen.getByRole("alertdialog").textContent;
    cleanup();
    return text;
  };
  expect(await ask(0, 0)).toMatch(
    /Nobody has paid for them\. The bell tells Nadia Islam about it/,
  );
  expect(await ask(2, 1)).toMatch(
    /2 students bought them and will lose them\. 1 student paid and still waits for an answer\. The bell tells them and Nadia Islam/,
  );
});

it("never offers a draft whose first page did not arrive", () => {
  render(
    <NotePage
      note={note({
        mine: true,
        full: true,
        state: "draft",
        pages: [page(2), page(3)],
      })}
      {...around}
    />,
  );
  expect(screen.queryByRole("button", { name: /Publish/ })).toBeNull();
  expect(screen.getByText(/Not all the pages arrived/)).toBeTruthy();
});

it("shows how many pages are sent while it works", async () => {
  const user = userEvent.setup();
  let step: Parameters<typeof sendPages>[2] = () => {};
  let finish = () => {};
  vi.mocked(sendPages).mockImplementation((id, files, onProgress) => {
    step = onProgress;
    return new Promise((resolve) => {
      finish = () => resolve({ pages: 4 });
    });
  });
  const { container } = render(
    <NotePage
      note={note({ mine: true, full: true, state: "draft", pages: [] })}
      {...around}
    />,
  );
  await user.upload(
    container.querySelector<HTMLInputElement>('input[type="file"]')!,
    new File(["%PDF"], "notes.pdf", { type: "application/pdf" }),
  );
  const bar = await screen.findByRole("progressbar", { name: "Pages done" });
  expect(bar.hasAttribute("aria-valuenow")).toBe(false);
  act(() => step({ step: "Sending", done: 1, count: 4 }));
  expect(screen.getByText("Sending 1 of 4 pages")).toBeTruthy();
  expect(bar.getAttribute("aria-valuenow")).toBe("1");
  expect(bar.getAttribute("aria-valuemax")).toBe("4");
  finish();
  await waitFor(() => expect(screen.queryByRole("progressbar")).toBeNull());
});

it("says what went wrong with a file, and saves nothing", async () => {
  const user = userEvent.setup();
  vi.mocked(sendPages).mockResolvedValue({ error: "This PDF has a password." });
  const { container } = render(
    <NotePage
      note={note({ mine: true, full: true, state: "draft", pages: [] })}
      {...around}
    />,
  );
  await user.upload(
    container.querySelector<HTMLInputElement>('input[type="file"]')!,
    new File(["x"], "notes.pdf", { type: "application/pdf" }),
  );
  expect(await screen.findByText("This PDF has a password.")).toBeTruthy();
  expect(finishPages).not.toHaveBeenCalled();
});

it("asks the owner to look before confirming a payment", async () => {
  const user = userEvent.setup();
  render(
    <ul>
      <PaymentRow
        id="n1"
        payment={{
          price: 50,
          reference: "BLP4X7K2QM",
          buyer: { roll: "2408001", name: "Rafi", image: null },
        }}
      />
    </ul>,
  );
  await user.click(button("Confirm the payment from Rafi"));
  expect(decidePayment).not.toHaveBeenCalled();
  await user.click(button("Yes, it arrived"));
  expect(decidePayment).toHaveBeenCalledWith({
    id: "n1",
    buyer: "2408001",
    reference: "BLP4X7K2QM",
    received: true,
  });
});

const row = (part: Partial<NoteRow> = {}): NoteRow => ({
  id: "n1",
  title: "Solved examples",
  topics: [],
  price: null,
  state: "published",
  mine: false,
  owner: { roll: "2308007", name: "Nadia Islam", image: null },
  bought: null,
  away: false,
  sold: 0,
  waiting: 0,
  ...part,
});

it("lists the notes of a course, each with what the student should know", () => {
  // As on the way back from one of them.
  address.query = "tab=materials&part=note";
  const paid = { price: 50 };
  const mine = { ...paid, mine: true };
  const states: [Partial<NoteRow>, string][] = [
    [{ topics: ["Fourier series"] }, "Nadia Islam · Fourier seriesFree"],
    [{ mine: true }, "YouFree"],
    [paid, "Nadia Islam50 taka"],
    [{ ...paid, bought: "paid", away: true }, "Nadia Islam50 takaBought"],
    [{ ...paid, bought: "waiting" }, "Nadia Islam50 takaBeing checked"],
    [{ ...paid, bought: "refused" }, "Nadia Islam50 takaNot found"],
    [{ ...paid, bought: "waiting", away: true }, "Nadia Islam50 takaOn hold"],
    [{ ...mine, state: "draft" }, "You50 takaNot published"],
    [{ ...mine, sold: 3 }, "You50 taka3 sold"],
    [{ ...mine, sold: 3, waiting: 1 }, "You50 taka1 payment to check"],
    [{ ...mine, sold: 3, state: "archived" }, "You50 taka3 sold, not on sale"],
  ];
  render(
    <CourseNotes
      {...adding}
      notes={states.map(([part], i) => row({ ...part, id: "n" + i }))}
    />,
  );
  const links = screen.getAllByRole("link");
  expect(links.map((link) => link.textContent)).toEqual(
    states.map(([, text]) => expect.stringContaining("Solved examples" + text)),
  );
  expect(links[1].getAttribute("href")).toBe("/course?a=1&note=n1");
});

it("lets every student add a note to an empty course, and stays there", async () => {
  const user = userEvent.setup();
  render(<CourseNotes {...adding} notes={[]} />);
  const heading = button(/^Notes\s*0$/);
  expect(heading.getAttribute("aria-expanded")).toBe("false");
  await user.click(button("Add note"));
  // The course is settled, so only its topics are asked for.
  expect(screen.queryByRole("combobox")).toBeNull();
  expect(await screen.findByLabelText("Fourier series")).toBeTruthy();
  await user.type(screen.getByLabelText("Title"), "Solved examples");
  await user.type(
    screen.getByLabelText("Google Drive link"),
    "https://drive.google.com/drive/folders/1AbC",
  );
  await user.click(button("Share notes"));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(vi.mocked(saveNote).mock.lastCall?.[0].note.course).toBe("EEE 2297");
  expect(router.refresh).toHaveBeenCalled();
  expect(router.push).not.toHaveBeenCalled();
  // What was added is in there, so it opens.
  expect(heading.getAttribute("aria-expanded")).toBe("true");
});

it("opens a paid note after it was added, because it needs its pages", async () => {
  const user = userEvent.setup();
  render(<AddNote {...adding} />);
  await user.click(button("Add note"));
  await user.click(button("Paid"));
  await user.type(screen.getByLabelText("Title"), "Solved examples");
  await user.type(screen.getByLabelText("Price, in taka"), "50");
  await user.type(screen.getByLabelText("Your bKash number"), "01712345678");
  await user.click(button("Next, add the pages"));
  await waitFor(() =>
    expect(router.push).toHaveBeenCalledWith("/course?a=1&note=n1"),
  );
});

it("lets the owner move a note to another course", async () => {
  const user = userEvent.setup();
  render(<NotePage note={note({ mine: true, full: true })} {...around} />);
  await user.click(button("Edit"));
  expect(screen.getByRole("combobox", { name: "Course" })).toBeTruthy();
});

it("shows the owner the payments to check on the note itself", () => {
  const buyer = { roll: "2408001", name: "Rafi", image: null };
  const payments = [{ buyer, price: 50, reference: "BLP4X7K2QM" }];
  const mine = { mine: true, full: true, payments };
  // It may be off sale by now, but the money has left.
  for (const state of ["published", "archived"] as const) {
    render(<NotePage note={note({ ...mine, state })} {...around} />);
    expect(
      screen.getByRole("region", { name: "Payments to check" }).textContent,
    ).toContain("50 taka from RafiTransaction ID BLP4X7K2QM");
    cleanup();
  }
});

it("leads back to the materials of the course, also after deleting", async () => {
  const user = userEvent.setup();
  render(<NotePage note={note({ mine: true, full: true })} {...around} />);
  expect(
    screen.getByRole("link", { name: "Signals" }).getAttribute("href"),
  ).toBe(back);
  await user.click(button("Delete"));
  await user.click(button("Delete"));
  await waitFor(() => expect(router.replace).toHaveBeenCalledWith(back));
});
