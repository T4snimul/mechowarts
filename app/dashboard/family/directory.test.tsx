// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { cloneElement } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FoldProvider } from "@/components/shared/fold";
import Directory from "./directory";

const params = vi.hoisted(() => ({ value: "" }));
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(params.value),
}));
const member = (id: string, name: string, keyword: string) => ({
  id,
  name,
  keywords: [id, keyword, null],
  card: <p>{name}</p>,
});
const directory = (
  <Directory
    label="students"
    placeholder="Name"
    groups={[
      {
        title: "24 Series",
        members: [
          member("2408031", "Anika", "O+"),
          member("2408002", "Rafid", "B+"),
        ],
      },
      { title: "23 Series", members: [member("2308001", "Zubayer", "B+")] },
    ]}
  />
);
const names = () =>
  screen.queryAllByRole("listitem").map((row) => row.textContent);
const search = (value: string) =>
  fireEvent.change(screen.getByRole("searchbox"), { target: { value } });
beforeEach(() => {
  params.value = "";
  window.history.replaceState(null, "", "/dashboard/family/students");
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

it("looks for somebody else once the address asks for them", () => {
  const { rerender } = render(directory);
  expect(names()).toHaveLength(3);
  params.value = "q=Rafid";
  rerender(cloneElement(directory));
  expect(names()).toEqual(["Rafid"]);
  // What is typed here stays, although the address is a little behind.
  search("Anika");
  rerender(cloneElement(directory));
  expect(names()).toEqual(["Anika"]);
});

it("filters while typing, by name or any shared detail", () => {
  render(directory);
  expect(names()).toEqual(["Anika", "Rafid", "Zubayer"]);
  search("b+");
  expect(names()).toEqual(["Rafid", "Zubayer"]);
  expect(screen.getByRole("status").textContent).toBe("2 matches");
  search("b+ zub");
  expect(names()).toEqual(["Zubayer"]);
  expect(screen.queryByRole("region", { name: "24 Series" })).toBeNull();
  search("nobody");
  expect(names()).toEqual([]);
  expect(screen.getByRole("status").textContent).toContain("No matches");
  fireEvent.click(screen.getByRole("button", { name: "Clear" }));
  expect(names()).toHaveLength(3);
});

it("can say why someone may be missing", () => {
  render(cloneElement(directory, { missing: "Look in Chat." }));
  search("nobody");
  expect(screen.getByRole("status").textContent).toBe(
    "No matches for “nobody”. Look in Chat.",
  );
});

it("shows one group at a time when asked", () => {
  render(directory);
  const menu = screen.getByRole("button", { name: /Filter and sort/ });
  fireEvent.keyDown(menu, { key: "Enter" });
  const group = within(screen.getByRole("group", { name: "Show" }));
  group.getByRole("menuitemradio", { name: /Everyone/, checked: true });
  fireEvent.click(group.getByRole("menuitemradio", { name: /23 Series/ }));
  expect(screen.queryByRole("menu")).toBeNull();
  expect(names()).toEqual(["Zubayer"]);
  search("anika");
  expect(names()).toEqual([]);
  fireEvent.click(screen.getByRole("button", { name: "Clear" }));
  expect(names()).toHaveLength(3);
});

it("folds a series away, and finds who is in it all the same", () => {
  render(<FoldProvider defaultFolded={[]}>{directory}</FoldProvider>);
  const fold = () => screen.getByRole("button", { name: "24 Series" });
  const hidden = (name: string) => !!screen.getByText(name).closest(".hidden");
  fireEvent.click(fold());
  expect(fold().getAttribute("aria-expanded")).toBe("false");
  expect([hidden("Anika"), hidden("Zubayer")]).toEqual([true, false]);

  search("anika");
  expect(hidden("Anika")).toBe(false);
  search("");
  expect(hidden("Anika")).toBe(true);

  fireEvent.click(screen.getByRole("button", { name: "Close all" }));
  expect(hidden("Zubayer")).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "Open all" }));
  expect([hidden("Anika"), hidden("Zubayer")]).toEqual([false, false]);
});

