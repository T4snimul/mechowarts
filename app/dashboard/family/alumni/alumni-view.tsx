"use client";

import { useMemo, useState, type ReactNode } from "react";
import EmptyNote from "@/components/shared/empty-note";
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
}: {
  groups: DirectoryGroup<AlumniMember>[];
  map: boolean;
}) {
  const everyone = useMemo(
    () => spotsOf(placed(groups.flatMap(({ members }) => members))),
    [groups],
  );
  return (
    <Directory
      label="graduates"
      placeholder="Name, company or city"
      orders={["Name, A to Z", "Roll number"]}
      orderBy="id"
      groups={groups}
    >
      {map
        ? (found) => <MapAndList found={placed(found)} everyone={everyone} />
        : undefined}
    </Directory>
  );
}

function MapAndList({ found, everyone }: { found: OnMap[]; everyone: Spot[] }) {
  const [keys, setKeys] = useState<string[]>([]);
  const spots = useMemo(() => spotsOf(found), [found]);
  // A search can hide the place that was chosen.
  const chosen = keys.filter((key) => spots.some((spot) => spot.key === key));
  const shown = chosen.length
    ? found.filter(({ work }) => chosen.includes(spotKey(work)))
    : found;
  const countries = new Set(spots.map(({ country }) => country)).size;
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem]">
      <div className="h-[50svh] min-h-80 lg:sticky lg:top-0 lg:h-[calc(100dvh-11.5rem)] lg:min-h-96">
        <WorldMap
          spots={spots}
          everyone={everyone}
          chosen={chosen}
          onChoose={setKeys}
        />
      </div>
      <section aria-label="Graduates on the map" className="min-w-0">
        {!everyone.length ? (
          <EmptyNote title="Nobody is on the map yet">
            Graduates add where they work themselves. Each one then appears here
            and as a pin on the map.
          </EmptyNote>
        ) : (
          <>
            <div className="mb-3 flex min-h-11 items-center justify-between gap-3">
              <h2 className="text-section text-ink wrap-anywhere" role="status">
                {chosen.length === 1
                  ? placeLine(shown[0].work)
                  : chosen.length
                    ? `${graduates(shown.length)} in ${chosen.length} places`
                    : graduates(found.length) +
                      (countries > 1 ? ` in ${countries} countries` : "")}
              </h2>
              {!!chosen.length && (
                <Button variant="ghost" onClick={() => setKeys([])}>
                  Show all
                </Button>
              )}
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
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
