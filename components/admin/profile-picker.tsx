"use client";

import { useState } from "react";
import SearchChoice from "@/components/shared/search-choice";
import faculty from "@/data/ruet-faculty.json";

const options = faculty.map(({ profile, fullName, department }) => ({
  value: profile,
  words: fullName + " " + department,
  label: (
    <span className="min-w-0">
      {fullName}
      <span className="text-muted-foreground block">{department}</span>
    </span>
  ),
}));

/** Picks one of the RUET profiles by name or department, in a form or a row. */
export default function ProfilePicker({
  id,
  name,
  defaultValue = "",
  onChange,
}: {
  id: string;
  /** Of the field, inside a form. */
  name?: string;
  defaultValue?: string;
  onChange?: (profile: string) => void;
}) {
  const [value, setValue] = useState(defaultValue);
  const chosen = faculty.find(({ profile }) => profile === value);
  return (
    <>
      {name && <input type="hidden" name={name} value={value} />}
      <SearchChoice
        id={id}
        search="Search RUET profiles"
        placeholder="Name or department"
        options={options}
        none="Not chosen"
        empty="Nobody has this name or department."
        value={value}
        onChange={(next) => {
          setValue(next);
          onChange?.(next);
        }}
      >
        <span className="truncate">
          {chosen ? `${chosen.fullName} · ${chosen.department}` : "Not chosen"}
        </span>
      </SearchChoice>
    </>
  );
}
