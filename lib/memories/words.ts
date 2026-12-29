export const MEMORIES = "/dashboard/family/memories";
export const LONGEST_CAPTION = 140;
/** How many pictures one person can choose at a time. */
export const MOST_AT_ONCE = 40;
/** One picture on its way to the server. */
export const MOST_UPLOAD_BYTES = 3 * 1024 * 1024;
/** All series together, and one of them. 10 GB of storage is free in all. */
export const MOST_BYTES = 5 * 1024 * 1024 * 1024;
export const MOST_SERIES_BYTES = 500 * 1024 * 1024;
/** Sent with every new picture, so no other site can add one. */
export const UPLOAD_HEADER = "x-mechowarts-memories";

export type Memory = {
  id: string;
  small: string;
  large: string;
  /** A tiny copy, to show until the picture is there. */
  blur: string;
  width: number;
  height: number;
  caption: string;
  /** Like "2025-03-14". The class photo has no day. */
  takenOn: string | null;
  /** Who added it. */
  by: string | null;
  /** Whether this viewer may change or delete it. */
  mine: boolean;
};

/** Where the two pictures of a photo are in the storage. */
export const pictureKeys = (id: string) => ({
  small: `memories/${id}/small`,
  large: `memories/${id}/large`,
});

export const photosText = (count: number) =>
  count + (count === 1 ? " photo" : " photos");
export const albumHref = (code: string) => `${MEMORIES}?series=${code}`;

/** What a screen reader says about a picture. */
export const altText = (memory: Pick<Memory, "caption">, code: string) =>
  memory.caption || `A memory of ${code} Series`;

/** The day a photo was taken, from the text a camera hides in the file. */
export function hiddenDay(start: string, today: string) {
  for (const [, year, month, day] of start.matchAll(
    /(20\d\d):(0[1-9]|1[0-2]):(0[1-9]|[12]\d|3[01]) [0-2]\d:[0-5]\d/g,
  )) {
    const date = `${year}-${month}-${day}`;
    if (date <= today) return date;
  }
}

/** Pictures by the year they were taken, from the first day to the last. */
export function byYear<M extends Pick<Memory, "takenOn">>(pictures: M[]) {
  const years: { year: string | null; pictures: M[] }[] = [];
  for (const picture of pictures) {
    const year = picture.takenOn?.slice(0, 4) ?? null;
    const last = years.at(-1);
    if (last?.year === year) last.pictures.push(picture);
    else years.push({ year, pictures: [picture] });
  }
  return years;
}
