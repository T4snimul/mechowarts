import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  addEdit,
  discardEdits,
  markSaved,
  missingEdits,
  settle,
  undoEdits,
  unsavedEdits,
  useDrafts,
} from "./draft";
import type { Edit } from "./edits";

const semester = { id: "semester", seriesCode: "24" };
const edit = (id: string): Edit => ({
  id,
  type: "removeTest",
  input: { id: "test-" + id },
});
const draft = () => useDrafts.getState().drafts.semester;
const ids = (edits: Edit[]) => edits.map(({ id }) => id).join("");

beforeEach(() => {
  vi.stubGlobal("location", { pathname: "/dashboard/schedule", search: "?a" });
  for (const id of "abc") addEdit(semester, edit(id));
});
afterEach(() => {
  useDrafts.setState({ drafts: {} });
  vi.unstubAllGlobals();
});

it("collects changes and takes them back one by one", () => {
  expect(draft()).toMatchObject({
    seriesCode: "24",
    href: "/dashboard/schedule?a",
  });
  expect(ids(unsavedEdits(draft()))).toBe("abc");
  undoEdits("semester");
  expect(ids(unsavedEdits(draft()))).toBe("ab");
  undoEdits("semester", ["a"]);
  expect(ids(unsavedEdits(draft()))).toBe("b");
  undoEdits("semester");
  expect(draft()).toBeUndefined();
});

it("keeps one change for something that moves step by step", () => {
  addEdit(semester, edit("d"), true);
  expect(ids(unsavedEdits(draft()))).toBe("abd");
});

it("shows what is saved until the page has it, and keeps later changes", () => {
  addEdit(semester, edit("d"));
  markSaved("semester", 6, "c");
  expect(ids(unsavedEdits(draft()))).toBe("d");
  // A page of before the save still needs all of them.
  expect(ids(missingEdits(draft(), 5))).toBe("abcd");
  expect(ids(missingEdits(draft(), 6))).toBe("d");
  settle("semester", 5);
  expect(draft()?.saved).toBeDefined();
  settle("semester", 6);
  expect(draft()?.saved).toBeUndefined();
  expect(ids(draft()!.edits)).toBe("d");
});

it("discards only what is not saved", () => {
  markSaved("semester", 6, "a");
  discardEdits("semester");
  expect(ids(draft()!.edits)).toBe("a");
  settle("semester", 6);
  expect(draft()).toBeUndefined();
});

it("keeps semesters apart", () => {
  addEdit({ id: "other", seriesCode: "23" }, edit("x"));
  discardEdits("semester");
  expect(Object.keys(useDrafts.getState().drafts)).toEqual(["other"]);
});
