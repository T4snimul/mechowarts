"use client";

import { useState, type ReactNode } from "react";
import Block from "@/components/shared/block";
import { Button } from "@/components/ui/button";
import { counted } from "@/lib/schedule/names";
import Directory, { type DirectoryGroup } from "../directory";

type Member = {
  id: string;
  name: string;
  keywords: (string | null | undefined)[];
  /** They teach the student now, so they have a card on top. */
  own?: boolean;
  /** Their card, or their row. */
  person: ReactNode;
};

/** So many cards show at first. */
const SHOWN = 6;

/** The teachers of the student as cards, then the department as a list. */
export default function TeacherList({
  groups,
}: {
  groups: DirectoryGroup<Member>[];
}) {
  const [all, setAll] = useState(false);
  return (
    <Directory label="teachers" placeholder="Search teachers" groups={groups}>
      {(found) => {
        const own = found.filter(({ own }) => own);
        const rest = [
          ...new Map(
            found.flatMap((one) => (one.own ? [] : [[one.id, one] as const])),
          ).values(),
        ];
        const shown = all ? own : own.slice(0, SHOWN);
        const more = own.length - shown.length;
        return (
          <>
            {own.length > 0 && (
              <section aria-label="Your teachers" className="grid gap-4.5">
                <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-4.5">
                  {shown.map(({ id, person }) => (
                    <li key={id} className="min-w-0">
                      {person}
                    </li>
                  ))}
                </ul>
                {more > 0 && (
                  <Button
                    variant="outline"
                    className="w-fit"
                    onClick={() => setAll(true)}
                  >
                    Show your other {counted(more, "teacher")}
                  </Button>
                )}
              </section>
            )}
            {rest.length > 0 && (
              <Block title="The department" aside={rest.length}>
                <ul className="divide-line divide-y">
                  {rest.map(({ id, person }) => (
                    <li key={id}>{person}</li>
                  ))}
                </ul>
              </Block>
            )}
          </>
        );
      }}
    </Directory>
  );
}
