import { expect, it } from "vitest";
import {
  friendStep,
  stateFor,
  type FriendChange,
  type FriendRow,
} from "./rules";

const A = "2408001";
const B = "2308001";

/** Plays what two students press, and says who was told what. */
function play(...presses: [who: string, change: FriendChange][]) {
  let row: FriendRow | undefined;
  const told: string[] = [];
  for (const [who, change] of presses) {
    const step = friendStep(who, row, change);
    if (step.row === "insert" || step.row === "replace")
      row = {
        from: who,
        to: who === A ? B : A,
        state: "sent",
        withdrawn: false,
      };
    else if (step.row === "update" && row) row = { ...row, ...step.set };
    else if (step.row === "delete") row = undefined;
    if ("tell" in step && step.tell) told.push(`${who} ${step.tell}`);
  }
  return { a: stateFor(A, row), b: stateFor(B, row), told };
}

it("asks, accepts and removes", () => {
  expect(play([A, "add"])).toEqual({
    a: "sent",
    b: "received",
    told: [`${A} request`],
  });
  expect(play([A, "add"], [B, "accept"])).toEqual({
    a: "friends",
    b: "friends",
    told: [`${A} request`, `${B} accepted`],
  });
  // Both asked at the same time.
  expect(play([A, "add"], [B, "add"]).a).toBe("friends");
  expect(play([A, "add"], [B, "accept"], [B, "remove"]).a).toBe("none");
  expect(play([A, "add"], [A, "cancel"]).b).toBe("none");
});

it("never tells somebody that they were declined", () => {
  const declined = play([A, "add"], [B, "decline"]);
  expect(declined).toEqual({ a: "sent", b: "none", told: [`${A} request`] });
  // Asking again does not ring a second time.
  expect(play([A, "add"], [B, "decline"], [A, "cancel"], [A, "add"])).toEqual(
    declined,
  );
  // Whoever declined can still change their mind.
  expect(play([A, "add"], [B, "decline"], [B, "add"]).a).toBe("friends");
  expect(
    play([A, "add"], [B, "decline"], [A, "cancel"], [B, "add"]),
  ).toMatchObject({ a: "received", b: "sent" });
});

it("lets nobody accept their own request", () => {
  expect(play([A, "add"], [A, "accept"]).a).toBe("sent");
  expect(play([A, "accept"]).a).toBe("none");
});
