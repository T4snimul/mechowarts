"use client";

import { useTransition } from "react";
import { Shield } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export default function EditingShield({
  editing,
  toggleEditing,
}: {
  editing: boolean;
  toggleEditing: () => Promise<void>;
}) {
  const [pending, start] = useTransition();
  const active = editing !== pending;
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            role="switch"
            aria-label="Editing controls"
            aria-checked={active}
            disabled={pending}
            onClick={() => start(toggleEditing)}
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-lg max-lg:size-11",
              active
                ? "bg-selected text-action"
                : "text-muted-foreground hover:bg-muted",
            )}
          >
            <Shield
              aria-hidden
              className={cn("size-5", active && "fill-current")}
            />
          </button>
        </TooltipTrigger>
        <TooltipContent sideOffset={6}>
          {active
            ? "Hide editing controls for your role"
            : "Show editing controls for your role"}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
