import { it, expect, vi, beforeEach } from "vitest";
import { lessons } from "@/lib/lessons/lessons";
import { GET } from "./route";

const mocks = vi.hoisted(() => ({
  access: vi.fn(),
  canStudy: vi.fn(),
  link: vi.fn(),
}));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/schedule/access", () => ({ getScheduleAccess: mocks.access }));
vi.mock("@/lib/course-access/lesson", () => ({ canStudy: mocks.canStudy }));
vi.mock("@/lib/storage", () => ({ fileLink: mocks.link }));
const { id, track, questions } = lessons[0];
function read(file: string, range?: string) {
  return GET(
    new Request("https://example.org/api/lessons/" + file, {
      headers: range ? { range } : {},
    }),
    { params: Promise.resolve({ file }) },
  );
}
beforeEach(() => {
  vi.clearAllMocks();
  mocks.access.mockResolvedValue({ ownSeries: "25" });
  mocks.canStudy.mockResolvedValue(false);
  mocks.link.mockResolvedValue("https://example.org/file");
  return () => vi.unstubAllEnvs();
});
it("never signs a locked recording, its questions, or an unknown path", async () => {
  vi.stubEnv("VERCEL_ENV", "production");
  expect((await read(id + ".mp3")).status).toBe(403);
  expect((await read(id + "-questions.mp3")).status).toBe(403);
  expect((await read("../private.mp3")).status).toBe(404);
  mocks.access.mockResolvedValueOnce(null);
  expect((await read(id + ".mp3")).status).toBe(403);
  expect(mocks.link).not.toHaveBeenCalled();
});
it.each(["production", undefined])(
  "signs only the authorized track and never caches the redirect (Vercel environment %s)",
  async (environment) => {
    vi.stubEnv("VERCEL_ENV", environment);
    vi.stubEnv("NODE_ENV", "production");
    mocks.canStudy.mockResolvedValue(true);
    const r = await read(id + ".mp3");
    expect(r.status).toBe(307);
    expect(r.headers.get("Cache-Control")).toContain("no-store");
    expect(mocks.link).toHaveBeenCalledWith(
      `lessons/${id}-${track.sounds}.mp3`,
    );
    await read(id + "-questions.mp3");
    expect(mocks.link).toHaveBeenCalledWith(
      `lessons/${id}-questions-${questions.sounds}.mp3`,
    );
  },
);
it("supports seeking before publication", async () => {
  vi.stubEnv("VERCEL_ENV", "development");
  mocks.canStudy.mockResolvedValue(true);
  const r = await read(id + ".mp3", "bytes=40-55");
  expect(r.status).toBe(206);
  expect((await r.arrayBuffer()).byteLength).toBe(16);
  expect((await read(id + ".mp3", "bytes=99999999-")).status).toBe(416);
});
