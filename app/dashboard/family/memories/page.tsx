import ViewLinks from "@/components/shared/view-links";
import EmptyNote from "@/components/shared/empty-note";
import { canAdd, countAlbums, loadAlbum } from "@/lib/memories/data";
import { classPhotos } from "@/lib/memories/class-photos";
import { albumHref } from "@/lib/memories/words";
import { getScheduleAccess } from "@/lib/schedule/access";
import { requireStudent } from "@/lib/student-session";
import Album from "./album";

export const metadata = { title: "Memories" };

export default async function MemoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ series?: string }>;
}) {
  await requireStudent();
  const [access, { series }, counts] = await Promise.all([
    getScheduleAccess(),
    searchParams,
    countAlbums(),
  ]);
  if (!access) return null;
  // An empty album is only there for somebody who can fill it.
  const codes = access.configuredSeriesCodes
    .filter(
      (code) => counts.has(code) || classPhotos[code] || canAdd(access, code),
    )
    .toSorted((a, b) => b.localeCompare(a));
  const code = [series, access.ownSeries, codes[0]].find(
    (code) => code && codes.includes(code),
  );
  if (!code)
    return (
      <EmptyNote level="h1" title="No photos yet">
        Each series will have an album here, from its first day to the last.
      </EmptyNote>
    );
  return (
    <div className="mx-auto flex max-w-[90rem] flex-col gap-6">
      {codes.length > 1 && (
        <div className="no-scrollbar -mx-4.5 -my-1 overflow-x-auto px-4.5 py-1 *:w-max lg:-mx-1 lg:px-1">
          <ViewLinks
            label="Series"
            guide="albums"
            links={codes.map((other) => ({
              label: other + " Series",
              href: albumHref(other),
              open: other === code,
            }))}
          />
        </div>
      )}
      <Album
        key={code}
        code={code}
        pictures={await loadAlbum(access, code)}
        canAdd={canAdd(access, code)}
      />
    </div>
  );
}
