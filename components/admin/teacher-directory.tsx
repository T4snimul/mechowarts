"use client";

import faculty from "@/data/ruet-faculty.json";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useState } from "react";
import ConfirmAction from "@/components/shared/confirm-action";
import PageHeader from "@/components/shared/page-header";
import FilterPills from "@/components/shared/filter-pills";
import FoldSection, { FoldAll } from "@/components/shared/fold";
import { foldName } from "@/components/shared/fold-cookie";
import PersonCard from "@/components/shared/person-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SheetFooter } from "@/components/ui/sheet";
import {
  deleteTeacherProfileAction,
  updateTeacherProfileAction,
} from "@/lib/schedule/actions";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import { counted } from "@/lib/schedule/names";
import ProfilePicker from "./profile-picker";

export type DirectoryEntry = {
  name: string;
  fullName: string | null;
  version: number;
  ruetProfile?: string | null;
  /** No course has them, so the name can go. */
  unused?: boolean;
};

const profiles = new Map(faculty.map((p) => [p.profile, p]));
const departmentFold = (department: string) =>
  foldName("course teachers", department || "none");

export default function TeacherDirectory({
  directory,
  canEdit,
}: {
  directory: DirectoryEntry[];
  canEdit: boolean;
}) {
  const [editing, setEditing] = useState("");
  const action = useScheduleAction();
  const [search, setSearch] = useState("");
  const [unlinked, setUnlinked] = useState(false);

  const found = directory.filter((t) =>
    [t.name, t.fullName, profiles.get(t.ruetProfile ?? "")?.department]
      .join(" ")
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );
  const missing = found.filter((t) => !profiles.has(t.ruetProfile ?? ""));
  const rows = unlinked ? missing : found;
  const departmentOf = (t: DirectoryEntry) =>
    profiles.get(t.ruetProfile ?? "")?.department ?? "";
  // Those without a profile have no department, and come last.
  const departments = [...new Set(rows.map(departmentOf))].sort(
    (a, b) => Number(!a) - Number(!b) || a.localeCompare(b),
  );
  // Who looks for somebody sees them at once, not behind a folded part.
  const folds = departments.length > 1 && !search.trim();
  return (
    <section className="flex flex-col gap-6">
      <PageHeader
        title="Course teachers"
        detail="Names and RUET profiles used on every course and class."
        actions={
          <Button asChild variant="outline">
            <a
              href="https://www.ruet.ac.bd/teacher_list"
              target="_blank"
              rel="noopener noreferrer"
            >
              RUET faculty list <ExternalLink aria-hidden />
            </a>
          </Button>
        }
      />
      <div className="grid gap-3">
        <Input
          type="search"
          aria-label="Search teachers"
          placeholder="Name, initials or department"
          className="sm:max-w-md"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <FilterPills
          label="Show teachers"
          value={unlinked ? "missing" : ""}
          onChange={(value) => setUnlinked(!!value)}
          options={[
            { value: "", label: "Everyone", count: found.length },
            {
              value: "missing",
              label: "Without a RUET profile",
              count: missing.length,
            },
          ]}
        />
        {!rows.length && (
          <p className="text-muted-foreground text-base" role="status">
            {unlinked && found.length
              ? "Every teacher here has a RUET profile."
              : "No matching teachers. Try a name or department."}
          </p>
        )}
      </div>
      {folds ? (
        <div className="flex flex-col gap-4">
          <FoldAll
            names={departments.map(departmentFold)}
            className="-my-4 self-end"
          />
          {departments.map((department) => {
            const some = rows.filter((t) => departmentOf(t) === department);
            return (
              <FoldSection
                key={department}
                name={departmentFold(department)}
                title={department || "Without a RUET profile"}
                note={counted(some.length, "teacher")}
              >
                {cards(some)}
              </FoldSection>
            );
          })}
        </div>
      ) : (
        cards(rows)
      )}
    </section>
  );

  function cards(some: DirectoryEntry[]) {
    return (
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,16rem),1fr))] gap-3">
        {some.map((t) => {
          const profile = profiles.get(t.ruetProfile ?? "");
          return (
            <li key={t.name} className="min-w-0">
              <PersonCard
                name={t.fullName || t.name}
                photo={profile?.photo}
                unfinished={!profile}
                detail={
                  <>
                    {t.fullName && t.fullName !== t.name && t.name + " · "}
                    {profile
                      ? profile.designation + ", " + profile.department
                      : "No RUET profile chosen"}
                  </>
                }
                open={editing === t.name}
                onOpenChange={(open) => {
                  if (action.pending) return;
                  action.setError(null);
                  setEditing(open ? t.name : "");
                }}
              >
                {profile && (
                  <Button asChild variant="outline">
                    <a href={profile.profile} target="_blank" rel="noreferrer">
                      RUET profile <ArrowUpRight aria-hidden />
                    </a>
                  </Button>
                )}
                {canEdit && editForm(t)}
              </PersonCard>
            </li>
          );
        })}
      </ul>
    );
  }

  function editForm(t: DirectoryEntry) {
    return (
      <form
        key={t.name}
        className="flex flex-1 flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          void action.run(
            () =>
              updateTeacherProfileAction({
                name: t.name,
                fullName: String(form.get("fullName")),
                ruetProfile: String(form.get("profile")) || null,
                expectedVersion: t.version,
              }),
            () => setEditing(""),
          );
        }}
      >
        <div>
          <h3 className="text-section">Edit</h3>
          <p className="text-muted-foreground text-sm">
            Changes show in every series.
          </p>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="teacher-name">Full name</Label>
          <Input
            id="teacher-name"
            name="fullName"
            required
            defaultValue={t.fullName ?? ""}
            maxLength={160}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="teacher-profile">RUET profile</Label>
          <ProfilePicker
            id="teacher-profile"
            name="profile"
            defaultValue={t.ruetProfile ?? ""}
          />
        </div>
        <SheetFooter>
          <ActionError error={action.error} className="w-full" />
          <Button disabled={action.pending}>
            {action.pending ? "Saving…" : "Save"}
          </Button>
          {t.unused && (
            <ConfirmAction
              title={`Delete ${t.name}?`}
              description="No course has this teacher. The name leaves the list."
              confirm="Delete"
              onConfirm={() =>
                void action.run(
                  () => deleteTeacherProfileAction({ name: t.name }),
                  () => setEditing(""),
                )
              }
            >
              <Button
                type="button"
                variant="ghost"
                className="text-destructive"
                disabled={action.pending}
              >
                Delete teacher
              </Button>
            </ConfirmAction>
          )}
        </SheetFooter>
      </form>
    );
  }
}
