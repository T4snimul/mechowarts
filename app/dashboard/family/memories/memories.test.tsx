// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { deleteMemory } from "@/lib/memories/actions";
import type { Memory } from "@/lib/memories/words";
import Album from "./album";
import { preparePhoto } from "./prepare";

const refresh = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));
vi.mock("@/lib/memories/actions", () => ({
  changeMemory: vi.fn().mockResolvedValue({ ok: true }),
  deleteMemory: vi.fn().mockResolvedValue({ ok: true }),
}));
vi.mock("./prepare", () => ({ preparePhoto: vi.fn() }));
beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn());
  URL.createObjectURL = () => "blob:1";
  URL.revokeObjectURL = () => {};
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});

const photo = (id: string, more: Partial<Memory> = {}): Memory => ({
  id,
  small: `/${id}-small`,
  large: `/${id}-large`,
  blur: "data:,",
  width: 300,
  height: 200,
  caption: "Photo " + id,
  takenOn: "2025-01-05",
  by: "Arif Hasan",
  mine: false,
  ...more,
});
const pictures = [
  photo("class", { takenOn: null, by: null }),
  photo("a", { mine: true }),
  photo("b", { takenOn: "2026-02-01" }),
];
const album = (more: object = {}) =>
  render(<Album code="24" pictures={pictures} {...more} />);
const count = () =>
  within(screen.getByRole("dialog")).getByText(/^\d+ of \d+$/);

it("shows the album by year under its cover", () => {
  album();
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
    "24 Series",
  );
  expect(screen.getByText(/^3 photos, 2025 to 2026\./)).toBeTruthy();
  expect(
    screen.getAllByRole("region").map((e) => e.getAttribute("aria-label")),
  ).toEqual(["Class photo", "2025", "2026"]);
});

it("opens a photo, moves with the arrow keys and goes back to its place", async () => {
  const user = userEvent.setup();
  album();
  await user.click(screen.getByRole("button", { name: "Open: Photo a" }));
  expect(count().textContent).toBe("2 of 3");
  expect(screen.getByRole("img", { name: "Photo a" })).toBeTruthy();
  await user.keyboard("{ArrowRight}");
  expect(count().textContent).toBe("3 of 3");
  // There is nothing after the last one.
  await user.keyboard("{ArrowRight}");
  expect(count().textContent).toBe("3 of 3");
  expect(
    screen.getByRole("button", { name: "Next photo" }).hasAttribute("disabled"),
  ).toBe(true);
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: "Open: Photo b" }),
  );
});

it("plays from the first photo to the last, once each is loaded", () => {
  vi.useFakeTimers();
  album();
  fireEvent.click(screen.getByRole("button", { name: "Watch" }));
  expect(count().textContent).toBe("1 of 3");
  const wait = () => act(() => vi.advanceTimersByTime(6000));
  wait();
  // A slow connection doesn't skip photos.
  expect(count().textContent).toBe("1 of 3");
  const loaded = (name: string) =>
    fireEvent.load(screen.getByRole("img", { name }));
  loaded("Photo class");
  wait();
  expect(count().textContent).toBe("2 of 3");
  loaded("Photo a");
  wait();
  loaded("Photo b");
  wait();
  expect(count().textContent).toBe("3 of 3");
  expect(screen.getByRole("button", { name: "Play" })).toBeTruthy();
});

it("lets only who may do it delete a photo", async () => {
  const user = userEvent.setup();
  album();
  await user.click(screen.getByRole("button", { name: "Open: Photo b" }));
  expect(screen.queryByRole("button", { name: /Delete/ })).toBeNull();
  await user.click(screen.getByRole("button", { name: "Photo before" }));
  await user.click(screen.getByRole("button", { name: "Delete this photo" }));
  await user.click(
    within(screen.getByRole("alertdialog")).getByRole("button", {
      name: "Delete",
    }),
  );
  expect(deleteMemory).toHaveBeenCalledWith({ id: "a" });
  await vi.waitFor(() => expect(count().textContent).toBe("3 of 3"));
});

it("says how an empty album fills", () => {
  album({ pictures: [] });
  expect(screen.getByText("The album of 24 Series is empty")).toBeTruthy();
  expect(screen.getByRole("button", { name: "Add photos" })).toBeTruthy();
  cleanup();
  album({ pictures: [pictures[0]] });
  expect(screen.getByText(/Only the class photo/)).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Watch" })).toBeNull();
  // The cover may only show a part of it.
  fireEvent.click(screen.getByRole("button", { name: "See the photo" }));
  expect(count().textContent).toBe("1 of 1");
  expect(screen.queryByRole("button", { name: "Play" })).toBeNull();
});

it("sends chosen photos and keeps the ones that did not arrive", async () => {
  const user = userEvent.setup({ applyAccept: false });
  vi.mocked(preparePhoto).mockImplementation(async (file) => {
    if (file.name === "notes.txt") throw new Error("no photo");
    return { blob: new Blob(["x"]), takenOn: "2025-03-14" };
  });
  album();
  await user.click(screen.getByRole("button", { name: "Add photos" }));
  const panel = within(screen.getByRole("dialog"));
  const files = ["one.jpg", "two.jpg", "notes.txt"].map(
    (name) => new File(["x"], name),
  );
  await user.upload(panel.getByLabelText(/Choose photos/), files);
  expect(await panel.findByText(/notes.txt could not be read/)).toBeTruthy();
  expect(
    (panel.getByLabelText("Day one.jpg was taken") as HTMLInputElement).value,
  ).toBe("2025-03-14");
  await user.type(panel.getByLabelText("Caption for one.jpg"), "Main gate");

  const answer = (ok: boolean, error?: string) =>
    ({ ok, json: async () => ({ error }) }) as Response;
  let refuse = () => {};
  vi.mocked(fetch)
    .mockResolvedValueOnce(answer(true))
    .mockImplementationOnce(
      () =>
        new Promise((done) => {
          refuse = () => done(answer(false, "This photo is too big."));
        }),
    );
  await user.click(panel.getByRole("button", { name: "Add 2 photos" }));
  const bar = await panel.findByRole("progressbar", { name: "Photos added" });
  await vi.waitFor(() => expect(bar.getAttribute("aria-valuenow")).toBe("1"));
  refuse();
  expect(await panel.findByText("This photo is too big.")).toBeTruthy();
  const sent = vi.mocked(fetch).mock.calls[0][1]!.body as FormData;
  expect(Object.fromEntries(sent)).toMatchObject({
    series: "24",
    caption: "Main gate",
    takenOn: "2025-03-14",
  });
  expect(bar.isConnected).toBe(false);
  // Only the one that failed is still there, to try again.
  expect(panel.queryByLabelText("Caption for one.jpg")).toBeNull();
  vi.mocked(fetch).mockResolvedValueOnce(answer(true));
  await user.click(await panel.findByRole("button", { name: "Try again" }));
  await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(fetch).toHaveBeenCalledTimes(3);
  expect(refresh).toHaveBeenCalled();
});
