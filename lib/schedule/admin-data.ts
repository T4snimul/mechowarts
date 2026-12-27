import "server-only";

import { and, asc, eq, inArray, notExists } from "drizzle-orm";

import { getScheduleDb } from "@/db";
import {
  championships,
  memories,
  rollAccounts,
  semesters,
  series,
  seriesRepresentatives,
  studentPlacements,
  studentRoles,
} from "@/db/schema";

import type { Half } from "./groups";
import type { Placement, RoleAssignment } from "./types";

export async function getRoleAssignments(
  seriesCodes: string[],
): Promise<RoleAssignment[]> {
  return getScheduleDb()
    .select({
      roll: studentRoles.roll,
      seriesCode: studentRoles.seriesCode,
      role: studentRoles.role,
    })
    .from(studentRoles)
    .where(inArray(studentRoles.seriesCode, seriesCodes))
    .orderBy(
      asc(studentRoles.seriesCode),
      asc(studentRoles.role),
      asc(studentRoles.roll),
    );
}

/** The students who study with another series or half than their roll says. */
export async function getPlacements(): Promise<Placement[]> {
  const rows = await getScheduleDb()
    .select({
      roll: studentPlacements.roll,
      seriesCode: studentPlacements.seriesCode,
      labGroup: studentPlacements.labGroup,
    })
    .from(studentPlacements);
  return rows.map((row) => ({ ...row, labGroup: row.labGroup as Half }));
}

/** Finds the series somebody studies with, or graduated with. */
export async function seriesOfStudents() {
  const placed = new Map(
    (await getPlacements()).map((row) => [row.roll, row.seriesCode]),
  );
  return (roll: string) => placed.get(roll) ?? roll.slice(0, 2);
}

/** The semester that each series is in now, such as "2-2". */
export async function getCurrentLevels() {
  const rows = await getScheduleDb()
    .select({ code: semesters.seriesCode, level: semesters.level })
    .from(semesters)
    .where(eq(semesters.state, "active"));
  return Object.fromEntries(rows.map(({ code, level }) => [code, level]));
}

/** Series with nothing in them. Only these can be deleted. */
export async function getEmptySeries() {
  const db = getScheduleDb();
  const rows = await db
    .select({ code: series.code })
    .from(series)
    .where(
      and(
        ...[
          semesters,
          rollAccounts,
          studentRoles,
          studentPlacements,
          seriesRepresentatives,
          championships,
          memories,
        ].map((table) =>
          notExists(
            db
              .select({ code: table.seriesCode })
              .from(table)
              .where(eq(table.seriesCode, series.code)),
          ),
        ),
      ),
    );
  return rows.map(({ code }) => code);
}
