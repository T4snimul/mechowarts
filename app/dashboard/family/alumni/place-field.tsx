"use client";

import { useEffect, useId, useState } from "react";
import { MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import type { Place } from "@/lib/alumni/places";
import { fullPlace } from "@/lib/alumni/words";
import { cn } from "@/lib/utils";

/** Finds a city while somebody types, and only takes one from the list. */
export default function PlaceField({
  id,
  first = "",
  onChange,
}: {
  id: string;
  /** The city that is saved now. */
  first?: string;
  /** The key of the chosen city. Nothing while none is chosen. */
  onChange: (key: string | undefined) => void;
}) {
  const list = useId();
  const [text, setText] = useState(first);
  const [chosen, setChosen] = useState(first);
  const [typed, setTyped] = useState("");
  const [found, setFound] = useState<{ typed: string; places: Place[] }>();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (typed.length < 2) return;
    const stop = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          "/api/places?q=" + encodeURIComponent(typed),
          { signal: stop.signal },
        );
        if (!response.ok) return;
        setFound({ typed, places: await response.json() });
        setActive(0);
      } catch {
        // Typing on asks again.
      }
    }, 200);
    return () => {
      clearTimeout(timer);
      stop.abort();
    };
  }, [typed]);

  const places = typed.length > 1 ? found?.places : undefined;
  const open = !!places;
  function choose(place: Place) {
    setText(fullPlace(place));
    setChosen(fullPlace(place));
    setTyped("");
    onChange(place.key);
  }

  return (
    <div className="relative">
      <Input
        id={id}
        role="combobox"
        aria-expanded={open}
        aria-controls={list}
        aria-autocomplete="list"
        aria-activedescendant={
          open && places.length ? list + "-" + active : undefined
        }
        autoComplete="off"
        required
        placeholder="Dhaka, Rooppur or Munich"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          setTyped(event.target.value.trim());
          onChange(undefined);
        }}
        // Typing then replaces a chosen city. Half a name stays to go on with.
        onFocus={(event) => {
          if (text === chosen) event.target.select();
        }}
        onBlur={() => setTyped("")}
        onKeyDown={(event) => {
          if (!open) return;
          const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
          if (step && places.length) {
            event.preventDefault();
            setActive((active + step + places.length) % places.length);
          } else if (event.key === "Enter" && places[active]) {
            event.preventDefault();
            choose(places[active]);
          } else if (event.key === "Escape") {
            // Only the list closes, not the panel it is in.
            event.stopPropagation();
            setTyped("");
          }
        }}
      />
      {open && !places.length && (
        <p role="status" className="text-muted-foreground mt-2 text-sm">
          No city found. Choose the nearest one from the list.
        </p>
      )}
      <ul
        id={list}
        role="listbox"
        aria-label="Cities"
        className={cn(
          "bg-popover border-line absolute inset-x-0 top-full z-10 mt-1 max-h-72 overflow-y-auto rounded-lg border p-1 shadow-(--shadow-float)",
          (!open || !places.length) && "hidden",
        )}
      >
        {places?.map((place, i) => (
          <li
            key={place.key}
            id={list + "-" + i}
            role="option"
            aria-selected={i === active}
            // Before the field loses focus, which closes the list.
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => choose(place)}
            onPointerMove={() => setActive(i)}
            className={cn(
              "flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-3 text-base",
              i === active && "bg-selected",
            )}
          >
            <MapPin
              aria-hidden
              className="text-muted-foreground size-4 shrink-0"
            />
            <span className="min-w-0 wrap-anywhere">{fullPlace(place)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
