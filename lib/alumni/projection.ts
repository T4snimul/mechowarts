// The flat world the map is drawn on, the usual one of web maps. The width of
// the world is 100,000 units, so one unit is about 400 m at home. Also used by
// scripts/map/build.mjs, so it can't import anything.
export const WORLD = 100_000;
/** Antarctica and the far north are left out. Nobody works there. */
const NORTH = 84;
const SOUTH = -57;

export const round = (degrees: number | string) =>
  Math.round(Number(degrees) * 100) / 100;

export const x = (lng: number) => ((lng + 180) / 360) * WORLD;
export function y(lat: number) {
  const angle = (Math.min(NORTH, Math.max(SOUTH, lat)) * Math.PI) / 180;
  const height = Math.log(Math.tan(Math.PI / 4 + angle / 2)) / (2 * Math.PI);
  return (0.5 - height) * WORLD;
}
export const TOP = y(NORTH);
export const BOTTOM = y(SOUTH);
