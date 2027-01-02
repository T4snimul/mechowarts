import { readFile } from "node:fs/promises";
import { canStudy } from "@/lib/course-access/lesson";
import { lessons } from "@/lib/lessons/lessons";
import { QUESTIONS } from "@/lib/lessons/types";
import { getScheduleAccess } from "@/lib/schedule/access";
import { fileLink } from "@/lib/storage";

const headers = { "Cache-Control": "private, no-store" };
export async function GET(
  request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  const lesson = lessons.find(
    ({ id }) => file === id + ".mp3" || file === id + QUESTIONS + ".mp3",
  );
  if (!lesson) return new Response(null, { status: 404, headers });
  const access = await getScheduleAccess();
  if (!access || !(await canStudy(access, lesson)))
    return new Response(null, { status: 403, headers });
  if ((process.env.VERCEL_ENV ?? process.env.NODE_ENV) === "production") {
    const track = file === lesson.id + ".mp3" ? lesson.track : lesson.questions;
    const location = await fileLink(
      `lessons/${file.slice(0, -4)}-${track.sounds}.mp3`,
    );
    return new Response(null, {
      status: 307,
      headers: { ...headers, Location: location },
    });
  }
  // Local editing works before the recording has been published.
  const data = await readFile(
    /* turbopackIgnore: true */ `${process.cwd()}/public/lessons/${file}`,
  );
  const range = request.headers.get("range")?.match(/^bytes=(\d+)-(\d*)$/);
  const start = Number(range?.[1] ?? 0);
  const end = Math.min(data.length - 1, Number(range?.[2] || data.length - 1));
  if (start > end)
    return new Response(null, {
      status: 416,
      headers: { ...headers, "Content-Range": "bytes */" + data.length },
    });
  return new Response(new Uint8Array(data.subarray(start, end + 1)), {
    status: range ? 206 : 200,
    headers: {
      ...headers,
      "Content-Type": "audio/mpeg",
      "Accept-Ranges": "bytes",
      "Content-Length": String(end - start + 1),
      ...(range
        ? { "Content-Range": `bytes ${start}-${end}/${data.length}` }
        : {}),
    },
  });
}