it("sorts by name, also with the keyboard, and keeps it in the address", async () => {
  const user = userEvent.setup();
  render(directory);
  await user.click(screen.getByRole("button", { name: /Filter and sort/ }));
  await user.keyboard("{End}{Enter}");
  expect(screen.queryByRole("menu")).toBeNull();
  await waitFor(() => expect(window.location.search).toBe("?sort=name"));
  await user.click(screen.getByRole("button", { name: /Filter and sort/ }));
  screen.getByRole("menuitemradio", { name: "Name, A to Z", checked: true });
});

it("folds the search into one button and clears it when closed", () => {
  render(directory);
  const form = screen.getByRole("search");
  expect(form.className).toContain("max-lg:hidden");
  fireEvent.click(screen.getByRole("button", { name: "Search students" }));
  expect(form.className).not.toContain("max-lg:hidden");
  expect(document.activeElement).toBe(screen.getByRole("searchbox"));
  search("anika");
  expect(names()).toEqual(["Anika"]);
  fireEvent.click(screen.getByRole("button", { name: "Close search" }));
  expect(names()).toHaveLength(3);
  expect(form.className).toContain("max-lg:hidden");
});

it("opens a shared search and keeps the address up to date", () => {
  vi.useFakeTimers();
  params.value = "q=rafid";
  // The other view of the Alumni page has its own word in the address.
  window.history.replaceState(null, "", "?view=people&q=rafid");
  render(directory);
  expect(names()).toEqual(["Rafid"]);
  search("anika");
  act(() => void vi.advanceTimersByTime(400));
  expect(window.location.search).toBe("?view=people&q=anika");
  search("");
  act(() => void vi.advanceTimersByTime(400));
  expect(window.location.search).toBe("?view=people");
});

describe("with a row of filters", () => {
  const person = (id: string, name: string, blood: string, town?: string) => ({
    ...member(id, name, blood),
    facets: { blood: [blood], town: town ? [town] : [], friends: [] },
  });
  const filtered = (
    <Directory
      label="students"
      placeholder="Name"
      facets={[
        { key: "series", label: "Series", all: "Every series" },
        { key: "blood", label: "Blood group", all: "Any blood group" },
        { key: "town", label: "Hometown", all: "Any hometown" },
        { key: "friends", label: "Friends", all: "Friends or not" },
      ]}
      groups={[
        {
          title: "24 Series",
          members: [
            person("2408031", "Anika", "O+", "Bogura"),
            person("2408002", "Rafid", "B+"),
          ],
        },
        { title: "23 Series", members: [person("2308001", "Zubayer", "B+")] },
      ]}
    />
  );
  const choose = async (label: string, option: string) => {
    const user = userEvent.setup();
    await user.click(screen.getByRole("combobox", { name: label }));
    await user.click(screen.getByRole("option", { name: option }));
  };

  it("narrows by series and details together, and keeps it in the address", async () => {
    render(filtered);
    // Nobody has a friend here, so there is nothing to choose.
    expect(screen.queryByRole("combobox", { name: "Friends" })).toBeNull();
    await choose("Blood group", "B+");
    expect(names()).toEqual(["Rafid", "Zubayer"]);
    expect(screen.getByRole("status").textContent).toBe("2 matches");
    await choose("Series", "23 Series");
    expect(names()).toEqual(["Zubayer"]);
    await waitFor(() =>
      expect(window.location.search).toBe("?series=23+Series&blood=B%2B"),
    );
    await choose("Hometown", "Bogura");
    expect(names()).toEqual([]);
    expect(screen.getByRole("status").textContent).toBe(
      "Nobody matches these filters.",
    );
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(names()).toHaveLength(3);
    await waitFor(() => expect(window.location.search).toBe(""));
  });

  it("opens a shared filter, and ignores an answer nobody has", () => {
    params.value = "series=24+Series&blood=O%2B&town=Atlantis";
    render(filtered);
    expect(names()).toEqual(["Anika"]);
    // Closing the search leaves the filters alone.
    fireEvent.click(screen.getByRole("button", { name: "Search students" }));
    search("rafid");
    expect(names()).toEqual([]);
    fireEvent.click(screen.getByRole("button", { name: "Close search" }));
    expect(names()).toEqual(["Anika"]);
  });
});
