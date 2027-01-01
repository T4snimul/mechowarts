import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A part of a page on a white sheet with its title. `FoldSection` is the same
 * sheet for what is long enough to fold.
 */
export default function Block({
  title,
  aside,
  guide,
  className,
  children,
  ...props
}: Omit<ComponentProps<"section">, "title"> & {
  title?: string;
  /** A link, a choice or a count beside the title. */
  aside?: ReactNode;
  /** The name a page guide finds it by. */
  guide?: string;
}) {
  const id = useId();
  return (
    <section
      aria-labelledby={title ? id : undefined}
      data-guide={guide}
      className={cn("sheet min-w-0", className)}
      {...props}
    >
      {title && (
        <div className="mb-3 flex min-h-8 flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h2 id={id} className="text-section text-ink wrap-anywhere">
            {title}
          </h2>
          {aside && (
            <div className="text-muted-foreground shrink-0 text-sm tabular-nums">
              {aside}
            </div>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
