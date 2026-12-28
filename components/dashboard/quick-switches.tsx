"use client";

import { useTransition } from "react";
import { useTheme } from "next-themes";
import { Moon, SlidersHorizontal, SquarePen } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/utils";
import { statKeys, STATS, type StatKey } from "./stat-choice";

export type QuickProps = {
  /** Whether an administrator is editing. Undefined for everyone else. */
  editing?: boolean;
  toggleEditing?: () => Promise<void>;
  /** The numbers in view. Undefined when there are none to choose from. */
  chosen?: StatKey[];
  onChoose: (chosen: StatKey[]) => void;
};

/**
 * What a student changes often, on every page: dark mode, admin editing, and
 * which of their numbers are in view. They stand at the foot of the sidebar,
 * and behind the student's picture on phones.
 */
export default function QuickSwitches({
  editing,
  toggleEditing,
  chosen,
  onChoose,
  narrow = false,
  side,
}: QuickProps & {
  /** Under each other and without words, for the narrow sidebar. */
  narrow?: boolean;
  /** Where the list of stats opens, so that it doesn't cover them. */
  side: "right" | "bottom";
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useHydrated();
  const [pending, start] = useTransition();
  const dark = hydrated && resolvedTheme === "dark";
  const look = (on = false) =>
    cn(
      "flex h-10 min-w-0 shrink-0 items-center justify-center gap-2 rounded-lg px-2 text-sm max-lg:h-11 [&>svg]:size-4.5 [&>svg]:shrink-0",
      on
        ? "bg-selected text-action font-semibold"
        : "text-muted-foreground hover:bg-muted",
    );
  return (
    <div
      role="group"
      aria-label="Quick settings"
      className={cn("flex gap-1", narrow && "flex-col")}
    >
      <button
        type="button"
        role="switch"
        aria-checked={dark}
        aria-label="Dark mode"
        title="Dark mode"
        onClick={() => setTheme(dark ? "light" : "dark")}
        className={cn(look(dark), !narrow && "flex-1")}
      >
        <Moon aria-hidden />
        {!narrow && (editing === undefined ? "Dark mode" : "Dark")}
      </button>
      {editing !== undefined && toggleEditing && (
        <button
          type="button"
          role="switch"
          // It shows the new state while the page follows.
          aria-checked={editing !== pending}
          aria-label="Admin editing"
          title="Admin editing"
          disabled={pending}
          onClick={() => start(toggleEditing)}
          className={cn(look(editing !== pending), !narrow && "flex-1")}
        >
          <SquarePen aria-hidden />
          {!narrow && "Admin"}
        </button>
      )}
      {chosen && (
        <Popover>
          <PopoverTrigger asChild>
            <button
              type="button"
              aria-label="Choose your stats"
              title="Choose your stats"
              className={cn(look(), !narrow && "w-10 max-lg:w-11")}
            >
              <SlidersHorizontal aria-hidden />
            </button>
          </PopoverTrigger>
          <PopoverContent
            side={side}
            align="end"
            className="grid w-56 gap-1 p-2"
          >
            <p className="text-muted-foreground px-2 py-1 text-sm">
              Stats to keep in view
            </p>
            {statKeys.map((key) => (
              <label
                key={key}
                className="hover:bg-muted flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-2 text-base lg:min-h-10"
              >
                <Checkbox
                  checked={chosen.includes(key)}
                  onCheckedChange={(on) =>
                    onChoose(
                      statKeys.filter((one) =>
                        one === key ? on === true : chosen.includes(one),
                      ),
                    )
                  }
                />
                {STATS[key]}
              </label>
            ))}
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
}
