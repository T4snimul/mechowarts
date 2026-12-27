// Makes the two files behind the Alumni map:
//   public/map/world.json  the shapes that are drawn
//   data/places.json       the cities a graduate can choose
//
// They only change when their sources do, so nobody has to run this often.
// Put these in one folder first:
//   Natural Earth, 10m, as GeoJSON (public domain, naturalearthdata.com):
//     ne_10m_admin_0_countries, ne_10m_admin_1_states_provinces,
//     ne_10m_rivers_lake_centerlines
//   GeoNames (CC BY 4.0, download.geonames.org/export/dump):
//     cities15000.txt, admin1CodesASCII.txt, countryInfo.txt
// and `npm i topojson-server topojson-simplify topojson-client` in there too.
//   node scripts/map/build.mjs <folder>
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { round, x, y } from "../../lib/alumni/projection.ts";
import { EXTRA, RENAMED } from "./bangladesh.mjs";

const folder = resolve(process.argv[2] ?? ".") + "/";
const need = createRequire(folder);
const { topology } = need("topojson-server");
const { presimplify, simplify, planarTriangleArea } = need("topojson-simplify");
const { feature, merge, mesh } = need("topojson-client");
const save = (name, data) => {
  const text = JSON.stringify(data) + "\n";
  writeFileSync(new URL("../../" + name, import.meta.url), text);
  console.log(name, Math.round(text.length / 1024) + " KB");
};

/* ───────────────────────────── The shapes ───────────────────────────── */

const read = (name) =>
  JSON.parse(readFileSync(`${folder}ne_10m_${name}.geojson`, "utf8")).features;
const project = ([lng, lat]) => [x(lng), y(lat)];
const walk = (c) => (typeof c[0] === "number" ? project(c) : c.map(walk));
const flat = ({ geometry, properties }) => ({
  type: "Feature",
  id: properties.ADM0_A3,
  properties: {},
  geometry: { type: geometry.type, coordinates: walk(geometry.coordinates) },
});
const collection = (features) => ({ type: "FeatureCollection", features });

// Bangladesh keeps its detail, its neighbours some, the rest only its shape.
const [west, north] = project([86, 28]);
const [east, south] = project([95, 19]);
const detail = ([a, b, c]) => {
  const [px, py] = [0, 1].map((i) => (a[i] + b[i] + c[i]) / 3);
  return px > west && px < east && py > north && py < south ? 70 : 1;
};
const area = (ring) =>
  Math.abs(
    ring.reduce((sum, [px, py], i) => {
      const [qx, qy] = ring[(i + 1) % ring.length];
      return sum + px * qy - qx * py;
    }, 0) / 2,
  );
const simpler = (topo, least, weight = planarTriangleArea) =>
  simplify(presimplify(topo, weight), least);

/** Lines as one short SVG path, in whole units and steps from the last point. */
function path(lines, closed) {
  let text = "";
  for (const line of lines) {
    let [px, py] = line[0].map(Math.round);
    let part = "";
    for (const point of closed ? line.slice(1, -1) : line.slice(1)) {
      const [qx, qy] = point.map(Math.round);
      if (qx === px && qy === py) continue;
      const step = [qx - px, qy - py];
      part += step.map((n) => (n < 0 ? "" : " ") + n).join("");
      [px, py] = [qx, qy];
    }
    if (part.split(/[ -]/).length > (closed ? 4 : 2))
      text += `M${line[0].map(Math.round).join(" ")}l${part.trim()}${closed ? "z" : ""}`;
  }
  return text;
}

const countries = simpler(
  topology(
    {
      all: collection(
        read("admin_0_countries")
          .filter(({ properties }) => properties.ADM0_A3 !== "ATA")
          .map(flat),
      ),
    },
    1e7,
  ),
  1000,
  (t) => planarTriangleArea(t) * detail(t),
);
const { all } = countries.objects;
const rings = (polygons) =>
  polygons
    .flat()
    // The smallest islands would only be specks.
    .filter((r) => area(r) > (detail([r[0], r[0], r[0]]) > 1 ? 40 : 1200));
