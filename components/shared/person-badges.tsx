import { badges as all, type BadgeId } from "@/lib/badges/list";
import { cn } from "@/lib/utils";
import { badgeIcons } from "./badge-icons";

/** On a card there is room for this many. The panel has all of them. */
const ON_CARD = 4;
const nameOf = (badge: BadgeId) => all.find(({ id }) => id === badge)!.name;

function Plate({ badge, small }: { badge: BadgeId; small?: boolean }) {
  const Icon = badgeIcons[badge];
  return (
    <span
      aria-hidden
      className={cn(
        // Black is the one ink that reads on brass in both themes.
        "bg-earned grid shrink-0 place-items-center rounded-sm text-black",
        small ? "size-6" : "size-9",
      )}
    >
      <Icon className={small ? "size-4" : "size-5"} />
    </span>
  );
}

/** The badges of a person in one line, for their card. */
export function BadgeLine({ badges }: { badges: BadgeId[] }) {
  if (!badges.length) return null;
  const more = badges.length - ON_CARD;
  return (
    <span className="mt-1.5 flex items-center gap-1">
      <span className="sr-only">
        {(badges.length === 1 ? "Badge: " : "Badges: ") +
          badges.map(nameOf).join(", ")}
      </span>
      {badges.slice(0, ON_CARD).map((badge) => (
        <Plate key={badge} badge={badge} small />
      ))}
      {more > 0 && (
        <span
          aria-hidden
          className="text-muted-foreground pl-1 text-sm tabular-nums"
        >
          +{more}
        </span>
      )}
    </span>
  );
}

/** The same with their names, for the panel. */
export function BadgeList({ badges }: { badges: BadgeId[] }) {
  if (!badges.length) return null;
  return (
    <section className="grid gap-3">
      <h3 className="text-base font-semibold">Badges</h3>
      <ul className="grid gap-3 sm:grid-cols-2">
        {badges.map((badge) => (
          <li key={badge} className="flex items-center gap-3 text-base">
            <Plate badge={badge} />
            {nameOf(badge)}
          </li>
        ))}
      </ul>
    </section>
  );
}
