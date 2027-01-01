"use client";

import PersonAvatar from "@/components/schedule/teacher-avatar";
import {
  ResourceSection,
  useFold,
} from "@/components/schedule/resource-section";
import ListRow from "@/components/shared/list-row";
import type { NoteRow } from "@/lib/notes/data";
import { taka } from "@/lib/notes/words";
import { counted } from "@/lib/schedule/names";
import { AddNote } from "./note-form";

/** What students wrote about a course, below its slides and books. */
export default function CourseNotes({
  notes,
  course,
  href,
  paid,
}: {
  notes: NoteRow[];
  course: string;
  /** The page of the course, which every note adds its id to. */
  href: string;
  /** Whether paid notes are set up on this site. */
  paid: boolean;
}) {
  const fold = useFold("note");
  return (
    <ResourceSection
      kind="note"
      count={notes.length}
      fold={fold}
      add={
        <AddNote
          course={course}
          href={href}
          paid={paid}
          onShared={() => fold.onOpenChange(true)}
        />
      }
    >
      {notes.length ? (
        <ul className="border-line divide-line divide-y border-t">
          {notes.map((note) => {
            const state = stateOf(note);
            const by = note.mine ? "You" : note.owner.name;
            return (
              <ListRow
                key={note.id}
                href={href + "&note=" + note.id}
                picture={
                  <PersonAvatar
                    size="md"
                    name={note.owner.name}
                    photo={note.owner.image ?? undefined}
                  />
                }
                title={note.title}
                detail={[by, note.topics.join(", ")]
                  .filter(Boolean)
                  .join(" · ")}
                aside={
                  <>
                    <span className="block font-semibold">
                      {note.price === null ? "Free" : taka(note.price)}
                    </span>
                    {state && (
                      <span className="text-muted-foreground block">
                        {state}
                      </span>
                    )}
                  </>
                }
              />
            );
          })}
        </ul>
      ) : (
        <p className="text-muted-foreground text-sm">
          No notes yet. Be the first, a Google Drive link is enough.
        </p>
      )}
    </ResourceSection>
  );
}

const boughtText = {
  paid: "Bought",
  waiting: "Being checked",
  refused: "Not found",
};

/** What the student should know about a note before they open it. */
function stateOf(note: NoteRow) {
  if (note.mine) {
    if (note.state === "draft") return "Not published";
    if (note.waiting) return counted(note.waiting, "payment") + " to check";
    if (note.price === null) return null;
    return (
      note.sold + " sold" + (note.state === "archived" ? ", not on sale" : "")
    );
  }
  if (note.away && note.bought !== "paid") return "On hold";
  return note.bought && boughtText[note.bought];
}
