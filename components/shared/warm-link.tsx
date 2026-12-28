"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ComponentProps } from "react";

/** A pointer that only passes over a link is gone sooner than this. */
const PASSING = 60;

/**
 * A link that asks for its page, with the data, once somebody points at it. By
 * the time they press, most of the wait is over. Only for pages that change
 * nothing when they are read.
 */
export default function WarmLink(props: ComponentProps<typeof Link>) {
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
      prefetch={warm || null}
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
