"use client";

import { Fragment, useRef, useState, type ReactNode } from "react";
import {
  BloodGroup,
  OpenProfile,
  ProfilePanel,
  sharedParts,
  type Profile,
  type SharedField,
} from "@/components/people/profile-card";
import TeacherAvatar from "@/components/schedule/teacher-avatar";
import { Sheet } from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { BadgeId } from "@/lib/badges/list";
import Directory, { type DirectoryGroup, type Facet } from "../directory";

export type Student = {
  /** The roll. */
  id: string;
  name: string;
  image: string | null;
  keywords: (string | null | undefined)[];
  facets: Record<string, string[]>;
  /** Left out when they share nothing. */
  fields?: SharedField[];
  town?: string;
  level?: number;
  badges?: BadgeId[];
  /** The buttons of their profile, and the small ones of their row. */
  buttons: ReactNode;
  tools: ReactNode;
};

const facets: [Facet, ...Facet[]] = [
  { key: "series", label: "Series", all: "Every series" },
  { key: "blood", label: "Blood group", all: "Any blood group" },
  { key: "hometown", label: "Hometown", all: "Any hometown" },
  { key: "studied", label: "Studied in", all: "Studied anywhere" },
  { key: "friends", label: "Friends", all: "Friends or not" },
];

/** From here on, the open profile has room beside the table. */
const WIDE = "(min-width: 72rem)";

const profileOf = (student: Student): Profile => ({
  name: student.name,
  photo: student.image,
  detail:
    student.id +
    (student.level === undefined ? "" : `, level ${student.level}`),
  badges: student.badges,
  empty: "No other details shared yet.",
  ...sharedParts(student.fields ?? []),
  children: student.buttons,
});

/** Students in a table, with the open one beside it or in a side panel. */
export default function StudentList({
  groups,
}: {
  groups: DirectoryGroup<Student>[];
}) {
  return (
    <Directory
      label="students"
      missing="Maybe they don’t share their profile. You can still find them in Chat."
      placeholder="Name, roll or school"
      orders={["Name, A to Z", "Roll number"]}
      orderBy="id"
      facets={facets}
      groups={groups}
    >
      {(found) => found.length > 0 && <TableAndProfile found={found} />}
    </Directory>
  );
}

function TableAndProfile({ found }: { found: Student[] }) {
  const [chosen, setChosen] = useState("");
  const [panel, setPanel] = useState(false);
  const pressed = useRef<HTMLButtonElement>(null);
  // A search can hide the one that was open.
  const open = found.find(({ id }) => id === chosen) ?? found[0];
  const seriesOf = ({ id }: Student) => id.slice(0, 2);
  const several = new Set(found.map(seriesOf)).size > 1;
  return (
    <div className="rail">
      <div className="sheet">
        <Table className="text-base">
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="max-md:hidden">From</TableHead>
              <TableHead>Blood</TableHead>
              <TableHead className="max-sm:hidden">Level</TableHead>
              <TableHead className="max-sm:hidden">
                <span className="sr-only">Write or challenge</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {found.map((student, i) => {
              const { id, name, image, town, level, tools } = student;
              const blood = student.fields?.find(
                ({ key }) => key === "bloodGroup",
              )?.value;
              const first =
                several && (!i || seriesOf(found[i - 1]) !== seriesOf(student));
              return (
                <Fragment key={id}>
                  {first && (
                    <TableRow className="hover:bg-transparent">
                      <TableHead colSpan={5} scope="rowgroup" className="h-10">
                        {seriesOf(student)} Series
                      </TableHead>
                    </TableRow>
                  )}
                  <TableRow
                    data-guide="person"
                    data-state={student === open ? "selected" : undefined}
                    // Nothing is open beside it on a small screen.
                    className="relative max-[72rem]:data-[state=selected]:bg-transparent"
                  >
                    <TableCell>
                      <span className="flex items-center gap-3">
                        <TeacherAvatar
                          size="md"
                          name={name}
                          photo={image ?? undefined}
                        />
                        <span className="min-w-0 wrap-anywhere">
                          <button
                            type="button"
                            aria-pressed={student === open}
                            onClick={(event) => {
                              pressed.current = event.currentTarget;
                              setChosen(id);
                              if (!window.matchMedia(WIDE).matches)
                                setPanel(true);
                            }}
                            className="text-ink focus-visible:after:outline-ring text-left font-semibold after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2"
                          >
                            {name}
                          </button>
                          <span className="text-muted-foreground block text-sm">
                            {id}
                          </span>
                        </span>
                      </span>
                    </TableCell>
                    <TableCell className="max-md:hidden">{town}</TableCell>
                    <TableCell>
                      {blood && <BloodGroup group={blood} />}
                    </TableCell>
                    <TableCell className="max-sm:hidden">{level}</TableCell>
                    <TableCell className="py-1 max-sm:hidden">
                      <span className="relative z-10 flex justify-end gap-1">
                        {tools}
                      </span>
                    </TableCell>
                  </TableRow>
                </Fragment>
              );
            })}
          </TableBody>
        </Table>
      </div>
      <aside
        aria-label="Open profile"
        className="border-line bg-sheet sticky top-0 overflow-hidden rounded-xl border max-[72rem]:hidden"
      >
        <OpenProfile key={open.id} {...profileOf(open)} />
      </aside>
      <Sheet open={panel} onOpenChange={setPanel}>
        <ProfilePanel
          {...profileOf(open)}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            pressed.current?.focus();
          }}
        />
      </Sheet>
    </div>
  );
}
