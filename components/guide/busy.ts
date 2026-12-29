/** Something has the student's attention, so nothing may open by itself. */
export const busy = () =>
  document.hidden ||
  !!document.activeElement?.matches("input, textarea") ||
  !!document.querySelector(
    '[role="dialog"], [role="alertdialog"], [role="listbox"], [aria-label="Loading page"]',
  );
