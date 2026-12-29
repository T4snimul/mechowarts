import type { CalendarEvent } from "./events";

type Stored = Partial<Omit<CalendarEvent, "status">> & {
  id: string;
  status: string;
};

/** Google Calendar as the app needs it, for tests. It answers like the real one. */
export function fakeGoogle() {
  const calendars = new Map<
    string,
    { summary: string; events: Map<string, Stored>; readers: Set<string> }
  >();
  const calls: string[] = [];
  const state = {
    calendars,
    calls,
    /** Answers a call instead of Google, when it gives something back. */
    refuse: null as null | ((call: string) => [number, string] | undefined),
    /** The calls that change something. */
    writes: () => calls.filter((call) => !call.startsWith("GET")),
    /** What a reader sees. */
    shown: (id: string) =>
      [...calendars.get(id)!.events.values()].filter(
        (event) => event.status !== "cancelled",
      ),
  };
  const error = (status: number, reason: string) =>
    Response.json({ error: { errors: [{ reason }] } }, { status });

  async function answer(input: string | URL | Request, init?: RequestInit) {
    const url = new URL(String(input));
    if (url.pathname === "/token")
      return Response.json({ access_token: "token", expires_in: 3600 });
    const method = init?.method ?? "GET";
    const [, id, kind, item] = url.pathname
      .replace("/calendar/v3/", "")
      .split("/")
      .map(decodeURIComponent);
    const call = [method, id, kind, item].filter(Boolean).join(" ");
    calls.push(call);
    const refused = state.refuse?.(call);
    if (refused) return error(...refused);
    const body = init?.body ? JSON.parse(String(init.body)) : null;
    if (!id) {
      const made = `calendar-${calendars.size + 1}`;
      calendars.set(made, {
        summary: body.summary,
        events: new Map(),
        readers: new Set(),
      });
      return Response.json({ id: made });
    }
    const calendar = calendars.get(id);
    if (!calendar) return error(404, "notFound");
    if (kind === "acl") {
      if (method === "POST") {
        if (url.searchParams.get("sendNotifications") !== "false")
          throw new Error("Google would send an email.");
        calendar.readers.add(body.scope.value);
        return Response.json({});
      }
      return calendar.readers.delete(item.slice("user:".length))
        ? new Response(null, { status: 204 })
        : error(404, "notFound");
    }
    if (method === "GET") return Response.json({ items: state.shown(id) });
    const key = item ?? body.id;
    const old = calendar.events.get(key);
    if (method === "POST" && old) return error(409, "duplicate");
    if (method !== "POST" && !old) return error(404, "notFound");
    if (method === "DELETE") {
      if (old!.status === "cancelled") return error(410, "deleted");
      calendar.events.set(key, { ...old!, status: "cancelled" });
      return new Response(null, { status: 204 });
    }
    calendar.events.set(key, { ...body, id: key });
    return Response.json({});
  }
  return Object.assign(state, { fetch: answer as typeof fetch });
}
