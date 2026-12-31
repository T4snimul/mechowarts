// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import Composer from "./composer";

const PHOTO = "3f0c8a52-6d0b-4f0e-9a55-0d8f1f6a7b11";
const actions = vi.hoisted(() => ({
  writePost: vi.fn(async (): Promise<object> => ({ ok: true })),
  askForBlood: vi.fn(async (): Promise<object> => ({ ok: true })),
}));
vi.mock("@/lib/wall/actions", () => actions);
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));
vi.mock("../memories/prepare", () => ({
  preparePhoto: async (blob: Blob) => ({ blob }),
}));

beforeEach(() => {
  URL.createObjectURL = () => "blob:photo";
  URL.revokeObjectURL = () => {};
  // Radix asks for these when its list opens, and jsdom has neither.
  Element.prototype.hasPointerCapture = () => false;
  Element.prototype.scrollIntoView = () => {};
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({ id: PHOTO })),
  );
  render(
    <Composer
      me={{ name: "Rafi Karim", image: null }}
      room={{ used: 0, limit: 25 * 1024 * 1024 }}
    />,
  );
});
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});
const mind = () => screen.getByLabelText("What’s on your mind?");
const box = () => screen.getByRole("button", { name: "What’s on your mind?" });
const post = () => screen.queryByRole("button", { name: "Post" });
const drop = () => screen.getByRole("button", { name: "Ask for blood" });
const addPhoto = () =>
  fireEvent.change(screen.getByLabelText("Photos for your post"), {
    target: { files: [new File(["x"], "tour.jpg", { type: "image/jpeg" })] },
  });

it("posts what is written, and starts empty again", async () => {
  const user = userEvent.setup();
  expect(screen.queryByRole("dialog")).toBeNull();
  await user.click(box());
  expect(screen.getByRole("dialog", { name: "Write a post" })).toBeVisible();
  expect(post()).toBeDisabled();
  await user.type(mind(), "Hello");
  await user.click(post()!);
  expect(actions.writePost).toHaveBeenCalledWith({ body: "Hello", photos: [] });
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(box()).toBeVisible();
  expect(screen.getByRole("status")).toHaveTextContent("on the Wall");
});

it("keeps the words when the post could not be saved", async () => {
  const user = userEvent.setup();
  actions.writePost.mockResolvedValueOnce({ ok: false, error: "Try later." });
  await user.click(box());
  await user.type(mind(), "Hello");
  await user.click(post()!);
  expect(await screen.findByText("Try later.")).toBeVisible();
  expect(mind()).toHaveValue("Hello");
});

it("turns the same post into a blood request, with its photos", async () => {
  const user = userEvent.setup();
  await user.click(box());
  await user.type(mind(), "RMCH, tomorrow");
  addPhoto();
  expect(await screen.findByAltText("tour.jpg")).toBeVisible();
  await user.click(drop());
  expect(drop()).toHaveAttribute("aria-pressed", "true");
  expect(
    screen.getByLabelText("Where and when is the blood needed?"),
  ).toHaveValue("RMCH, tomorrow");
  expect(post()).toBeDisabled();
  await user.click(screen.getByRole("combobox", { name: "Blood group" }));
  await user.click(screen.getByRole("option", { name: "O+" }));
  fireEvent.change(screen.getByLabelText("Donors you need"), {
    target: { value: "2" },
  });
  await user.click(post()!);
  await waitFor(() =>
    expect(actions.askForBlood).toHaveBeenCalledWith({
      body: "RMCH, tomorrow",
      group: "O+",
      donors: 2,
      photos: [PHOTO],
    }),
  );
  expect(actions.writePost).not.toHaveBeenCalled();
});

it("opens as a blood request from the drop, and goes back", async () => {
  const user = userEvent.setup();
  await user.click(drop());
  expect(screen.getByRole("dialog", { name: "Ask for blood" })).toBeVisible();
  await user.click(drop());
  expect(mind()).toBeVisible();
  expect(screen.queryByLabelText("Donors you need")).toBeNull();
});

it("opens with the photos that were chosen", async () => {
  addPhoto();
  expect(await screen.findByAltText("tour.jpg")).toBeVisible();
  expect(screen.getByRole("dialog")).toBeVisible();
  expect(post()).toBeEnabled();
});

it("keeps what is written when it is closed", async () => {
  const user = userEvent.setup();
  await user.click(box());
  await user.type(mind(), "Half a thought");
  await user.click(screen.getByRole("button", { name: "Close" }));
  expect(screen.queryByRole("dialog")).toBeNull();
  await user.click(screen.getByRole("button", { name: "Half a thought" }));
  expect(mind()).toHaveValue("Half a thought");
});
