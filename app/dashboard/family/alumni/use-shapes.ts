"use client";
import { useEffect, useState } from "react";

type Name = "land" | "borders" | "home" | "divisions" | "rivers";
export type Shapes = Record<Name, Path2D>;
let loading: Promise<Shapes> | undefined;

async function load() {
  const response = await fetch("/map/world.json");
  if (!response.ok) throw new Error("The map could not be loaded.");
  const paths: Record<Name, string> = await response.json();
  return Object.fromEntries(
    Object.entries(paths).map(([name, path]) => [name, new Path2D(path)]),
  ) as Shapes;
}

/** The drawing of the world. The pins work without it, and before it is there. */
export function useShapes() {
  const [shapes, setShapes] = useState<Shapes | null>(null);
  useEffect(() => {
    let left = false;
    loading ??= load();
    loading.then(
      (shapes) => !left && setShapes(shapes),
      // The next visit tries again.
      () => (loading = undefined),
    );
    return () => {
      left = true;
    };
  }, []);
  return shapes;
}
