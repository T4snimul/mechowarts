"use client";

import faculty from "@/data/ruet-faculty.json";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useId, useState } from "react";
import ConfirmAction from "@/components/shared/confirm-action";
import PageHeader from "@/components/shared/page-header";
import Block from "@/components/shared/block";
import { CourseTag } from "@/components/shared/course-part";
import TeacherAvatar from "@/components/schedule/teacher-avatar";
import FoldSection, { FoldAll } from "@/components/shared/fold";
import { foldName } from "@/components/shared/fold-cookie";
import PersonCard from "@/components/shared/person-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  deleteTeacherProfileAction,
  updateTeacherProfileAction,
} from "@/lib/schedule/actions";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import { counted } from "@/lib/schedule/names";
import { cn } from "@/lib/utils";
import ProfilePicker from "./profile-picker";

export type DirectoryEntry = {
  name: string;
  fullName: string | null;
  version: number;
  ruetProfile?: string | null;
  /** No course has them, so the name can go. */
  unused?: boolean;
  /** The codes of their courses in the semesters that run now. */
  teaches?: string[];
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

  const words = search.trim().toLowerCase();
  const found = directory.filter((t) =>
    [
      t.name,
      t.fullName,
      profiles.get(t.ruetProfile ?? "")?.department,
      ...(t.teaches ?? []),
    ]
      .join(" ")
      .toLowerCase()
      .includes(words),
  );
  const linked = (t: DirectoryEntry) => profiles.has(t.ruetProfile ?? "");
  const missing = found.filter((t) => !linked(t));
  const rows = found.filter(linked);
  const open = directory.filter((t) => !linked(t)).length;
  const departmentOf = (t: DirectoryEntry) =>
    profiles.get(t.ruetProfile ?? "")?.department ?? "";
  const departments = [...new Set(rows.map(departmentOf))].sort();
  // Who looks for somebody sees them at once, not behind a folded part.
  const folds = departments.length > 1 && !words;
  const chosen = missing.find((t) => t.name === editing);
  const turn = (name: string) => {
    if (action.pending) return;
    action.setError(null);
    setEditing(name);
  };
  return (
    <div className="stack">
      <PageHeader
        title={
          open
            ? counted(open, "teacher") +
              (open === 1 ? " needs" : " need") +
              " a RUET profile"
            : directory.length
              ? "Every teacher has a RUET profile"
              : "No teachers yet"
        }
        detail="A profile adds the picture, position and contact to every course and class."
        actions={
          <>
            <Button asChild variant="outline">
              <a
                href="https://www.ruet.ac.bd/teacher_list"
                target="_blank"
                rel="noopener noreferrer"
              >
                RUET faculty list <ExternalLink aria-hidden />
              </a>
            </Button>
            <Input
              type="search"
              aria-label="Search teachers"
              placeholder="Name, course or department"
              className="bg-sheet w-full sm:w-64"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </>
        }
      />
      {!found.length && (
        <Block>
          <p className="text-muted-foreground text-base" role="status">
            {directory.length
              ? "No matching teachers. Try a name or department."
              : "They appear here once a course has one."}
          </p>
        </Block>
      )}
      {!!missing.length && (
        <Block
          title={
            canEdit ? "Choose a profile for these" : "Without a RUET profile"
          }
          aside={counted(missing.length, "name")}
          className="@container"
        >
          <div
            aria-hidden
            className={cn(
              columns,
              "text-muted-foreground border-ink border-b px-3 pb-2 text-sm font-medium @max-3xl:hidden",
            )}
          >
            <span>In the timetable</span>
            <span>Teaches</span>
            <span>RUET profile</span>
          </div>
          <ul className="divide-line divide-y @max-3xl:border-t">
            {missing.map((t) => (
              <MissingRow
                key={t.name + t.version}
                teacher={t}
                canEdit={canEdit}
                onOpen={() => turn(t.name)}
              />
            ))}
          </ul>
        </Block>
      )}
      {!!rows.length && (
        <Block
          title="With a RUET profile"
          aside={
            folds ? (
              <FoldAll names={departments.map(departmentFold)} />
            ) : (
              counted(rows.length, "teacher")
            )
          }
        >
          {folds ? (
            <div className="grid gap-4">
              {departments.map((department) => {
                const some = rows.filter((t) => departmentOf(t) === department);
                return (
                  <FoldSection
                    key={department}
                    name={departmentFold(department)}
                    title={department}
                    note={counted(some.length, "teacher")}
                    look="part"
                  >
                    {cards(some)}
                  </FoldSection>
                );
              })}
            </div>
          ) : (
            cards(rows)
          )}
        </Block>
      )}
      <Sheet open={!!chosen} onOpenChange={() => turn("")}>
        {chosen && (
          <SheetContent className="overflow-y-auto sm:max-w-md">
            <SheetHeader className="gap-4 pb-4">
              <TeacherAvatar size="xl" name={chosen.fullName || chosen.name} />
              <div className="grid gap-1 wrap-anywhere">
                <SheetTitle className="text-title">
                  {chosen.fullName || chosen.name}
                </SheetTitle>
                <SheetDescription className="text-muted-foreground text-base">
                  {chosen.fullName &&
                    chosen.fullName !== chosen.name &&
                    chosen.name + " · "}
                  No RUET profile chosen
                </SheetDescription>
              </div>
            </SheetHeader>
            <SheetBody>{canEdit && editForm(chosen)}</SheetBody>
          </SheetContent>
        )}
      </Sheet>
    </div>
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
                detail={
                  <>
                    {t.fullName && t.fullName !== t.name && t.name + " · "}
                    {profile?.designation}, {profile?.department}
                  </>
                }
                open={editing === t.name}
                onOpenChange={(open) => turn(open ? t.name : "")}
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

const columns =
  "@3xl:grid @3xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1.3fr)_minmax(0,2fr)_8.5rem] @3xl:items-center @3xl:gap-4";

/** A name from the timetable that waits for its profile on the RUET site. */
function MissingRow({
  teacher: t,
  canEdit,
  onOpen,
}: {
  teacher: DirectoryEntry;
  canEdit: boolean;
  onOpen: () => void;
}) {
  const [profile, setProfile] = useState("");
  const action = useScheduleAction(profile);
  const name = t.fullName || t.name;
  const id = useId();
  return (
    <li
      className={cn(columns, "flex flex-wrap gap-3 py-3 text-base @3xl:px-3")}
    >
      <div className="min-w-0 @max-3xl:w-full">
        <p className="text-ink font-semibold wrap-anywhere">{name}</p>
        {name !== t.name && (
          <p className="text-muted-foreground text-sm">{t.name}</p>
        )}
      </div>
      <div className="flex min-w-0 flex-wrap gap-1.5">
        {t.teaches?.length ? (
          t.teaches.map((code) => <CourseTag key={code} code={code} />)
        ) : (
          <span className="text-muted-foreground text-sm">
            {t.unused ? "No course" : "Nothing at the moment"}
          </span>
        )}
      </div>
      {canEdit ? (
        <>
          <div className="min-w-0 @max-3xl:w-full">
            <Label htmlFor={id} className="sr-only">
              RUET profile of {name}
            </Label>
            <ProfilePicker id={id} onChange={setProfile} />
            <ActionError error={action.error} className="mt-2" />
          </div>
          <div className="flex items-center justify-end gap-1 @max-3xl:ml-auto">
            {profile && (
              <Button
                size="sm"
                variant="outline"
                disabled={action.pending}
                aria-label={"Save the profile of " + name}
                onClick={() =>
                  void action.run(() =>
                    updateTeacherProfileAction({
                      name: t.name,
                      fullName: name,
                      ruetProfile: profile,
                      expectedVersion: t.version,
                    }),
                  )
                }
              >
                Save
              </Button>
            )}
            <Button
              size="sm"
              variant="ghost"
              className="text-action"
              aria-label={"Edit " + name}
              onClick={onOpen}
            >
              Edit
            </Button>
          </div>
        </>
      ) : (
        <p className="text-muted-foreground">Not chosen yet</p>
      )}
    </li>
  );
}
