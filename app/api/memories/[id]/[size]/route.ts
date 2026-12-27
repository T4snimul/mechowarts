import { z } from "zod";
import { guestMode } from "@/lib/guest-rules";
import { loadPicture } from "@/lib/memories/data";
import { getStudentSession } from "@/lib/student-session";

type Context = { params: Promise<{ id: string; size: string }> };

/** A picture of an album, for every student who is signed in. */
export async function GET(_request: Request, { params }: Context) {
  const [{ id, size }, session] = await Promise.all([
    params,
    getStudentSession(),
  ]);
  if (!session?.allowed || session.pendingApproval || guestMode())
    return new Response(null, { status: 401 });
  if (!z.uuid().safeParse(id).success || (size !== "small" && size !== "large"))
    return new Response(null, { status: 404 });
  const picture = await loadPicture(id, size);
  if (!picture) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(picture), {
    headers: {
      "Content-Type": "image/webp",
      // A picture never changes, so each device asks for it only once.
      "Cache-Control": "private, max-age=31536000, immutable",
      "Cross-Origin-Resource-Policy": "same-origin",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
