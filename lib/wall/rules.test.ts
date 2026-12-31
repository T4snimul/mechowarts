import { describe, expect, it } from "vitest";
import {
  applyIssue,
  donorStep,
  isCompleted,
  roomText,
  sizeText,
  stillNeeded,
  storageLimit,
  type DonorState,
} from "./rules";

const MB = 1024 * 1024;

it("counts free and bought storage together", () => {
  expect(storageLimit(25, 0)).toBe(25 * MB);
  expect(storageLimit(25, 1000)).toBe(1025 * MB);
});

it("writes sizes, and never less than what is used", () => {
  expect(roomText(500)).toBe("500 MB");
  expect(roomText(1500)).toBe("1.5 GB");
  expect(sizeText(0)).toBe("0 MB");
  expect(sizeText(1)).toBe("0.1 MB");
  expect(sizeText(25 * MB)).toBe("25 MB");
  expect(sizeText(1500 * MB)).toBe("1.5 GB");
});

it("counts accepted donors and those who gave", () => {
  const states: DonorState[] = ["waiting", "declined", "accepted", "done"];
  expect(stillNeeded(3, states)).toBe(1);
  expect(stillNeeded(1, states)).toBe(0);
  expect(isCompleted(1, states)).toBe(true);
  expect(isCompleted(2, states)).toBe(false);
});

describe("applying", () => {
  const open = {
    group: "O+",
    own: "O+",
    needed: 1,
    states: [] as DonorState[],
    author: false,
  };
  it("is for others with the same blood group", () => {
    expect(applyIssue(open)).toBeUndefined();
    expect(applyIssue({ ...open, states: ["waiting"] })).toBeUndefined();
    expect(applyIssue({ ...open, own: "A+" })).toMatch(/O\+/);
    expect(applyIssue({ ...open, own: null })).toMatch(/profile/);
    expect(applyIssue({ ...open, author: true })).toMatch(/own request/);
  });
  it("ends when enough donors are accepted, and opens when one cancels", () => {
    expect(applyIssue({ ...open, states: ["accepted"] })).toMatch(/Enough/);
    expect(applyIssue({ ...open, states: ["done"] })).toMatch(/completed/);
    expect(applyIssue({ ...open, states: ["declined"] })).toBeUndefined();
  });
  it("happens once, and not again after the author cancelled", () => {
    expect(applyIssue({ ...open, mine: "waiting" })).toMatch(/already/);
    expect(applyIssue({ ...open, mine: "declined" })).toMatch(/cancelled/);
  });
});

describe("what becomes of an offer", () => {
  it("lets only the author accept and complete", () => {
    expect(donorStep("author", "waiting", "accept", 1)).toBe("accepted");
    expect(donorStep("author", "accepted", "done", 0)).toBe("done");
    expect(donorStep("donor", "waiting", "accept", 1)).toBeUndefined();
    expect(donorStep("donor", "accepted", "done", 1)).toBeUndefined();
  });
  it("accepts nobody when enough are found", () => {
    expect(donorStep("author", "waiting", "accept", 0)).toBeUndefined();
  });
  it("completes only somebody who was accepted", () => {
    expect(donorStep("author", "waiting", "done", 1)).toBeUndefined();
  });
  it.each(["waiting", "accepted"] as const)(
    "lets both cancel while it is %s",
    (state) => {
      expect(donorStep("donor", state, "cancel", 0)).toBe("deleted");
      expect(donorStep("author", state, "cancel", 0)).toBe("declined");
    },
  );
  it.each(["done", "declined"] as const)(
    "changes nothing after %s",
    (state) => {
      for (const by of ["author", "donor"] as const)
        for (const change of ["accept", "cancel", "done"] as const)
          expect(donorStep(by, state, change, 1)).toBeUndefined();
    },
  );
});
