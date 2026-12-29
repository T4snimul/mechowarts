"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ComponentProps } from "react";

/** A pointer that only passes over a link is gone sooner than this. */
const PASSING = 60;

/**
 * A link that asks for its page, with the data, once somebody points at it. By
 * the time they press, most of the wait is over. Only for pages that change
 * nothing when they are read, and where a press shows by itself that the page is
 * loading, as in the menu.
 *
 * Until then it asks for nothing. Next would load the frame of every page in
 * sight, which was almost half the work of the server for a visit.
 *
 * With `cold` it only asks for that frame, for rows in a list.
 */
export default function WarmLink({
  cold = false,
  ...props
}: ComponentProps<typeof Link> & { cold?: boolean }) {
  const [warm, setWarm] = useState(false);
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(wait.current), []);
  // Cold again afterwards, or every refresh would load the page once more.
  const cool = () => {
    clearTimeout(wait.current);
    setWarm(false);
  };
  return (
    <Link
      {...props}
      prefetch={warm && (cold ? null : true)}
      onPointerEnter={({ pointerType }) => {
        // A finger that touches is already pressing.
        if (pointerType !== "mouse") return setWarm(true);
        wait.current = setTimeout(() => setWarm(true), PASSING);
      }}
      onPointerLeave={cool}
      onFocus={() => setWarm(true)}
      onBlur={cool}
    />
  );
}
