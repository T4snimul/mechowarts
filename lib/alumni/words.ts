export const ALUMNI = "/dashboard/family/alumni";
/** Where the administrator marks a series as graduated. */
export const MARK_SERIES = "/dashboard/admin/roll-access#series";

export type Work = {
  company: string;
  job: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
};

export const jobLine = ({ job, company }: Pick<Work, "job" | "company">) =>
  job ? `${job} at ${company}` : company;
export const placeLine = ({ city, country }: Pick<Work, "city" | "country">) =>
  city === country ? city : `${city}, ${country}`;

/** A place with its region, so that two of the same name can be told apart. */
export const fullPlace = (place: {
  city: string;
  region: string;
  country: string;
}) =>
  [...new Set([place.city, place.region, place.country])]
    .filter(Boolean)
    .join(", ");
