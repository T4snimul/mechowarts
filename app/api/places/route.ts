import { searchPlaces } from "@/lib/alumni/places";

/** Cities for the workplace form. A public list, the same for everyone. */
export function GET(request: Request) {
  const typed = new URL(request.url).searchParams.get("q") ?? "";
  return Response.json(searchPlaces(typed), {
    headers: { "Cache-Control": "public, max-age=86400" },
  });
}
