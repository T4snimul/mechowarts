// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { lessonsOf } from "@/lib/lessons/lessons";
import AgainRows from "./again-rows";

afterEach(cleanup);

it("shows at most three lessons that came back", () => {
  const some = (count: number) => lessonsOf("MTE 2205").slice(0, count);
  const { rerender, container } = render(
    <AgainRows lessons={[]} href="/course?a=1" />,
  );
  expect(container.childNodes).toHaveLength(0);
  rerender(<AgainRows lessons={some(3)} href="/course?a=1" />);
  const links = screen.getAllByRole("link");
  expect(links).toHaveLength(3);
  expect(links[0].getAttribute("href")).toBe(
    "/course?a=1&lesson=measurement-system&again=1",
  );
  expect(within(links[0]).getByText("1 min")).toBeTruthy();
  // What tells a lesson from other rows.
  expect(container.querySelectorAll("a .lucide-play")).toHaveLength(3);
  expect(screen.queryByText(/more after these/)).toBeNull();
  rerender(<AgainRows lessons={some(5)} href="/course?a=1" />);
  expect(screen.getAllByRole("link")).toHaveLength(3);
  expect(screen.getByText("2 more after these")).toBeTruthy();
});
