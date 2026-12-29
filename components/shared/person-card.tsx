"use client";

import type { ReactNode } from "react";
import TeacherAvatar from "@/components/schedule/teacher-avatar";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { BadgeId } from "@/lib/badges/list";
import { cn } from "@/lib/utils";
import { BadgeLine, BadgeList } from "./person-badges";

/**
 * One person in a grid of people: picture, name and one line about them.
 * Everything else is in the side panel that the card opens.
 */
export default function PersonCard({
  name,
  photo,
  detail,
  badges = [],
  unfinished = false,
  open,
  onOpenChange,
  actions,
  children,
}: {
  name: string;
  photo?: string | null;
  detail?: ReactNode;
  /** What they show others, in a line on the card and by name in the panel. */
  badges?: BadgeId[];
  /** A dashed outline, for a card that still needs something. */
  unfinished?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The rest of the side panel. */
  children?: ReactNode;
  /** Its buttons, which stay in view. A form brings its own `SheetFooter`. */
  actions?: ReactNode;
}) {
  const picture = photo ?? undefined;
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <button
          type="button"
          data-guide="person"
          className={cn(
            "hover:bg-muted flex h-full w-full cursor-pointer items-center gap-3 rounded-xl border p-3 text-left",
            unfinished ? "border-dash border-dashed" : "border-line",
          )}
        >
          <TeacherAvatar name={name} photo={picture} className="size-14" />
          <span className="min-w-0 flex-1 wrap-anywhere">
            <span className="block text-base font-semibold">{name}</span>
            {detail && (
              <span className="text-muted-foreground block text-sm tabular-nums">
                {detail}
              </span>
            )}
            <BadgeLine badges={badges} />
          </span>
        </button>
      </SheetTrigger>
      <SheetContent
        className="overflow-y-auto sm:max-w-md"
        {...(!detail && { "aria-describedby": undefined })}
      >
        <SheetHeader className="gap-4 pb-4">
          <TeacherAvatar size="xl" name={name} photo={picture} />
          <div className="grid gap-1 wrap-anywhere">
            <SheetTitle className="text-title">{name}</SheetTitle>
            {detail && (
              <SheetDescription className="text-muted-foreground text-base tabular-nums">
                {detail}
              </SheetDescription>
            )}
          </div>
        </SheetHeader>
        <SheetBody>
          {children}
          <BadgeList badges={badges} />
          {actions && <SheetFooter>{actions}</SheetFooter>}
        </SheetBody>
      </SheetContent>
    </Sheet>
  );
}
