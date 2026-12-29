// @vitest-environment jsdom
import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";

afterEach(cleanup);

it("names the table and says what each heading is for", () => {
  render(
    <Table>
      <TableCaption>Marks</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Course</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">Control systems</TableHead>
          <TableCell>18</TableCell>
        </TableRow>
      </TableBody>
    </Table>,
  );
  expect(screen.getByRole("table", { name: "Marks" })).toBeTruthy();
  expect(screen.getByRole("columnheader", { name: "Course" })).toBeTruthy();
  expect(
    screen.getByRole("rowheader", { name: "Control systems" }),
  ).toBeTruthy();
});
