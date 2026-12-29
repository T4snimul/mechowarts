"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Edit } from "./edits";
import type { SemesterOption } from "./types";

/** What somebody planned for one semester and has not saved yet. */
export type Draft = {
  seriesCode: string;
  /** The page of the last change, to lead back to it. */
  href: string;
  edits: Edit[];
  /**
   * The edits up to this one are saved, and part of this version. They still
   * count until the page has that version, or they would vanish for a moment.
   */
  saved?: { version: number; last: string };
};

type Drafts = { drafts: Record<string, Draft> };

/**
 * One draft for each semester, for the whole dashboard, so it is still there
 * on another week, board or page. It stays until the tab closes.
 */
export const useDrafts = create<Drafts>()(
  persist(() => ({ drafts: {} }) as Drafts, {
    name: "mechowarts:schedule-draft",
    version: 1,
    storage: createJSONStorage(() => sessionStorage),
  }),
);

const NONE: Edit[] = [];

export function unsavedEdits(draft: Draft | undefined) {
  if (!draft?.saved) return draft?.edits ?? NONE;
  const { last } = draft.saved;
  return draft.edits.slice(draft.edits.findIndex(({ id }) => id === last) + 1);
}

/** The edits that a page with this version of the semester does not have. */
export const missingEdits = (draft: Draft | undefined, version: number) =>
  draft?.saved && version < draft.saved.version
    ? draft.edits
    : unsavedEdits(draft);

export const useUnsaved = (semesterId: string) =>
  useDrafts(({ drafts }) => unsavedEdits(drafts[semesterId]).length);

function change(
  semesterId: string,
  next: (draft: Draft | undefined) => Draft | undefined,
) {
  useDrafts.setState(({ drafts }) => {
    const { [semesterId]: old, ...others } = drafts;
    const draft = next(old);
    return {
      drafts: draft?.edits.length ? { ...others, [semesterId]: draft } : others,
    };
  });
}

export function addEdit(
  { id, seriesCode }: Pick<SemesterOption, "id" | "seriesCode">,
  edit: Edit,
  /** The last edit only went a part of the way to this one. */
  replacesLast = false,
) {
  change(id, (draft) => {
    const edits = draft?.edits ?? NONE;
    return {
      ...draft,
      seriesCode,
      href: location.pathname + location.search,
      edits: [...(replacesLast ? edits.slice(0, -1) : edits), edit],
    };
  });
}

/** Takes the last edit back, or the ones with these ids. */
export function undoEdits(semesterId: string, ids?: string[]) {
  change(semesterId, (draft) => {
    const last = unsavedEdits(draft).at(-1);
    const gone = ids ?? (last ? [last.id] : []);
    return (
      draft && {
        ...draft,
        edits: draft.edits.filter(({ id }) => !gone.includes(id)),
      }
    );
  });
}

export const discardEdits = (semesterId: string) =>
  change(semesterId, (draft) => {
    const unsaved = unsavedEdits(draft);
    return (
      draft && {
        ...draft,
        edits: draft.edits.filter((edit) => !unsaved.includes(edit)),
      }
    );
  });

export const markSaved = (semesterId: string, version: number, last: string) =>
  change(
    semesterId,
    (draft) => draft && { ...draft, saved: { version, last } },
  );

/** Forgets the edits that this version of the semester has. */
export function settle(semesterId: string, version: number) {
  change(semesterId, (draft) => {
    if (!draft?.saved || version < draft.saved.version) return draft;
    return { ...draft, edits: unsavedEdits(draft), saved: undefined };
  });
}
