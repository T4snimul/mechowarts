"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { Lightbulb } from "lucide-react";
import { hintFor } from "@/components/guide/guides";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading({
  address,
}: {
  /** The page being opened, when the menu already knows it. */
  address?: string;
}) {
  const pathname = usePathname();
  const [now] = useState(() => Date.now());
  return (
    <div role="status" aria-label="Loading page">
      <div className="bg-selected fixed inset-x-0 top-0 z-50 h-0.5 overflow-hidden">
        <div className="bg-action h-full w-1/3 motion-safe:animate-[loading-slide_1s_ease-in-out_infinite]" />
      </div>
      <div className="page-width stack">
        <div className="grid gap-3">
          <Skeleton className="h-9 w-3/5 max-w-md" />
          <Skeleton className="h-5 w-4/5 max-w-sm" />
        </div>
        <div className="rail">
          <div className="sheet grid gap-4">
            <Skeleton className="h-6 w-40" />
            {[1, 2, 3, 4].map((row) => (
              <Skeleton key={row} className="h-12" />
            ))}
          </div>
          <div className="sheet grid gap-4">
            <Skeleton className="h-6 w-28" />
            <Skeleton className="h-20" />
          </div>
        </div>
        {/* Waits a moment, so a page that opens fast shows no flash of text. */}
        <p className="text-muted-foreground animate-in fade-in-0 fill-mode-backwards mx-auto flex max-w-md items-start gap-2 text-base delay-300">
          <Lightbulb aria-hidden className="mt-0.5 size-5 shrink-0" />
          {/* The minute may turn between the server and the browser. */}
          <span suppressHydrationWarning>
            {hintFor(address ?? pathname ?? "", now)}
          </span>
        </p>
      </div>
    </div>
  );
}
