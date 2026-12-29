"use client";

import { useState, type ReactNode } from "react";
import { ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type Option = {
  value: string;
  /** Everything a search can find it by. */
  words: string;
  label: ReactNode;
};

/** Chooses one from a list to search in, where `Choice` would be too long. */
export default function SearchChoice({
  id,
  search,
  placeholder = search,
  options,
  none,
  empty,
  value,
  onChange,
  disabled,
  children,
}: {
  /** Of the button, for its `Label`. */
  id: string;
  /** What the search box is called. */
  search: string;
  placeholder?: string;
  options: Option[];
  /** What it is called to choose nobody, where that is possible. */
  none?: string;
  /** What to say when a search finds nothing. */
  empty: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  /** What is chosen now. */
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = options.filter((option) => {
    const text = option.words.toLowerCase();
    return words.every((word) => text.includes(word));
  });
  function choose(next: string) {
    setOpen(false);
    onChange(next);
  }
  return (
    <Popover
      // A dialog around it would stop its list from scrolling.
      modal
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        setQuery("");
      }}
    >
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          className="w-full min-w-0 justify-between"
          disabled={disabled}
        >
          {children}
          <ChevronsUpDown aria-hidden />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-(--radix-popover-trigger-width) gap-0 overflow-hidden rounded-lg p-0"
      >
        <Command
          label={search}
          // It starts at what is chosen now.
          defaultValue={value || NONE}
          shouldFilter={false}
        >
          <CommandInput
            placeholder={placeholder}
            value={query}
            onValueChange={setQuery}
          />
          <CommandList className="max-h-[min(16rem,calc(var(--radix-popover-content-available-height)-4rem))] overscroll-contain">
            <CommandEmpty>{empty}</CommandEmpty>
            <CommandGroup>
              {none && !words.length && (
                <CommandItem
                  value={NONE}
                  checked={!value}
                  onSelect={() => choose("")}
                >
                  {none}
                </CommandItem>
              )}
              {found.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.value}
                  checked={option.value === value}
                  onSelect={() => choose(option.value)}
                >
                  {option.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

const NONE = "none";
