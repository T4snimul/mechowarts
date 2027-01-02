import { expect, it, vi } from "vitest";
import { prerender } from "react-dom/static";
import DonatePage from "./page";

vi.mock("@/lib/student-session", () => ({ requireStudent: async () => {} }));
vi.mock("@/lib/schedule/dashboard-access", () => ({
  getDashboardAccess: async () => ({ isAdmin: false }),
}));
vi.mock("@/lib/donations/actions", () => ({}));
vi.mock("next/navigation", () => ({ useRouter: () => ({}) }));
vi.mock("@/lib/donations/data", () => ({
  loadDonations: async () => ({
    given: 260,
    left: 0,
    votes: { address: 1 },
    own: [],
    donors: [],
    unnamed: 1,
    number: "test",
    costs: [
      {
        id: "registration",
        upgrade: "address",
        amount: 260,
        createdAt: new Date("2027-01-02T19:04:26Z"),
      },
    ],
  }),
}));
vi.mock("@/lib/donations/usage", () => ({
  clerkDevelopment: () => true,
  loadUsage: async (id: string) => ({
    at: Date.now(),
    meters: [
      {
        name: id === "clerk" ? "Clerk accounts" : "Storage",
        used: 7,
        limit: id === "clerk" ? 100 : 10,
        unit: id === "clerk" ? "" : "GB",
      },
    ],
  }),
}));
it("separates registration from renewal and shows the current host and Clerk environment", async () => {
  const { prelude } = await prerender(await DonatePage());
  const html = await new Response(prelude).text();
  expect(html).toContain("mechowarts.top registration");
  expect(html).toContain("700 taka to renew mechowarts.top");
  expect(html).toContain("2 January 2028");
  expect(html).toContain("Render Free");
  expect(html).not.toContain("Vercel");
  expect(html.replaceAll("<!-- -->", "")).toContain("7 of 100");
});
