import { expect, it } from "vitest";
import { decisionIssue, isWaiting, type RollDecision } from "./roll-rules";

const fresh = { approved: false, used: false };
const approved = { approved: true, used: true };
const revoked = { approved: false, used: true };
const other = { own: false };
const may = (
  account: typeof fresh,
  by: typeof other,
  all: RollDecision[] = ["approve", "revoke", "reject"],
) => all.filter((decision) => !decisionIssue(decision, account, by));

it("offers what fits the account, and never rejects a used one", () => {
  expect(may(fresh, other)).toEqual(["approve", "reject"]);
  expect(may(approved, other)).toEqual(["revoke"]);
  expect(may(revoked, other)).toEqual(["approve"]);
});

it("keeps everyone's hands off their own account", () => {
  const own = { own: true };
  expect(may(approved, own)).toEqual([]);
  expect(may(revoked, own)).toEqual(["approve"]);
  // Somebody else asked for your roll number.
  expect(may(fresh, own)).toEqual(["approve", "reject"]);
});

it("refuses a decision it does not know", () => {
  expect(decisionIssue("" as RollDecision, fresh, other)).not.toBe("");
});

it("counts only new requests as waiting", () => {
  expect(
    [fresh, approved, revoked, null].map((account) => isWaiting({ account })),
  ).toEqual([true, false, false, false]);
});
