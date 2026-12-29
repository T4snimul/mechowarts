// @vitest-environment jsdom
import { useState } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import SearchChoice from "./search-choice";

afterEach(cleanup);

const people = [
  { value: "a", words: "Anika Rahman Physics", label: "Anika" },
  { value: "b", words: "Rafid Hasan Physics", label: "Rafid" },
  { value: "c", words: "Zubayer Alam Chemistry", label: "Zubayer" },
];

function Form({ onSubmit }: { onSubmit: () => void }) {
  const [value, setValue] = useState("b");
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <label htmlFor="person">Person</label>
      <SearchChoice
        id="person"
        search="Search people"
        options={people}
        none="Nobody"
        empty="No matching people"
        value={value}
        onChange={setValue}
      >
        {people.find((one) => one.value === value)?.label ?? "Nobody"}
      </SearchChoice>
    </form>
  );
}

it("is worked with the keyboard and never sends the form", async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn();
  render(<Form onSubmit={onSubmit} />);
  const button = screen.getByLabelText("Person");
  await user.click(button);
  // It starts at the one that is chosen.
  screen.getByRole("option", { name: /^Rafid/, selected: true });
  await user.keyboard("{ArrowDown}{Enter}");
  expect(button.textContent).toBe("Zubayer");
  expect(screen.queryByRole("listbox")).toBeNull();
  expect(document.activeElement).toBe(button);
  expect(onSubmit).not.toHaveBeenCalled();
});

it("finds somebody by any of their words, and starts empty the next time", async () => {
  const user = userEvent.setup();
  render(<Form onSubmit={vi.fn()} />);
  const button = screen.getByLabelText("Person");
  const names = () =>
    screen.queryAllByRole("option").map((option) => option.textContent);
  await user.click(button);
  await user.keyboard("PHYS ani");
  expect(names()).toEqual(["Anika"]);
  screen.getByRole("option", { name: "Anika", selected: true });
  await user.keyboard("zz");
  expect(names()).toEqual([]);
  screen.getByText("No matching people");
  await user.keyboard("{Enter}{Escape}");
  expect(button.textContent).toBe("Rafid");

  await user.click(button);
  expect(names()).toHaveLength(4);
  await user.click(screen.getByRole("option", { name: "Nobody" }));
  expect(button.textContent).toBe("Nobody");
});
