import { guestMode } from "@/lib/guest-rules";
import { loadPicture } from "@/lib/memories/data";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";

type Context = { params: Promise<{ id: string; size: string }> };

/** A picture of an album, for the series it belongs to. */
export async function GET(_request: Request, { params }: Context) {
  const [{ id, size }, access] = await Promise.all([
    params,
    getDashboardAccess(),
  ]);
  if (!access || guestMode()) return new Response(null, { status: 401 });
  if (size !== "small" && size !== "large")
    return new Response(null, { status: 404 });
  // Of another series, it looks the same as one that isn't there.
  const picture = await loadPicture(access, id, size);
  if (!picture) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(picture.data), {
    headers: {
      "Content-Type": picture.type,
      // A picture never changes, so each device asks for it only once.
      "Cache-Control": "private, max-age=31536000, immutable",
      "Cross-Origin-Resource-Policy": "same-origin",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
