import { unsavedEdits, useDrafts } from "@/lib/schedule/draft";

/** What was changed in a semester and waits for the save button. */
export const plannedEdits = (semesterId = "semester") =>
  unsavedEdits(useDrafts.getState().drafts[semesterId]);

export const lastEdit = () => plannedEdits().at(-1);

export const forgetEdits = () => useDrafts.setState({ drafts: {} });
