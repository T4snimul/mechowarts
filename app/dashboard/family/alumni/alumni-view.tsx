"use client";

import { useMemo, useState, type ReactNode } from "react";
import EmptyNote from "@/components/shared/empty-note";
import Bench from "@/components/shared/bench";
import { Button } from "@/components/ui/button";
import type { Spot } from "@/lib/alumni/map";
import { x, y } from "@/lib/alumni/projection";
import { placeLine, type Work } from "@/lib/alumni/words";
import Directory, { type DirectoryGroup } from "../directory";
import WorldMap from "./world-map";

export type AlumniMember = {
  id: string;
  name: string;
  image: string | null;
  work: Work | null;
  keywords: (string | null | undefined)[];
  card: ReactNode;
};
type OnMap = AlumniMember & { work: Work };

const spotKey = ({ city, country }: Work) => city + ", " + country;
const graduates = (count: number) =>
  count + (count === 1 ? " graduate" : " graduates");

/** Everybody at the place they work, one spot for each place. */
function spotsOf(members: OnMap[]): Spot[] {
  const spots = new Map<string, Spot>();
  for (const { id, name, image, work } of members) {
    const key = spotKey(work);
    const spot = spots.get(key) ?? {
      key,
      city: work.city,
      country: work.country,
      x: x(work.lng),
      y: y(work.lat),
      people: [],
    };
    spot.people.push({ id, name, image });
    spots.set(key, spot);
  }
  return [...spots.values()];
}
const placed = (members: AlumniMember[]) =>
  members.filter((member): member is OnMap => !!member.work);

/** Graduates on a map of where they work, or as a grid by series. */
export default function AlumniView({
  groups,
  map,
  header,
}: {
  groups: DirectoryGroup<AlumniMember>[];
  map: boolean;
  /** The title and the buttons. On the map they stand over it. */
  header?: ReactNode;
}) {
  const everyone = useMemo(
    () => spotsOf(placed(groups.flatMap(({ members }) => members))),
    [groups],
  );
  const directory = (
    <Directory
      label="graduates"
      placeholder="Name, company or city"
      orders={["Name, A to Z", "Roll number"]}
      orderBy="id"
      groups={groups}
    >
      {map
        ? (found) => (
            <MapAndList
              found={placed(found)}
              everyone={everyone}
              header={header}
            />
          )
        : undefined}
    </Directory>
  );
  if (map) return directory;
  return (
    <>
      {header}
      {directory}
    </>
  );
}

function MapAndList({
  found,
  everyone,
  header,
}: {
  found: OnMap[];
  everyone: Spot[];
  header: ReactNode;
}) {
  const [keys, setKeys] = useState<string[]>([]);
  const spots = useMemo(() => spotsOf(found), [found]);
  // A search can hide the place that was chosen.
  const chosen = keys.filter((key) => spots.some((spot) => spot.key === key));
  const shown = chosen.length
    ? found.filter(({ work }) => chosen.includes(spotKey(work)))
    : found;
  const title =
    chosen.length === 1
      ? placeLine(shown[0].work)
      : chosen.length
        ? `${graduates(shown.length)} in ${chosen.length} places`
        : graduates(found.length);
  return (
    // On a wide screen the map is the page, and the list lies on it.
    <div className="relative grid gap-4.5 lg:-mx-7.5 lg:-mb-[calc(1.5rem+var(--timer-room))] lg:h-[calc(100dvh-var(--bar-height))] lg:min-h-130 lg:[.sr-only+&]:-mt-6">
      <Bench className="flex flex-col gap-4 lg:absolute lg:inset-0 lg:rounded-none lg:border-0 lg:p-0">
        {/* The map can be moved beside the words, but not by its buttons. */}
        <div className="lg:pointer-events-none lg:absolute lg:top-7 lg:left-7.5 lg:z-20 lg:max-w-[min(42rem,calc(100%-24.5rem))] lg:[&_:is(a,button)]:pointer-events-auto">
          {header}
        </div>
        <div className="-mx-5 -mb-5 h-[52svh] min-h-80 sm:-mx-7 sm:-mb-7 lg:absolute lg:inset-y-0 lg:left-0 lg:m-0 lg:h-auto lg:w-[calc(100%-22rem)]">
          <WorldMap
            spots={spots}
            everyone={everyone}
            chosen={chosen}
            onChoose={setKeys}
          />
        </div>
      </Bench>
      <section
        aria-label="Graduates on the map"
        className="sheet lg:absolute lg:inset-y-5 lg:right-5 lg:w-84 lg:overflow-y-auto"
      >
        {!everyone.length ? (
          <EmptyNote title="Nobody is on the map yet">
            Graduates add where they work themselves. Each one then appears here
            and as a pin on the map.
          </EmptyNote>
        ) : (
          <>
            <div className="mb-1 flex min-h-10 items-center justify-between gap-3">
              <h2 className="text-section text-ink wrap-anywhere">
                <span role="status">{title}</span>
              </h2>
              {!!chosen.length && (
                <Button
                  variant="ghost"
                  className="text-action -mr-3 px-3"
                  onClick={() => setKeys([])}
                >
                  Show all
                </Button>
              )}
            </div>
            <ul className="divide-line divide-y">
              {shown.map(({ id, card }) => (
                <li key={id} className="min-w-0">
                  {card}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  );
}
