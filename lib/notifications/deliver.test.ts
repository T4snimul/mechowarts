import { expect, it, vi } from "vitest";
import { deliverPush } from "./deliver";
import { sendPushNotifications } from "./web-push";

vi.mock("server-only", () => ({}));
vi.mock("./web-push", () => ({
  isPushConfigured: () => true,
  sendPushNotifications: vi.fn(async () => ({ staleIds: [] })),
}));

const devices = [
  { roll: "2408001", labGroup: null },
  { roll: "2408002", labGroup: null },
  { roll: "2408003", labGroup: "second" },
  { roll: "2308040", labGroup: "first" },
  { roll: "2408041", labGroup: null },
];
vi.mock("@/db", () => ({
  getScheduleDb: () => ({
    select: () => ({
      from: () => ({
        leftJoin: () => ({ where: async () => devices }),
      }),
    }),
  }),
}));

it("uses assigned lab groups before roll defaults and skips the editor", async () => {
  const payload = {
    kind: "schedule",
    title: "Lab moved",
    body: "Tuesday",
    url: "/dashboard",
  } as const;
  await deliverPush(
    { kind: "class", seriesCode: "24", labGroup: "first" },
    payload,
    { excludeRoll: "2408001" },
  );
  expect(sendPushNotifications).toHaveBeenCalledExactlyOnceWith(
    [devices[1], devices[3]],
    payload,
  );
});
