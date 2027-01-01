"use client";

import type { ReactNode } from "react";
import Directory, { type DirectoryGroup } from "../directory";

type Member = {
  id: string;
  name: string;
  keywords: (string | null | undefined)[];
  person: ReactNode;
};

/** The staff in one list, by what they can help with. */
export default function StaffList({
  groups,
}: {
  groups: DirectoryGroup<Member>[];
}) {
  return (
    <Directory label="staff" placeholder="Search staff" groups={groups}>
      {(found) =>
        found.length > 0 && (
          <section aria-label="Staff" className="sheet py-2!">
            <ul className="divide-line divide-y">
              {found.map(({ id, person }) => (
                <li key={id} className="py-1">
                  {person}
                </li>
              ))}
            </ul>
          </section>
        )
      }
    </Directory>
  );
}
