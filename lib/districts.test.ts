import { expect, it } from "vitest";
import { DISTRICTS, districtName } from "./districts";

it("has every district once, and one spelling for each", () => {
  expect(new Set(DISTRICTS).size).toBe(64);
  expect(districtName(" rajshahi ")).toBe("Rajshahi");
  expect(districtName("Comilla")).toBe("Cumilla");
  expect(districtName("Kolkata,  India")).toBe("Kolkata, India");
});
