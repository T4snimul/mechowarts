// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { saveWorkplace } from "@/lib/alumni/actions";
import AlumniView, { type AlumniMember } from "./alumni-view";
import WorkplaceForm from "./workplace-form";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("next-themes", () => ({
  useTheme: () => ({ resolvedTheme: "light" }),
}));
vi.mock("@/lib/alumni/actions", () => ({
  saveWorkplace: vi.fn().mockResolvedValue({ ok: true }),
  removeWorkplace: vi.fn().mockResolvedValue({ ok: true }),
}));
beforeEach(() => {
  // A test has no size, no canvas and no network.
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(900);
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(600);
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches: true,
      addEventListener() {},
      removeEventListener() {},
    })),
  );
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const member = (
  name: string,
  company?: string,
  [city, country, lat, lng]: [string, string, number, number] = [
    "Dhaka",
    "Bangladesh",
    23.71,
    90.41,
  ],
): AlumniMember => ({
  id: name,
  name,
  image: null,
  work: company ? { company, job: "", city, country, lat, lng } : null,
  keywords: [company, city],
  card: <p>{name} card</p>,
});
const groups = [
  {
    title: "21 Series",
    members: [
      member("Arif", "Walton"),
      member("Mim", "Samsung"),
      member("Rakib", "Bosch", ["Munich", "Germany", 48.14, 11.58]),
      member("Lamia"),
    ],
  },
];
const cards = () => screen.queryAllByText(/ card$/).map((e) => e.textContent);

it("shows every workplace as a pin and in a list, even without the drawing", async () => {
  const user = userEvent.setup();
  render(<AlumniView groups={groups} map />);
  expect(screen.getByText("3 graduates in 2 countries")).toBeTruthy();
  // Somebody without a workplace is only in the other view.
  expect(cards()).toEqual(["Arif card", "Mim card", "Rakib card"]);
  const dhaka = screen.getByRole("button", {
    name: "Dhaka, Bangladesh, 2 graduates",
  });
  await user.click(dhaka);
  expect(cards()).toEqual(["Arif card", "Mim card"]);
  expect(dhaka.getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByText("Dhaka, Bangladesh")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Show all" }));
  expect(cards()).toHaveLength(3);
});

it("keeps only the pins that a search finds", async () => {
  const user = userEvent.setup();
  render(<AlumniView groups={groups} map />);
  await user.click(screen.getByRole("button", { name: /^Dhaka/ }));
  await user.type(
    screen.getByRole("searchbox", { name: "Search graduates" }),
    "bosch",
  );
  // The chosen place is gone, so everyone who was found is listed.
  expect(cards()).toEqual(["Rakib card"]);
  expect(screen.queryByRole("button", { name: /^Dhaka/ })).toBeNull();
  expect(
    screen.getByRole("button", { name: "Munich, Germany, Rakib" }),
  ).toBeTruthy();
});

it("says what will be there while the map is empty", () => {
  render(<AlumniView groups={[{ title: "21 Series", members: [] }]} map />);
  expect(screen.getByText("Nobody is on the map yet")).toBeTruthy();
});

it("shows everyone by series in the other view", () => {
  render(<AlumniView groups={groups} map={false} />);
  expect(cards()).toHaveLength(4);
  expect(screen.queryByRole("group", { name: "Map of workplaces" })).toBeNull();
});

it("only takes a city from the list", async () => {
  const user = userEvent.setup();
  const place = {
    key: "Rooppur\tRajshahi\tBD",
    city: "Rooppur",
    region: "Rajshahi",
    country: "Bangladesh",
  };
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({ ok: true, json: async () => [place] }),
  );
  render(
    <WorkplaceForm
      own
      person={{ roll: "2108001", name: "Arif", account: true, work: null }}
    >
      <button>Add</button>
    </WorkplaceForm>,
  );
  await user.click(screen.getByRole("button", { name: "Add" }));
  const panel = within(screen.getByRole("dialog"));
  // Their account has a name and a roll already.
  expect(panel.queryByLabelText("Name")).toBeNull();
  await user.type(panel.getByLabelText("Company or university"), "NPCBL");
  const city = panel.getByRole("combobox", { name: "City" });
  await user.type(city, "roop");
  await user.click(panel.getByRole("button", { name: "Show on the map" }));
  expect(panel.getByRole("alert").textContent).toMatch(/from the list/);
  expect(saveWorkplace).not.toHaveBeenCalled();
  // What they typed is still there to go on with.
  await user.type(city, "p");
  expect((city as HTMLInputElement).value).toBe("roopp");
  await panel.findByRole("option", { name: "Rooppur, Rajshahi, Bangladesh" });
  await user.keyboard("{Enter}");
  expect((city as HTMLInputElement).value).toBe(
    "Rooppur, Rajshahi, Bangladesh",
  );
  await user.click(panel.getByRole("button", { name: "Show on the map" }));
  expect(saveWorkplace).toHaveBeenCalledWith(
    expect.objectContaining({
      roll: "2108001",
      company: "NPCBL",
      place: place.key,
    }),
  );
});
