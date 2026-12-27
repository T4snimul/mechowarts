import { z } from "zod";
import { guestMode } from "@/lib/guest-rules";
import { loadPicture } from "@/lib/memories/data";
import { getScheduleAccess } from "@/lib/schedule/access";

type Context = { params: Promise<{ id: string; size: string }> };

/** A picture of an album, for the series it belongs to. */
export async function GET(_request: Request, { params }: Context) {
  const [{ id, size }, access] = await Promise.all([
    params,
    getScheduleAccess(),
  ]);
  if (!access || guestMode()) return new Response(null, { status: 401 });
  if (!z.uuid().safeParse(id).success || (size !== "small" && size !== "large"))
    return new Response(null, { status: 404 });
  // Of another series, it looks the same as one that isn't there.
  const picture = await loadPicture(access, id, size);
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
