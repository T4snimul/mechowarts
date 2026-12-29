import type { Meter, Usage } from "@/lib/donations/usage";
import { DHAKA_TIME_ZONE } from "@/lib/schedule/dates";
import { cn } from "@/lib/utils";

const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: DHAKA_TIME_ZONE,
  hour: "numeric",
  minute: "2-digit",
});

const written = (value: number, unit: string) =>
  value.toLocaleString("en", {
    maximumFractionDigits: unit ? (value < 1 ? 2 : 1) : 0,
  });

/** From here on, the limit is near. */
const NEAR = 0.8;

function Row({ name, used, limit, unit, own }: Meter) {
  const near = used >= limit * NEAR;
  return (
    <li className="grid gap-1.5">
      <p className="flex flex-wrap justify-between gap-x-4 text-base">
        <span>{name}</span>
        <span className="tabular-nums">
          {written(used, unit)} of {written(limit, unit)}
          {unit && " " + unit}
        </span>
      </p>
      <span
        aria-hidden
        className="bg-steel block h-2 overflow-hidden rounded-xs"
      >
        <span
          className={cn(
            "block h-full",
            near ? "bg-danger" : "bg-muted-foreground",
          )}
          style={{ width: Math.min(100, (used * 100) / limit) + "%" }}
        />
      </span>
      {near && (
        <p className="text-danger text-sm">
          {used >= limit ? "The limit is reached" : "Close to the limit"}
        </p>
      )}
      {own !== undefined && own < used * 0.95 && (
        <p className="text-muted-foreground text-sm">
          {written(own, unit)}
          {unit && " " + unit} of it is Mechowarts. The rest is other sites on
          the same account.
        </p>
      )}
    </li>
  );
}

/** How full each free limit of a service is, as the service says itself. */
export default async function Meters({
  usage,
  period,
}: {
  usage: Promise<Usage>;
  period: string;
}) {
  const read = await usage;
  if (!read)
    return (
      <p className="text-muted-foreground text-base">
        The numbers of this service can’t be read right now.
      </p>
    );
  return (
    <div className="grid gap-3">
      <ul className="grid gap-4">
        {read.meters.map((meter) => (
          <Row key={meter.name} {...meter} />
        ))}
      </ul>
      <p className="text-muted-foreground text-sm">
        {period}. Read at {clock.format(read.at)}.
      </p>
    </div>
  );
}
