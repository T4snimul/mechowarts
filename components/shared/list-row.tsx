import type { ReactNode } from "react";
import FoldSection from "@/components/shared/fold";
import WarmLink from "@/components/shared/warm-link";
import { cn } from "@/lib/utils";

/** One line in a list, which opens a side panel or a page. */
export default function ListRow({
  title,
  detail,
  whole,
  aside,
  picture,
  onOpen,
  href,
  guide,
}: {
  title: string;
  detail: ReactNode;
  /** Shows all of the detail, not only two lines of it. */
  whole?: boolean;
  aside: ReactNode;
  picture?: ReactNode;
  onOpen?: () => void;
  href?: string;
  guide?: string;
}) {
  const content = (
    <>
      {picture}
      <span className="min-w-0 flex-1 wrap-anywhere">
        <span className="block text-base font-semibold">{title}</span>
        <span
          className={cn(
            "text-muted-foreground text-sm",
            whole ? "block" : "line-clamp-2",
          )}
        >
          {detail}
        </span>
      </span>
      <span className="shrink-0 text-right text-sm tabular-nums">{aside}</span>
    </>
  );
  const row = "flex w-full items-center gap-4 py-4 text-left lg:px-2";
  return (
    <li data-guide={guide}>
      {href ? (
        <WarmLink cold href={href} className={row + " hover:bg-muted"}>
          {content}
        </WarmLink>
      ) : onOpen ? (
        <button
          type="button"
          onClick={onOpen}
          className={row + " hover:bg-muted"}
        >
          {content}
        </button>
      ) : (
        <div className={row}>{content}</div>
      )}
    </li>
  );
}

export function ListSection({
  title,
  fold,
  note,
  children,
}: {
  title: string;
  /** Its name among the folds, when it can grow long. */
  fold?: string;
  /** Stands beside the title while it is folded. */
  note?: string;
  children: ReactNode;
}) {
  const list = (
    <ul className="border-line divide-line divide-y border-y">{children}</ul>
  );
  if (fold)
    return (
      <FoldSection name={fold} title={title} note={note}>
        {list}
      </FoldSection>
    );
  return (
    <section aria-label={title} className="grid gap-3">
      <h2 className="text-section">{title}</h2>
      {list}
    </section>
  );
}
