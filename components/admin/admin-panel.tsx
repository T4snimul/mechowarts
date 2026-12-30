"use client";
import ConfirmAction from "@/components/shared/confirm-action";
import FoldSection from "@/components/shared/fold";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { GraduationCap, UserPlus, Plus, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ROLE_LABELS } from "@/constants";
import { setGraduated } from "@/lib/alumni/actions";
import {
  createSeriesAction,
  deleteSeriesAction,
  removeRoleAction,
} from "@/lib/schedule/actions";
import type { RoleAssignment } from "@/lib/schedule/types";
import type { RegisteredUser } from "@/lib/student-directory";

import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import TeacherAvatar from "@/components/schedule/teacher-avatar";
import AssignRole from "./assign-role";

export default function AdminPanel({
  series,
  empty = [],
  graduated = [],
  roles,
  users,
}: {
  series: string[];
  /** Series with nothing in them, which can be deleted. */
  empty?: string[];
  /** Series whose students are on the Alumni page. */
  graduated?: string[];
  roles: RoleAssignment[];
  users: RegisteredUser[];
}) {
  const [creating, setCreating] = useState(false);
  const [typed, setTyped] = useState("");
  const [notice, setNotice] = useState("");
  const action = useScheduleAction(typed);
  const people = new Map(users.map((user) => [user.roll, user]));
  const groups = series.map((code) => ({
    code,
    members: roles.filter((role) => role.seriesCode === code),
  }));
  return (
    <FoldSection
      id="series"
      name="users-series"
      title="Who runs each series"
      note={series.length ? `${series.length} series` : undefined}
      guide="roles"
      className="flex flex-col gap-4"
    >
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            action.setError(null);
            setTyped("");
            setCreating(true);
            setNotice("");
          }}
        >
          <Plus />
          Add series
        </Button>
        {!!series.length && (
          <AssignRole users={users} series={series} onAssigned={setNotice}>
            <Button size="sm" variant="outline">
              <UserPlus />
              Assign role
            </Button>
          </AssignRole>
        )}
      </div>
      {!creating && <ActionError error={action.error} />}
      {notice && (
        <p role="status" className="text-primary text-sm">
          {notice}
        </p>
      )}
      {!series.length ? (
        <p className="text-muted-foreground border-line border-y py-6 text-base">
          Add a series to get started.
        </p>
      ) : (
        <div className="grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-1">
          {groups.map(({ code, members }) => (
            <section key={code} className="border-line rounded-xl border p-4">
              <h3 className="text-ink mb-2 text-base font-semibold">
                {code} Series
              </h3>
              {!members.length && (
                <p className="text-muted-foreground text-base">
                  Nobody has a role yet.
                </p>
              )}
              <div className="flex flex-wrap items-center gap-x-3">
                <Graduated
                  code={code}
                  graduated={graduated.includes(code)}
                  action={action}
                  onDone={setNotice}
                />
                {empty.includes(code) && (
                  <ConfirmAction
                    title={`Delete ${code} Series?`}
                    description="It has no semester, account or role. You can add it again."
                    confirm="Delete"
                    onConfirm={() => {
                      setNotice("");
                      void action.run(
                        () => deleteSeriesAction({ code }),
                        () => setNotice(`${code} Series is deleted.`),
                      );
                    }}
                  >
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive -ml-3"
                      disabled={action.pending}
                    >
                      Delete series
                    </Button>
                  </ConfirmAction>
                )}
              </div>
              <ul className="grid gap-1 empty:hidden">
                {members.map(({ roll, role }) => {
                  const label = ROLE_LABELS[role];
                  const person = people.get(roll);
                  const name = person?.name ?? roll;
                  return (
                    <li
                      key={role + roll}
                      className="flex items-center gap-3 py-1 text-base"
                    >
                      <TeacherAvatar
                        size="md"
                        name={name}
                        photo={person?.image ?? undefined}
                      />
                      <span className="min-w-0 flex-1 wrap-anywhere">
                        <span className="font-medium">{name}</span>
                        <span className="text-muted-foreground block text-sm tabular-nums">
                          {label}
                        </span>
                      </span>
                      <ConfirmAction
                        title={"Remove " + label.toLowerCase() + "?"}
                        description={
                          name +
                          " will lose this role for " +
                          code +
                          " Series. Their account stays active."
                        }
                        confirm="Remove"
                        onConfirm={() => {
                          setNotice("");
                          void action.run(
                            () =>
                              removeRoleAction({
                                roll,
                                role,
                                seriesCode: code,
                              }),
                            () =>
                              setNotice(
                                name +
                                  " is no longer a " +
                                  label.toLowerCase() +
                                  " for " +
                                  code +
                                  " Series.",
                              ),
                          );
                        }}
                      >
                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-muted-foreground"
                          disabled={action.pending}
                          title="Remove"
                          aria-label={
                            "Remove " + name + " as " + label.toLowerCase()
                          }
                        >
                          <X />
                        </Button>
                      </ConfirmAction>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
      <Dialog
        open={creating}
        onOpenChange={(open) => {
          if (!open && !action.pending) {
            setCreating(false);
            action.setError(null);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add a series</DialogTitle>
            <DialogDescription>
              Use the first two digits of the roll numbers.
            </DialogDescription>
          </DialogHeader>
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              void action.run(
                () => createSeriesAction({ code: typed }),
                () => {
                  setNotice(
                    `${typed} Series is added. Assign a class representative, or add its first semester on Semesters.`,
                  );
                  setCreating(false);
                },
              );
            }}
          >
            <Label htmlFor="code">Series code</Label>
            <Input
              id="code"
              name="code"
              inputMode="numeric"
              required
              pattern="[0-9]{2}"
              maxLength={2}
              placeholder="26"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
            />
            <ActionError error={action.error} />
            <Button disabled={action.pending}>
              {action.pending ? "Saving…" : "Add series"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </FoldSection>
  );
}

/** Moves a series to the Alumni page when it finishes, and back again. */
function Graduated({
  code,
  graduated,
  action,
  onDone,
}: {
  code: string;
  graduated: boolean;
  action: ReturnType<typeof useScheduleAction>;
  onDone: (notice: string) => void;
}) {
  const change = () => {
    onDone("");
    void action.run(
      () => setGraduated({ code, graduated: !graduated }),
      () =>
        onDone(
          graduated
            ? `${code} Series is back among the students.`
            : `${code} Series is on the Alumni page now. Its students can add where they work.`,
        ),
    );
  };
  if (graduated)
    return (
      <p className="flex flex-wrap items-center gap-x-2 text-base">
        <GraduationCap aria-hidden className="text-muted-foreground size-5" />
        Graduated
        <Button
          size="sm"
          variant="ghost"
          disabled={action.pending}
          aria-label={`${code} Series has not graduated`}
          onClick={change}
        >
          Undo
        </Button>
      </p>
    );
  return (
    <ConfirmAction
      title={`Has ${code} Series graduated?`}
      description="Its students move from Students to Alumni, and can put where they work on the map. Nothing is deleted, and you can undo it here."
      confirm="Mark as graduated"
      tone="default"
      onConfirm={change}
    >
      <Button
        size="sm"
        variant="ghost"
        className="text-action -ml-3"
        disabled={action.pending}
        aria-label={`Mark ${code} Series as graduated`}
      >
        <GraduationCap aria-hidden />
        Mark as graduated
      </Button>
    </ConfirmAction>
  );
}
