// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import WarmLink from "./warm-link";

vi.mock("next/link", () => ({
  default: ({
    prefetch,
    ...props
  }: React.ComponentProps<"a"> & { prefetch: boolean | null }) => (
    <a data-prefetch={String(prefetch)} {...props} />
  ),
}));
beforeEach(() => void vi.useFakeTimers());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});
const link = () => screen.getByRole("link");
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

it("loads a page once the pointer rests on its link", () => {
  render(<WarmLink href="/dashboard">Today</WarmLink>);
  fireEvent.pointerEnter(link(), { pointerType: "mouse" });
  wait(30);
  // It only passed over.
  fireEvent.pointerLeave(link());
  wait(100);
  expect(link().dataset.prefetch).toBe("false");

  fireEvent.pointerEnter(link(), { pointerType: "mouse" });
  wait(60);
  expect(link().dataset.prefetch).toBe("true");
  fireEvent.pointerLeave(link());
  expect(link().dataset.prefetch).toBe("false");
});

it("does not wait for a finger or for the keyboard", () => {
  render(<WarmLink href="/dashboard">Today</WarmLink>);
  fireEvent.pointerEnter(link(), { pointerType: "touch" });
  expect(link().dataset.prefetch).toBe("true");
  fireEvent.pointerLeave(link());
  fireEvent.focus(link());
  expect(link().dataset.prefetch).toBe("true");
});

it("asks for nothing in a long list until somebody points at a row", () => {
  render(
    <WarmLink cold href="/dashboard">
      Today
    </WarmLink>,
  );
  expect(link().dataset.prefetch).toBe("false");
  fireEvent.focus(link());
  expect(link().dataset.prefetch).toBe("null");
  fireEvent.blur(link());
  expect(link().dataset.prefetch).toBe("false");
});
