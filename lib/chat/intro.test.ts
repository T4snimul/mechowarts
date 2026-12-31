import { expect, it } from "vitest";
import { callFor, introText, isSenior } from "./intro";

const me = {
  roll: "2408001",
  name: "Tanim",
  series: "24",
  school: "Zilla School, Bogura",
  college: "Rajshahi College, Rajshahi",
  hometown: "Bogura",
};

it("writes the message students agreed on", () => {
  expect(introText(me)).toBe(`আসসালামু আলাইকুম ভাই/আপু, আমি Tanim।
মেকাট্রনিক্স ইঞ্জিনিয়ারিং, 24 সিরিজ,
রাজশাহী প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয়, রাজশাহী।

আমার রোলঃ 2408001
আমার স্কুলঃ Zilla School, Bogura
আমার কলেজঃ Rajshahi College, Rajshahi
আমার হোমটাউনঃ Bogura

ভাই/আপু, আমি কি আপনার সাথে পরিচিত হতে পারি?`);
});

it("calls a senior by their gender and leaves out what is missing", () => {
  const text = introText(
    { roll: "2408001", name: "Tanim", series: "24" },
    callFor("female"),
  );
  expect(text).toContain("আলাইকুম আপু,");
  expect(text).toContain("আমার রোলঃ 2408001\n\n");
  expect(text).not.toMatch(/স্কুল|কলেজ|হোমটাউন/);
  expect(text).not.toContain("\n\n\n");
});

it("is only for students of an earlier series", () => {
  expect(isSenior("2308001", "2408001")).toBe(true);
  expect(isSenior("2408002", "2408001")).toBe(false);
  expect(isSenior("2508001", "2408001")).toBe(false);
  expect(isSenior("group", "2408001")).toBe(false);
});
