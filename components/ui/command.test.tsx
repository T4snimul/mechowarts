// @vitest-environment jsdom
import { afterEach, beforeAll, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./command";

beforeAll(() => {
  HTMLElement.prototype.scrollIntoView = vi.fn();
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});
afterEach(cleanup);

const setup = () => {
  const onSelect = vi.fn();
  const onOpenChange = vi.fn();
  render(
    <CommandDialog
      open
      onOpenChange={onOpenChange}
      title="Go to a page"
      description="Type the name of a page"
    >
      <Command label="Pages">
        <CommandInput placeholder="Search" />
        <CommandList>
          <CommandEmpty>No page has that name.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem onSelect={onSelect}>Calendar</CommandItem>
            <CommandItem checked>Courses</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>,
  );
  const user = userEvent.setup({ pointerEventsCheck: 0 });
  return { user, onSelect, onOpenChange };
};

it("finds, chooses, and says when nothing is found", async () => {
  const { user, onSelect } = setup();
  expect(screen.getByRole("dialog", { name: "Go to a page" })).toBeTruthy();
  const input = screen.getByRole("combobox", { name: "Pages" });
  expect(document.activeElement).toBe(input);

  await user.type(input, "cal");
  expect(screen.getAllByRole("option")).toHaveLength(1);
  await user.keyboard("{Enter}");
  expect(onSelect).toHaveBeenCalledOnce();

  await user.type(input, "zzz");
  expect(screen.getByText("No page has that name.")).toBeTruthy();
});

it("closes with a tap beside it, also after typing", async () => {
  const { user, onOpenChange } = setup();
  await user.type(screen.getByRole("combobox"), "cal");
  await user.click(document.querySelector("[data-slot$=overlay]")!);
  expect(onOpenChange).toHaveBeenCalledWith(false);
});
