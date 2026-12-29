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

/** Picks one of the RUET profiles by name or department, inside a form. */
export default function ProfilePicker({
  id,
  name,
  defaultValue,
}: {
  id: string;
  name: string;
  defaultValue: string;
}) {
  const [value, setValue] = useState(defaultValue);
  const chosen = faculty.find(({ profile }) => profile === value);
  return (
    <>
      <input type="hidden" name={name} value={value} />
      <SearchChoice
        id={id}
        search="Search RUET profiles"
        placeholder="Name or department"
        options={options}
        none="Not chosen"
        empty="Nobody has this name or department."
        value={value}
        onChange={setValue}
      >
        <span className="truncate">
          {chosen ? `${chosen.fullName} · ${chosen.department}` : "Not chosen"}
        </span>
      </SearchChoice>
    </>
  );
}
