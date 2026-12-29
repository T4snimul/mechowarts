"use client";

import { useEffect, useMemo, useState } from "react";

import { ActionError } from "@/lib/schedule/checks";
import { chronologicalTests } from "@/lib/schedule/class-tests";
import {
  addEdit,
  discardEdits,
  missingEdits,
  settle,
  unsavedEdits,
  useDrafts,
} from "@/lib/schedule/draft";
import {
  applyEdit,
  applyEdits,
  isSameSchedule,
  type Edit,
  type EditInput,
  type EditType,
} from "@/lib/schedule/edits";
import type { SemesterData } from "@/lib/schedule/types";
import type { ActionErrorState } from "./use-schedule-action";

/** A semester with what this editor planned in it and has not saved yet. */
export function useScheduleDraft<T extends SemesterData | null>(saved: T) {
  const id = saved?.semester.id ?? "";
  const version = saved?.semester.version ?? 0;
  const draft = useDrafts(({ drafts }) => drafts[id]);
  const { data, problems } = useMemo(() => {
    if (!saved) return { data: null, problems: [] };
    const { data, problems } = applyEdits(saved, missingEdits(draft, version));
    if (data === saved) return { data, problems };
    return {
      data: { ...data, classTests: chronologicalTests(data) },
      problems,
    };
  }, [saved, draft, version]);
  const unsaved = useMemo(() => unsavedEdits(draft), [draft]);

  // Everything is back as it was, so there is nothing to save.
  const nothing = useMemo(
    () =>
      !!saved &&
      !!data &&
      unsaved.length > 0 &&
      !problems.length &&
      isSameSchedule(saved, data),
    [saved, data, unsaved, problems],
  );
  const arrived = !!draft?.saved && version >= draft.saved.version;
  useEffect(() => {
    if (arrived) settle(id, version);
    else if (nothing) discardEdits(id);
  }, [arrived, nothing, id, version]);

  return {
    data: data as T,
    /** The edits to save, unless they change nothing. */
    unsaved: nothing ? [] : unsaved,
    problems,
    /** The version that the edits to save come after. */
    version: Math.max(version, draft?.saved?.version ?? 0),
  };
}

/**
 * Changes the draft of a semester. Nothing is sent: `SaveBar` does that. What
 * is wrong with a change is said at once, by the rules the server has too.
 */
export function useScheduleEdit(
  /** The semester as it is shown, with the draft in it. */
  data: SemesterData,
  /** What was tried, like the fields of a form. An error goes once it changes. */
  tried: unknown = data,
) {
  const [failure, setFailure] = useState<
    (ActionErrorState & { tried: unknown }) | null
  >(null);
  const setError = (error: ActionErrorState | null) =>
    setFailure(error && { ...error, tried });

  function run<T extends EditType>(
    type: T,
    input: EditInput<T>,
    onSuccess?: () => void,
    replacesLast?: (last: Edit | undefined) => boolean,
  ) {
    setError(null);
    const edit = { id: crypto.randomUUID(), type, input } as Edit;
    try {
      if (applyEdit(data, edit) !== data) {
        const { semester } = data;
        const last = unsavedEdits(useDrafts.getState().drafts[semester.id]).at(
          -1,
        );
        addEdit(semester, edit, !!last && replacesLast?.(last));
      }
    } catch (error) {
      if (!(error instanceof ActionError)) throw error;
      setError({ message: error.message });
      return false;
    }
    onSuccess?.();
    return true;
  }

  return { error: failure?.tried === tried ? failure : null, setError, run };
}
