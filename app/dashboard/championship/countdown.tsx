"use client";

import { useServerTime } from "@/lib/use-server-time";

/** How long it takes until something begins or ends, in three boxes. */
export default function Countdown({
  label,
  to,
  serverNow,
}: {
  /** What it counts to, such as "Time until it begins". */
  label: string;
  to: number;
  serverNow: number;
}) {
  const now = useServerTime(serverNow);
  // A begun minute counts.
  const minutes = Math.ceil(Math.max(0, to - now) / 60_000);
  const parts = [
    { value: Math.floor(minutes / 1440), name: "days" },
    { value: Math.floor(minutes / 60) % 24, name: "hours" },
    { value: minutes % 60, name: "min" },
  ];
  // Without days there is nothing to say about them.
  const shown = parts[0].value ? parts : parts.slice(1);
  return (
    <dl
      aria-label={label}
      role="group"
      className="flex gap-2 tabular-nums max-sm:w-full"
    >
      {shown.map(({ value, name }) => (
        <div
          key={name}
          className="border-dash bg-sheet flex min-w-20 flex-col-reverse items-center rounded-xs border px-3 py-3 max-sm:min-w-0 max-sm:flex-1"
        >
          <dt className="text-muted-foreground text-sm">
            {value === 1 ? name.replace(/s$/, "") : name}
          </dt>
          <dd className="text-title leading-tight">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
