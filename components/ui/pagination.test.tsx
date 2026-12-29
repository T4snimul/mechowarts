// @vitest-environment jsdom
import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./pagination";

afterEach(cleanup);

it("marks the open page and turns off a way that leads nowhere", () => {
  render(
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="?page=1" isActive>
            1
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="?page=2" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>,
  );
  const link = (name: string) => screen.getByRole("link", { name });
  expect(link("1").getAttribute("aria-current")).toBe("page");
  expect(link("Next page").getAttribute("href")).toContain("page=2");
  expect(link("Previous page").getAttribute("aria-disabled")).toBe("true");
  expect(link("Previous page").hasAttribute("href")).toBe(false);
});
