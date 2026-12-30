"use client";

import { useId, type ComponentProps } from "react";
import { Input } from "@/components/ui/input";
import { DISTRICTS } from "@/lib/districts";

/** A place, usually a district. The districts are offered while typing. */
export default function DistrictInput(props: ComponentProps<typeof Input>) {
  const list = useId();
  return (
    <>
      <Input autoComplete="off" maxLength={160} {...props} list={list} />
      <datalist id={list}>
        {DISTRICTS.map((name) => (
          <option key={name} value={name} />
        ))}
      </datalist>
    </>
  );
}
