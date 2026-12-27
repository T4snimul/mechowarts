import { expect, it, vi } from "vitest";
import { findPlace, searchPlaces } from "./places";
import { fullPlace, jobLine, placeLine } from "./words";

vi.mock("server-only", () => ({}));
const names = (typed: string) => searchPlaces(typed).map(fullPlace);

it("finds a city from its first letters, home and the big ones first", () => {
  expect(names("dha")[0]).toBe("Dhaka, Bangladesh");
  expect(names("munich")[0]).toBe("Munich, Bavaria, Germany");
  expect(names("d")).toEqual([]);
  expect(names("no such place")).toEqual([]);
  expect(searchPlaces("a b").length).toBeLessThanOrEqual(8);
});

it("knows old names, other spellings and the small towns with big plants", () => {
  expect(names("comilla")[0]).toBe("Cumilla, Chattogram, Bangladesh");
  expect(names("jessore")[0]).toBe("Jashore, Khulna, Bangladesh");
  expect(names("zurich")[0]).toMatch(/^Zürich/);
  for (const town of ["Rooppur", "Matarbari", "Bhaluka", "Mongla"])
    expect(names(town)[0], town).toContain(town);
});

it("tells cities of one name apart", () => {
  expect(names("austin texas")[0]).toBe("Austin, Texas, United States");
  const [first, second] = searchPlaces("shibganj");
  expect(first.key).not.toBe(second.key);
  expect(findPlace(second.key)).toEqual(second);
  expect(findPlace("Dhaka")).toBeUndefined();
});

it("has a place for all 64 districts", () => {
  const districts =
    "Bagerhat Bandarban Barguna Barishal Bhola Bogura Brahmanbaria Chandpur Chapainawabganj Chattogram Chuadanga Cox's_Bazar Cumilla Dhaka Dinajpur Faridpur Feni Gaibandha Gazipur Gopalganj Habiganj Jamalpur Jashore Jhalokati Jhenaidah Joypurhat Khagrachhari Khulna Kishoreganj Kurigram Kushtia Lakshmipur Lalmonirhat Madaripur Magura Manikganj Meherpur Moulvibazar Munshiganj Mymensingh Naogaon Narail Narayanganj Narsingdi Natore Netrokona Nilphamari Noakhali Pabna Panchagarh Patuakhali Pirojpur Rajbari Rajshahi Rangamati Rangpur Satkhira Shariatpur Sherpur Sirajganj Sunamganj Sylhet Tangail Thakurgaon"
      .split(" ")
      .map((name) => name.replace("_", " "));
  expect(districts).toHaveLength(64);
  for (const district of districts)
    expect(
      searchPlaces(district).some(
        ({ city, country }) => city === district && country === "Bangladesh",
      ),
      district,
    ).toBe(true);
});

it("says a workplace in one line", () => {
  expect(jobLine({ job: "Lecturer", company: "RUET" })).toBe(
    "Lecturer at RUET",
  );
  expect(jobLine({ job: "", company: "RUET" })).toBe("RUET");
  expect(placeLine({ city: "Singapore", country: "Singapore" })).toBe(
    "Singapore",
  );
});
