"use client";

import SearchChoice from "@/components/shared/search-choice";
import type { TeacherView } from "@/lib/schedule/types";
import TeacherNames from "./teacher-names";

export default function MeetingTeacherPicker({
  id,
  teachers,
  value,
  onChange,
  optional = false,
}: {
  id: string;
  teachers: TeacherView[];
  value: string;
  onChange: (id: string) => void;
  optional?: boolean;
}) {
  const selected = teachers.find((t) => t.id === value);
  return (
    <SearchChoice
      id={id}
      search="Search teachers"
      options={teachers.map((t) => ({
        value: t.id,
        // A paper timetable only has their letters.
        words: `${t.teacherName} ${t.shortName ?? ""}`,
        label: <TeacherNames teachers={[t]} />,
      }))}
      none={optional ? "None" : undefined}
      empty="No matching teachers"
      value={value}
      onChange={onChange}
      disabled={!teachers.length}
    >
      {selected ? (
        <TeacherNames teachers={[selected]} className="flex-nowrap" />
      ) : (
        <span>{optional ? "None" : "Choose teacher"}</span>
      )}
    </SearchChoice>
  );
}
