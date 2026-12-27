import "server-only";
import data from "@/data/places.json";

export type Place = {
  /** Names one place, also when two have the same name. */
  key: string;
  city: string;
  region: string;
  country: string;
  lat: number;
  lng: number;
};
type Row = Place & { names: string[]; words: string };

const plain = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

let read: Row[] | undefined;
/** Every city with more than 15,000 people. Home comes first, then the big ones. */
function rows() {
  read ??= data.places.split("\n").map((line) => {
    const [city, region, code, lat, lng, also = ""] = line.split("\t");
    const country = data.countries[code as keyof typeof data.countries];
    const names = [city, also].filter(Boolean).map(plain);
    return {
      key: line,
      city,
      region,
      country,
      lat: Number(lat),
      lng: Number(lng),
      names,
      words: " " + [...names, plain(region), plain(country)].join(" "),
    };
  });
  return read;
}

const place = ({ key, city, region, country, lat, lng }: Row): Place => ({
  key,
  city,
  region,
  country,
  lat,
  lng,
});

/** The places that fit what somebody typed so far, the likely ones first. */
export function searchPlaces(typed: string, most = 8) {
  const text = plain(typed).slice(0, 60);
  if (text.length < 2) return [];
  const words = text.split(" ");
  const found: Row[][] = [[], [], []];
  for (const row of rows()) {
    if (row.names.includes(text)) found[0].push(row);
    else if (row.names.some((name) => name.startsWith(text)))
      found[1].push(row);
    // "austin texas" and "york" find theirs too.
    else if (
      words.every((word) => row.words.includes(" " + word)) &&
      words.some((word) =>
        row.names.some((name) => (" " + name).includes(" " + word)),
      )
    )
      found[2].push(row);
  }
  return found.flat().slice(0, most).map(place);
}

export function findPlace(key: string) {
  const row = rows().find((row) => row.key === key);
  return row && place(row);
}
