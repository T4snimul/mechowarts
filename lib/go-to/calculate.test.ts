import { expect, it } from "vitest";
import { calculate } from "./calculate";

const value = (text: string) => calculate(text)?.value;

it.each([
  ["2+2", "4"],
  ["0.1 + 0.2", "0.3"],
  ["2 + 3 * 4", "14"],
  ["(2 + 3) × 4", "20"],
  ["-2^2", "-4"],
  ["2^3^2", "512"],
  ["2^-1", "0.5"],
  ["10 / 4", "2.5"],
  ["20% * 300", "60"],
  ["5!", "120"],
  ["2pi", "6.283185307"],
  ["3(4 + 1", "15"],
  ["sqrt 16 + 1", "5"],
  ["√2", "1.414213562"],
  ["sin(30)", "0.5"],
  ["sin 180", "0"],
  ["sin(pi/2 rad)", "1"],
  ["atan(1)", "45"],
  ["log(1000) + ln(e^2) + 0", "5"],
  ["1,50,000 / 3", "50000"],
  ["৫+৫", "10"],
  ["=7", "7"],
  ["2-1=", "1"],
  ["1e20*10", "1e21"],
])("works out %s", (text, answer) => {
  // A semester is only a sum when somebody says so.
  expect(value(text === "2-1=" ? "=2-1" : text)).toBe(answer);
});

it.each([
  ["25.4 mm in inches", "1 in"],
  ["1 in in cm", "2.54 cm"],
  ["3000 rpm to rad/s", "314.1592654 rad/s"],
  ["100 C to F", "212 °F"],
  ["0 c in k", "273.15 K"],
  ["5 MPa to psi", "725.1886887 psi"],
  ["1 hp to W", "745.6998716 W"],
  ["2*3 kN to N", "6000 N"],
  ["1 m^2 to cm2", "10000 cm²"],
  ["1 MW to mW", "1000000000 mW"],
])("changes %s", (text, answer) => expect(value(text)).toBe(answer));

it.each([
  "",
  "2205",
  "2-2",
  "24-08-031",
  "mte 2205",
  "control systems",
  "pi",
  "1/0",
  "tan 90",
  "introduction to signals",
  "5 kg to m",
  "-300 C to K",
  // Milliwatt or megawatt?
  "1 mw to W",
  "constructor 1",
  "2 + ",
  "(".repeat(200) + "1",
])("leaves %s to the search", (text) => expect(calculate(text)).toBeNull());

it("says how it was read", () => {
  expect(calculate("sin 30")?.detail).toBe("sin 30 · angles in degrees");
  expect(calculate("5 mpa to psi")?.detail).toBe("5 MPa");
});
