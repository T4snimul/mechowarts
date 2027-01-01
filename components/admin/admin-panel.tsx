"use client";
import ConfirmAction from "@/components/shared/confirm-action";
import Block from "@/components/shared/block";
import Tag from "@/components/shared/tag";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { GraduationCap, UserPlus, Plus, X } from "lucide-react";
import { useState, type ReactNode } from "react";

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
import { isWaiting } from "@/lib/roll-rules";
import type { RoleAssignment, StudentRole } from "@/lib/schedule/types";
import { cn } from "@/lib/utils";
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
  onOpen,
}: {
  series: string[];
  /** Series with nothing in them, which can be deleted. */
  empty?: string[];
  /** Series whose students are on the Alumni page. */
  graduated?: string[];
  roles: RoleAssignment[];
  users: RegisteredUser[];
  /** Shows the accounts of a series. */
  onOpen?: (code: string) => void;
}) {
  const [creating, setCreating] = useState(false);
  const [typed, setTyped] = useState("");
  const [notice, setNotice] = useState("");
  const action = useScheduleAction(typed);
  const people = new Map(users.map((user) => [user.roll, user]));
  const groups = [...series]
    .sort()
    .reverse()
    .map((code) => ({
      code,
      members: roles.filter((role) => role.seriesCode === code),
    }));
  return (
    <Block
      id="series"
      title="Series and who runs them"
      guide="roles"
      className="scroll-mt-4"
      aside={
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
            <Plus aria-hidden />
            Add series
          </Button>
          {!!series.length && (
            <AssignRole users={users} series={series} onAssigned={setNotice}>
              <Button size="sm" variant="outline">
                <UserPlus aria-hidden />
                Assign role
              </Button>
            </AssignRole>
          )}
        </div>
      }
    >
      {!creating && <ActionError error={action.error} />}
      {notice && (
        <p role="status" className="text-action pb-3 text-sm">
          {notice}
        </p>
      )}
      {!series.length ? (
        <p className="text-muted-foreground py-4 text-base">
          Add a series to get started.
        </p>
      ) : (
        <div className="@container">
          <div
            aria-hidden
            className={cn(
              columns,
              "text-muted-foreground border-ink border-b px-3 pb-2 text-sm font-medium @max-4xl:hidden",
            )}
          >
            <span>Series</span>
            <span>Accounts</span>
            <span>Class representative</span>
            <span>Lessons and slides</span>
          </div>
          <ul className="divide-line divide-y">
            {groups.map(({ code, members }) => {
              const gone = graduated.includes(code);
              const count = users.filter(
                (user) => !isWaiting(user) && user.roll.startsWith(code),
              ).length;
              return (
                <li
                  key={code}
                  className={cn(
                    columns,
                    "flex flex-wrap gap-x-4 gap-y-2 py-3 text-base @4xl:px-3",
                  )}
                >
                  <h3 className="text-ink text-base font-semibold">
                    {code} Series
                  </h3>
                  <p className="text-muted-foreground tabular-nums @max-4xl:ml-auto">
                    {count}
                    <span className="@4xl:sr-only">
                      {count === 1 ? " account" : " accounts"}
                    </span>
                  </p>
                  {(["cr", "cm"] as const).map((role) => (
                    <div key={role} className="w-full min-w-0">
                      <p className="text-muted-foreground text-sm @4xl:sr-only">
                        {ROLE_LABELS[role]}
                      </p>
                      <Holders
                        code={code}
                        role={role}
                        rolls={members
                          .filter((member) => member.role === role)
                          .map(({ roll }) => roll)}
                        people={people}
                        needed={!gone}
                        action={action}
                        onNotice={setNotice}
                        choose={
                          <AssignRole
                            users={users}
                            series={series}
                            role={role}
                            seriesCode={code}
                            onAssigned={setNotice}
                          >
                            <button
                              type="button"
                              className="section-link text-base"
                              aria-label={`Choose a ${ROLE_LABELS[role].toLowerCase()} for ${code} Series`}
                            >
                              Choose someone
                            </button>
                          </AssignRole>
                        }
                      />
                    </div>
                  ))}
                  <div className="flex flex-wrap items-center gap-x-1 @max-4xl:w-full @4xl:justify-end">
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
                          className="text-danger @max-4xl:-ml-3"
                          disabled={action.pending}
                        >
                          Delete series
                        </Button>
                      </ConfirmAction>
                    )}
                    <Graduated
                      code={code}
                      graduated={gone}
                      action={action}
                      onDone={setNotice}
                    />
                    {onOpen && count > 0 && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-action"
                        aria-label={`Open the list of ${code} Series`}
                        onClick={() => onOpen(code)}
                      >
                        Open list
                      </Button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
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
    </Block>
  );
}

const columns =
  "@4xl:grid @4xl:grid-cols-[6rem_5rem_minmax(0,1.2fr)_minmax(0,1.2fr)_minmax(15rem,1fr)] @4xl:items-center @4xl:gap-4";

/** Who has one role in a series, or the way to choose them. */
function Holders({
  code,
  role,
  rolls,
  people,
  needed,
  choose,
  action,
  onNotice,
}: {
  code: string;
  role: StudentRole;
  rolls: string[];
  people: Map<string, RegisteredUser>;
  /** A series that graduated needs nobody new. */
  needed: boolean;
  choose: ReactNode;
  action: ReturnType<typeof useScheduleAction>;
  onNotice: (notice: string) => void;
}) {
  const label = ROLE_LABELS[role].toLowerCase();
  if (!rolls.length)
    return needed ? (
      choose
    ) : (
      <p className="text-muted-foreground">Not needed</p>
    );
  return (
    <ul className="grid gap-1">
      {rolls.map((roll) => {
        const person = people.get(roll);
        const name = person?.name ?? roll;
        return (
          <li key={roll} className="flex items-center gap-2">
            <TeacherAvatar name={name} photo={person?.image ?? undefined} />
            <span className="min-w-0 wrap-anywhere">{name}</span>
            <ConfirmAction
              title={"Remove " + label + "?"}
              description={`${name} will lose this role for ${code} Series. Their account stays active.`}
              confirm="Remove"
              onConfirm={() => {
                onNotice("");
                void action.run(
                  () => removeRoleAction({ roll, role, seriesCode: code }),
                  () =>
                    onNotice(
                      `${name} is no longer a ${label} for ${code} Series.`,
                    ),
                );
              }}
            >
              <Button
                size="icon-sm"
                variant="ghost"
                className="text-muted-foreground max-lg:size-11"
                disabled={action.pending}
                title="Remove"
                aria-label={"Remove " + name + " as " + label}
              >
                <X />
              </Button>
            </ConfirmAction>
          </li>
        );
      })}
    </ul>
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
      <span className="flex flex-wrap items-center gap-x-1">
        <Tag>Graduated</Tag>
        <Button
          size="sm"
          variant="ghost"
          disabled={action.pending}
          aria-label={`${code} Series has not graduated`}
          onClick={change}
        >
          Undo
        </Button>
      </span>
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
        className="text-muted-foreground @max-4xl:-ml-3"
        disabled={action.pending}
        aria-label={`Mark ${code} Series as graduated`}
      >
        <GraduationCap aria-hidden />
        Mark as graduated
      </Button>
    </ConfirmAction>
  );
}
