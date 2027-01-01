// @vitest-environment jsdom
import { render, screen, cleanup } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { FoldProvider } from "@/components/shared/fold";
import { afterEach, expect, it } from "vitest";
import { LabSection, TheoryCards } from "./course-list";
const theory = {
  code: "EEE 2297",
  title: "Control Systems Engineering",
  teachers: [],
  facts: "EEE 2297 · 3 credits",
  href: "/dashboard/theories?course=EEE%202297",
};
const lab = {
  ...theory,
  code: "MTE 2206",
  title: "Mechanics of Machines Sessional",
  facts: "MTE 2206 · 1.5 credits",
  href: "/dashboard/sessionals?course=MTE%202206",
  when: "Tomorrow, 9:00 AM",
};
afterEach(cleanup);

it("folds each course group independently and keeps its links", async () => {
  const user = userEvent.setup();
  render(
    <FoldProvider>
      <TheoryCards courses={[theory]} />
      <LabSection
        courses={[lab]}
        next="Next lab tomorrow at 9:00 AM"
        summary="3 of 12 labs attended · 1 missed · 2 reports due"
        lesson={lab.href + "&lesson=a"}
      />
    </FoldProvider>,
  );
  const toggle = (name: string) => screen.getByRole("button", { name });
  const theoryButton = toggle("Theory");
  const labButton = toggle("Sessionals");
  const expanded = () =>
    [theoryButton, labButton].map((button) =>
      button.getAttribute("aria-expanded"),
    );
  expect(expanded()).toEqual(["true", "true"]);
  expect(screen.queryByRole("link", { name: /Sessionals/ })).toBeNull();
  for (const course of [theory, lab])
    expect(
      screen.getByRole("link", { name: course.title }).getAttribute("href"),
    ).toBe(course.href);
  expect(
    screen
      .getByRole("link", { name: "Make a report cover" })
      .getAttribute("href"),
  ).toBe("/dashboard/report-cover");
  expect(
    screen
      .getByRole("link", { name: "Watch the next lesson" })
      .getAttribute("href"),
  ).toBe(lab.href + "&lesson=a");
  theoryButton.focus();
  await user.keyboard("{Enter}");
  expect(expanded()).toEqual(["false", "true"]);
  await user.click(labButton);
  expect(expanded()).toEqual(["false", "false"]);
  expect(screen.getAllByText("1 course")).toHaveLength(2);
  await user.click(theoryButton);
  expect(expanded()).toEqual(["true", "false"]);
});
