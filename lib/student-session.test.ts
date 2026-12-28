import { afterEach, beforeEach, expect, it, vi } from "vitest";

const clerk = vi.hoisted(() => ({ auth: vi.fn(), currentUser: vi.fn() }));
vi.mock("@clerk/nextjs/server", () => clerk);
vi.mock("./roll-session", () => ({ getRollSession: async () => null }));
vi.mock("next/server", () => ({ after: vi.fn() }));
vi.mock("next/navigation", () => ({ redirect: vi.fn() }));
// Every call stands for a new request.
vi.mock("react", async (original) => ({
  ...(await original<typeof import("react")>()),
  cache: <T>(fn: T) => fn,
}));
import { getStudentSession, requireStudent } from "./student-session";

function signIn(id: string, email: string, status = "verified") {
  clerk.auth.mockResolvedValue({
    isAuthenticated: true,
    sessionId: "session",
    userId: id,
  });
  clerk.currentUser.mockResolvedValue({
    id,
    fullName: id,
    primaryEmailAddress: { emailAddress: email, verification: { status } },
  });
}
beforeEach(() => {
  vi.useFakeTimers();
  vi.clearAllMocks();
});
afterEach(() => vi.useRealTimers());

it("remembers an approved account, separately for each user", async () => {
  signIn("a", "2408001@student.ruet.ac.bd");
  await getStudentSession();
  await getStudentSession();
  expect(clerk.currentUser).toHaveBeenCalledTimes(1);

  signIn("b", "2408002@student.ruet.ac.bd");
  expect((await getStudentSession())?.profile?.email).toContain("2408002");
  expect(clerk.currentUser).toHaveBeenCalledTimes(2);
});

it("looks an account up again after a minute, and nobody waits for it", async () => {
  signIn("g", "2408006@student.ruet.ac.bd");
  await getStudentSession();
  vi.advanceTimersByTime(61_000);
  const answer = Promise.withResolvers<unknown>();
  clerk.currentUser.mockReturnValue(answer.promise);
  expect((await getStudentSession())?.profile?.fullName).toBe("g");
  expect((await getStudentSession())?.profile?.fullName).toBe("g");
  expect(clerk.currentUser).toHaveBeenCalledTimes(2);

  // The address is not theirs any more, so the next visit is refused.
  answer.resolve({
    id: "g",
    fullName: "g",
    primaryEmailAddress: {
      emailAddress: "someone@gmail.com",
      verification: { status: "verified" },
    },
  });
  await vi.advanceTimersByTimeAsync(0);
  expect((await getStudentSession())?.allowed).toBe(false);
});

it("keeps a student in while Clerk is away, but not for ever", async () => {
  signIn("h", "2408007@student.ruet.ac.bd");
  await getStudentSession();
  clerk.currentUser.mockRejectedValue(new Error("away"));
  vi.advanceTimersByTime(30 * 60_000);
  expect((await getStudentSession())?.allowed).toBe(true);
  await vi.advanceTimersByTimeAsync(31 * 60_000);
  await expect(getStudentSession()).rejects.toThrow("away");
});

it("never remembers an account that isn't allowed", async () => {
  signIn("c", "2408003@student.ruet.ac.bd", "unverified");
  expect((await getStudentSession())?.allowed).toBe(false);
  signIn("c", "2408003@student.ruet.ac.bd");
  expect((await getStudentSession())?.allowed).toBe(true);
});

it("sends everyone else to Clerk, which remembers the page they wanted", async () => {
  const redirectToSignIn = vi.fn();
  clerk.auth.mockResolvedValue({ isAuthenticated: false, redirectToSignIn });
  await requireStudent();
  expect(redirectToSignIn).toHaveBeenCalledTimes(1);

  signIn("e", "someone@gmail.com");
  clerk.auth.mockResolvedValue({
    ...(await clerk.auth()),
    redirectToSignIn,
  });
  await requireStudent();
  expect(redirectToSignIn).toHaveBeenCalledTimes(2);

  signIn("f", "2408005@student.ruet.ac.bd");
  await requireStudent();
  expect(redirectToSignIn).toHaveBeenCalledTimes(2);
});

it("asks for the session on every request", async () => {
  signIn("d", "2408004@student.ruet.ac.bd");
  await getStudentSession();
  clerk.auth.mockResolvedValue({ isAuthenticated: false });
  expect(await getStudentSession()).toBeNull();
});
