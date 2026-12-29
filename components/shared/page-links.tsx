import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

/** The first and last page, and those beside the open one. 0 is a gap. */
export function shownPages(page: number, pages: number) {
  const shown = [
    ...new Set([1, page - 1, page, page + 1, pages].sort((a, b) => a - b)),
  ].filter((one) => one >= 1 && one <= pages);
  return shown.flatMap((one, i) => {
    const between = one - (shown[i - 1] ?? 0) - 1;
    // A gap of one page takes as much room as its number.
    return between === 1 ? [one - 1, one] : between ? [0, one] : [one];
  });
}

/** The way between the pages of a long list. Phones only say which one it is. */
export default function PageLinks({
  label,
  page,
  pages,
  href,
}: {
  label: string;
  /** The open one, counted from 1. */
  page: number;
  pages: number;
  href: (page: number) => string;
}) {
  if (pages < 2) return null;
  return (
    <Pagination aria-label={label} className="border-line border-t pt-4">
      <PaginationContent className="max-sm:w-full max-sm:justify-between">
        <PaginationItem>
          <PaginationPrevious href={page > 1 ? href(page - 1) : undefined} />
        </PaginationItem>
        <li className="text-muted-foreground text-base tabular-nums sm:hidden">
          Page {page} of {pages}
        </li>
        {shownPages(page, pages).map((one, i) => (
          <PaginationItem key={one || "gap" + i} className="max-sm:hidden">
            {one ? (
              <PaginationLink
                href={href(one)}
                isActive={one === page}
                aria-label={"Page " + one}
              >
                {one}
              </PaginationLink>
            ) : (
              <PaginationEllipsis />
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext href={page < pages ? href(page + 1) : undefined} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
