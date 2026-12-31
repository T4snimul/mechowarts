import { getTableColumns, getTableName, is } from "drizzle-orm";
import { PgTable, type PgColumn } from "drizzle-orm/pg-core";
import { expect, it, vi } from "vitest";
import * as schema from "@/db/schema";
import { BY_LOGIN, ERASED, LATER, UNNAMED } from "./account-erase";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/notes/buyers", () => ({ tellOwnerGone: vi.fn() }));

const nameOf = (column: PgColumn) =>
  getTableName(column.table) + "." + column.name;

it("knows what to do with every column that says who a student is", () => {
  const known = [...ERASED, ...UNNAMED, ...LATER, ...BY_LOGIN].map(nameOf);
  expect(new Set(known).size).toBe(known.length);
  const found = Object.values(schema)
    .filter((table) => is(table, PgTable))
    .flatMap((table) => Object.values(getTableColumns(table)))
    .filter(
      (column) =>
        column.getSQLType() === "varchar(7)" || /user_id$/.test(column.name),
    )
    .map(nameOf);
  expect(known.toSorted()).toEqual(found.toSorted());
});
