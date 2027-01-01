import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * The dark drawing table. It holds the one thing its page is about, such as the
 * machine, the timer or the map, so a page has one at most. The usual tokens
 * change inside it: a filled button is brass, and lines and text are pale.
 */
export default function Bench({
  as: Element = "section",
  className,
  ...props
}: Omit<ComponentProps<"section">, "ref"> & { as?: "section" | "div" }) {
  return (
    <Element
      className={cn("bench @container min-w-0 p-5 sm:p-7", className)}
      {...props}
    />
  );
}
