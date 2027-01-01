/** More than this is a list to read, not a short way. */
const MOST = 4;

/** Something that was opened from "Go to". */
export type Recent = {
  title: string;
  detail: string;
  /** A place in the app, or a file that opens in a new tab. */
  to: string;
  kind: string;
  code?: string;
  lab?: boolean;
};

const isRecent = (value: unknown): value is Recent => {
  const one = value as Recent | null;
  return (
    typeof one?.title === "string" &&
    typeof one.detail === "string" &&
    typeof one.kind === "string" &&
    typeof one.to === "string" &&
    /^(\/dashboard|https?:\/\/)/.test(one.to) &&
    (one.code === undefined || typeof one.code === "string")
  );
};

const key = (who: string) => "go-to-" + who;

/** What this student opened last. It never leaves the device. */
export function readRecent(who: string): Recent[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key(who)) ?? "[]");
    return Array.isArray(saved) ? saved.filter(isRecent).slice(0, MOST) : [];
  } catch {
    return [];
  }
}

export function addRecent(who: string, opened: Recent) {
  const others = readRecent(who).filter(({ to }) => to !== opened.to);
  try {
    localStorage.setItem(
      key(who),
      JSON.stringify([opened, ...others].slice(0, MOST)),
    );
  } catch {
    // Private windows can refuse. Everything else still works.
  }
}

/** For shared computers. */
export function clearRecent(who: string) {
  try {
    localStorage.removeItem(key(who));
  } catch {
    // Nothing was saved either.
  }
}
