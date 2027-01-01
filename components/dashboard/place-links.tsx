"use client";

import { Check } from "lucide-react";
import WarmLink from "@/components/shared/warm-link";
import { cn } from "@/lib/utils";
import { tabHref, type Place, type Tab } from "./places";

/** The pages of a place: under its name in the sidebar, or in a menu. */
export default function PlaceLinks({
  place,
  tabs,
  current,
  params,
  look,
  onNavigate,
  onDone,
}: {
  place: Place;
  tabs: Tab[];
  /** The page on screen. */
  current: Tab | undefined;
  params: URLSearchParams;
  /** A menu has room to say what each page is for. */
  look: "side" | "menu";
  onNavigate: (href: string) => void;
  /** Closes the menu. */
  onDone?: () => void;
}) {
  const menu = look === "menu";
  return tabs.map((item) => {
    const active = item === current;
    const href = tabHref(place, item, params);
    return (
      <WarmLink
        key={item.label}
        href={href}
        onNavigate={(event) => {
          onDone?.();
          // Boards share one page that is already loaded.
          if (current?.board && item.board) {
            event.preventDefault();
            window.history.pushState(null, "", href);
          } else onNavigate(href);
        }}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex items-center gap-2 rounded-lg px-3 text-base",
          menu ? "min-h-11 py-1.5" : "min-h-9",
          active
            ? "bg-selected text-action font-semibold"
            : "text-ink hover:bg-muted",
          !menu && !active && "text-muted-foreground hover:text-ink",
        )}
      >
        <span className="min-w-0 flex-1">
          {item.label}
          {menu && item.about && (
            <span className="text-muted-foreground block text-sm font-normal">
              {item.about}
            </span>
          )}
        </span>
        {menu && active && <Check aria-hidden className="size-4" />}
      </WarmLink>
    );
  });
}