const home = feature(
  countries,
  all.geometries.find(({ id }) => id === "BGD"),
).geometry;

const divisions = simpler(
  topology(
    {
      all: collection(
        read("admin_1_states_provinces")
          .filter(({ properties }) => properties.adm0_a3 === "BGD")
          .map(flat),
      ),
    },
    1e7,
  ),
  6,
);

const near = ([lng, lat]) =>
  lng > 87.6 && lng < 92.9 && lat > 20.4 && lat < 26.8;
const rivers = read("rivers_lake_centerlines").flatMap(({ geometry }) => {
  if (!geometry) return [];
  const lines =
    geometry.type === "LineString"
      ? [geometry.coordinates]
      : geometry.coordinates;
  const kept = [];
  for (const line of lines) {
    let part = [];
    for (const point of [...line, [0, 0]])
      if (near(point)) part.push(point);
      else {
        if (part.length > 1) kept.push(part);
        part = [];
      }
  }
  if (!kept.length) return [];
  return [
    flat({
      properties: {},
      geometry: { type: "MultiLineString", coordinates: kept },
    }),
  ];
});
const water = simpler(topology({ all: collection(rivers) }, 1e7), 3);

save("public/map/world.json", {
  land: path(rings(merge(countries, all.geometries).coordinates), true),
  borders: path(mesh(countries, all, (a, b) => a !== b).coordinates),
  home: path(
    rings(home.type === "Polygon" ? [home.coordinates] : home.coordinates),
    true,
  ),
  divisions: path(
    mesh(divisions, divisions.objects.all, (a, b) => a !== b).coordinates,
  ),
  rivers: path(mesh(water, water.objects.all).coordinates),
});

/* ───────────────────────────── The cities ───────────────────────────── */

const table = (name) =>
  readFileSync(folder + name, "utf8")
    .split("\n")
    .filter((line) => line && !line.startsWith("#"))
    .map((line) => line.split("\t"));
const plain = (text) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").replaceAll("’", "'");
const countryNames = Object.fromEntries(
  table("countryInfo.txt").map((row) => [row[0], row[4]]),
);
const regions = Object.fromEntries(
  table("admin1CodesASCII.txt").map(([code, name]) => [
    code,
    name.replace(/ (Division|Province|Governorate|Prefecture)$/, ""),
  ]),
);
Object.assign(regions, { "BD.84": "Chattogram", "BD.85": "Barishal" });

const cities = table("cities15000.txt")
  .map((row) => {
    const country = row[8];
    const old = country === "BD" ? plain(row[1]) : row[1];
    const name = (country === "BD" && RENAMED[old]) || old;
    return {
      country,
      name,
      // What it was called before finds it too.
      also: name === old ? "" : old,
      region: regions[country + "." + row[10]] ?? "",
      lat: round(row[4]),
      lng: round(row[5]),
      people: Number(row[14]),
    };
  })
  .filter(({ name }) => name);
for (const [name, region, lat, lng, also = ""] of EXTRA)
  cities.push({ country: "BD", name, also, region, lat, lng, people: 0 });
// The search takes the first ones that fit, so home and the big ones lead.
const first = ({ country }) => (country === "BD" ? 0 : 1);
cities.sort((a, b) => first(a) - first(b) || b.people - a.people);
const used = new Set(cities.map(({ country }) => country));
save("data/places.json", {
  countries: Object.fromEntries(
    Object.entries(countryNames).filter(([code]) => used.has(code)),
  ),
  // One string is much quicker to check and to load than 34,000 small lists.
  places: cities
    .map((c) =>
      [c.name, c.region, c.country, c.lat, c.lng, c.also].join("\t").trimEnd(),
    )
    .join("\n"),
});
