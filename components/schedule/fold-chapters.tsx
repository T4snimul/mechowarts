"use client";

import { useState, type ComponentProps } from "react";
import Chapters from "./chapters";

/** Chapters that remember by themselves which of them are open. */
export default function FoldChapters({
  first,
  ...rest
}: Omit<ComponentProps<typeof Chapters>, "open" | "onOpen"> & {
  /** The places of those that are open at first. */
  first: number[];
}) {
  const [open, setOpen] = useState(() => new Set(first));
  return <Chapters {...rest} open={open} onOpen={setOpen} />;
}
