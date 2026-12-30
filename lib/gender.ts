export const GENDERS = ["male", "female"] as const;
export type Gender = (typeof GENDERS)[number];
export const genderNames: Record<Gender, string> = {
  male: "Male",
  female: "Female",
};
export const isGender = (value: unknown): value is Gender =>
  (GENDERS as readonly unknown[]).includes(value);

/** Where it is kept: a detail of the profile that nobody else can read. */
export const GENDER_FIELD = "gender";

/**
 * Students see the profile pictures of their own gender only. Until both are
 * known there is no picture, so nothing shows by mistake.
 */
export function photosFor(
  viewer: string | undefined,
  genders: ReadonlyMap<string, Gender>,
) {
  const own = viewer && genders.get(viewer);
  return <T>(roll: string, image: T) =>
    roll === viewer || (own && genders.get(roll) === own) ? image : null;
}
