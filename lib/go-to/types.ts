/** What "Go to" can find besides the pages, which it knows by itself. */
export type FoundKind =
  "course" | "lesson" | "topic" | "material" | "date" | "person";

export type Findable = {
  kind: FoundKind;
  title: string;
  detail: string;
  /** What else a search looks through. */
  words?: string;
  /** The course it belongs to, for the drawing of its part. */
  code?: string;
  lab?: boolean;
  photo?: string;
  /** From another semester, so it comes after what the student needs now. */
  other?: boolean;
} & (
  | { href: string }
  /** Opens in a new tab of the browser. */
  | { url: string }
);

export type OwnCourse = {
  id: string;
  code: string;
  title: string;
  type: "theory" | "lab";
};

/** A class, test or exam of today, or of the next day that has any. */
export type ComingUp = {
  title: string;
  detail: string;
  href: string;
  code: string;
  /** In milliseconds. The browser leaves out what is over by then. */
  ends: number;
};

export type GoToIndex = {
  courses: OwnCourse[];
  next: ComingUp[];
  found: Findable[];
};
