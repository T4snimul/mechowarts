import ViewLinks from "@/components/shared/view-links";
import EmptyNote from "@/components/shared/empty-note";
import { canSeeAlbum, loadAlbum } from "@/lib/memories/data";
import { albumHref } from "@/lib/memories/words";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import { requireStudent } from "@/lib/student-session";
import Album from "./album";

export const metadata = { title: "Memories" };

export default async function MemoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ series?: string }>;
}) {
  await requireStudent();
  const [access, { series }] = await Promise.all([
    getDashboardAccess(),
    searchParams,
  ]);
  if (!access) return null;
  // Your own, and the others only for the administrator who is editing.
  const codes = access.configuredSeriesCodes
    .filter((code) => canSeeAlbum(access, code))
    .toSorted((a, b) => b.localeCompare(a));
  const code = [series, access.ownSeries, codes[0]].find(
    (code) => code && codes.includes(code),
  );
  if (!code)
    return (
      <EmptyNote level="h1" title="No photos yet">
        Your series gets an album here once the administrator adds it.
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
      <Album key={code} code={code} pictures={await loadAlbum(access, code)} />
    </div>
  );
}
