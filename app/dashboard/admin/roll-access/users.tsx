"use client";
import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  KeyRound,
  LogIn,
  ShieldCheck,
  UserPlus,
  UserRound,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SheetFooter } from "@/components/ui/sheet";
import NewPasswordForm from "@/components/new-password-form";
import FilterPills from "@/components/shared/filter-pills";
import FoldSection, { FoldAll } from "@/components/shared/fold";
import PersonCard from "@/components/shared/person-card";
import PersonDetails from "@/components/shared/person-details";
import AdminPanel from "@/components/admin/admin-panel";
import Block from "@/components/shared/block";
import { ROLE_LABELS } from "@/constants";
import AssignRole from "@/components/admin/assign-role";
import PlaceStudent, {
  placeName,
  type Levels,
} from "@/components/admin/place-student";
import { resetRollPassword } from "@/lib/roll-actions";
import { ADMIN_PASSWORD_LENGTH, isWaiting } from "@/lib/roll-rules";
import type { OpenSale } from "@/lib/notes/buyers";
import { placeOf } from "@/lib/schedule/groups";
import { counted } from "@/lib/schedule/names";
import type { Placement, RoleAssignment } from "@/lib/schedule/types";
import type { RegisteredUser } from "@/lib/student-directory";
import { cn } from "@/lib/utils";
import { genderNames } from "@/lib/gender";
import RollReview, { DeleteAccount } from "./roll-review";
import StudentGender from "./student-gender";
import Waiting from "./waiting";
import { useWide } from "../use-wide";

const seriesFold = (code: string) => "users-" + code;

function signIn(user: RegisteredUser) {
  if (!user.account) return "Google";
  return user.google ? "Google and roll login" : "Roll login";
}

export default function Users({
  users,
  roles,
  places = [],
  levels = {},
  sales = [],
  series: seriesCodes,
  administrator,
  incomplete,
  admin,
  me,
  empty,
  graduated,
}: {
  users: RegisteredUser[];
  roles: RoleAssignment[];
  /** Students who don't study where their roll says. */
  places?: Placement[];
  levels?: Levels;
  /** Paid notes, for what it means that their owner can't sign in. */
  sales?: OpenSale[];
  series: string[];
  administrator: string | null;
  incomplete: boolean;
  admin: boolean;
  /** The roll number of whoever is looking. */
  me: string;
  /** Series with nothing in them, and those that graduated. */
  empty?: string[];
  graduated?: string[];
}) {
  const [search, setSearch] = useState("");
  const [series, setSeries] = useState("");
  const [target, setTarget] = useState<RegisteredUser | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [opened, setOpened] = useState("");
  const accounts = useRef<HTMLDivElement>(null);
  const pending = users.filter(isWaiting);
  const [section, setSection] = useState("");
  const sections = [
    ...(pending.length ? [{ value: "waiting", label: "Waiting" }] : []),
    { value: "accounts", label: "Accounts" },
    ...(admin ? [{ value: "series", label: "Series" }] : []),
  ];
  const active = sections.find(({ value }) => value === section) ?? sections[0];

  // Alumni links directly to the graduation controls.
  useEffect(() => {
    const follow = () => {
      if (window.location.hash === "#series") setSection("series");
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);

  const known = users.filter((user) => !isWaiting(user));
  const words = search.trim().toLowerCase();
  const found = known.filter((user) =>
    (user.name + " " + user.roll).toLowerCase().includes(words),
  );
  const rows = found.filter((user) => user.roll.startsWith(series));
  const codes = [...new Set(known.map((user) => user.roll.slice(0, 2)))]
    .sort()
    .reverse();
  // Who looks for somebody sees them at once, not behind a folded series.
  const folds = codes.length > 1 && !words && !series;
  const cards = (some: RegisteredUser[]) => (
    <AccountList
      key={series + ":" + words}
      users={some}
      renderUser={renderUser}
    />
  );
  const rolesOf = (roll: string) => [
    ...new Set(
      roles
        .filter((held) => held.roll === roll)
        .map(({ role }) => ROLE_LABELS[role].toLowerCase()),
    ),
  ];
  return (
    <div className="stack">
      {incomplete && (
        <p role="status" className="text-warning text-sm">
          Some Google accounts could not be loaded. Refresh to try again.
        </p>
      )}
      {sections.length > 1 && (
        <div className="lg:hidden">
          <FilterPills
            label="Manage users"
            options={sections}
            value={active.value}
            onChange={setSection}
          />
        </div>
      )}
      {!!pending.length && (
        <div
          className={active.value !== "waiting" ? "max-lg:hidden" : undefined}
        >
          <Waiting users={pending} me={me} rolesOf={rolesOf} />
        </div>
      )}
      {admin && (
        <div
          className={active.value !== "series" ? "max-lg:hidden" : undefined}
        >
          <AdminPanel
            series={seriesCodes}
            empty={empty}
            graduated={graduated}
            roles={roles}
            users={users}
            onOpen={(code) => {
              setSearch("");
              setSeries(code);
              setSection("accounts");
              requestAnimationFrame(() => {
                accounts.current?.scrollIntoView({ block: "start" });
                accounts.current?.focus({ preventScroll: true });
              });
            }}
          />
        </div>
      )}
      <div
        ref={accounts}
        tabIndex={-1}
        className={cn(
          "scroll-mt-4 outline-none",
          active.value !== "accounts" && "max-lg:hidden",
        )}
      >
        <Block
          title={counted(rows.length, "account")}
          aside={folds && <FoldAll names={codes.map(seriesFold)} />}
        >
          <div className="grid grid-cols-1 gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Input
                aria-label="Search users"
                type="search"
                className="sm:w-72"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or roll"
              />
              {codes.length > 1 && (
                <FilterPills
                  label="Series"
                  value={series}
                  onChange={setSeries}
                  options={[
                    { value: "", label: "Every series", count: found.length },
                    ...codes.map((code) => ({
                      value: code,
                      label: code + " Series",
                      count: found.filter((user) => user.roll.startsWith(code))
                        .length,
                    })),
                  ]}
                />
              )}
            </div>
            {notice && (
              <p role="status" className="text-action text-sm">
                {notice}
              </p>
            )}
            {folds ? (
              codes.map((code) => {
                const some = rows.filter((user) => user.roll.startsWith(code));
                return (
                  <FoldSection
                    key={code}
                    name={seriesFold(code)}
                    title={code + " Series"}
                    note={counted(some.length, "student")}
                    look="part"
                  >
                    {cards(some)}
                  </FoldSection>
                );
              })
            ) : rows.length ? (
              cards(rows)
            ) : (
              <p className="text-muted-foreground py-4 text-base">
                {known.length ? "No matching users." : "No accounts yet."}
              </p>
            )}
          </div>
        </Block>
      </div>
      <Dialog
        open={!!target}
        onOpenChange={(open) => {
          if (!open && !busy) setTarget(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset password</DialogTitle>
            <DialogDescription>
              {target?.name} · {target?.roll}. This signs the student out on all
              devices and keeps their marks.
            </DialogDescription>
          </DialogHeader>
          <NewPasswordForm
            label="Reset password"
            save={resetRollPassword}
            least={
              target?.roll === administrator ? ADMIN_PASSWORD_LENGTH : undefined
            }
            onBusy={setBusy}
            onSaved={() => {
              setNotice("Password reset for " + target?.roll + ".");
              setTarget(null);
            }}
          >
            <input type="hidden" name="id" value={target?.account?.id ?? ""} />
          </NewPasswordForm>
        </DialogContent>
      </Dialog>
    </div>
  );

  function renderUser(user: RegisteredUser) {
    const { roll, account } = user;
    const revoked = account?.approved === false;
    const held = roles.filter((role) => role.roll === roll);
    const moved = places.find((place) => place.roll === roll);
    const place = moved ?? placeOf(roll);
    const duties = [
      ...(roll === administrator ? ["Admin"] : []),
      ...held.map(
        ({ role, seriesCode }) =>
          ROLE_LABELS[role] + ", " + seriesCode + " Series",
      ),
    ];
    return (
      <PersonCard
        name={user.name}
        photo={user.image}
        unfinished={revoked}
        detail={
          <>
            {roll}
            {moved && <span className="block">{placeName(moved, levels)}</span>}
            {revoked && <span className="block">Approval taken away</span>}
            {duties.map((duty) => (
              <span key={duty} className="text-ink block font-medium">
                {duty.split(", ")[0]}
              </span>
            ))}
          </>
        }
        open={opened === roll}
        onOpenChange={(open) => setOpened(open ? roll : "")}
      >
        <PersonDetails
          lines={[
            { icon: LogIn, label: "Signs in with", text: signIn(user) },
            {
              icon: BookOpen,
              label: "Studies in",
              text: placeName(place, levels),
            },
            {
              icon: ShieldCheck,
              label: "Role",
              text: duties.join(". ") || "Student",
            },
            ...(admin
              ? []
              : [
                  {
                    icon: UserRound,
                    label: "Gender",
                    text: user.gender
                      ? genderNames[user.gender]
                      : "Not known yet",
                  },
                ]),
          ]}
        />
        {admin && <StudentGender roll={roll} gender={user.gender} />}
        <SheetFooter className="grid empty:hidden sm:grid-cols-2 [&_button]:w-full">
          {admin && (
            <PlaceStudent
              student={user}
              place={place}
              series={seriesCodes}
              levels={levels}
              onPlaced={(message) => {
                setOpened("");
                setNotice(message);
              }}
            >
              <Button variant="outline">
                <BookOpen aria-hidden /> Semester and group
              </Button>
            </PlaceStudent>
          )}
          {admin && roll !== administrator && (
            <AssignRole
              users={users}
              series={seriesCodes}
              roll={roll}
              onAssigned={(message) => {
                setOpened("");
                setNotice(message);
              }}
            >
              <Button variant="outline">
                <UserPlus aria-hidden /> Assign role
              </Button>
            </AssignRole>
          )}
          {admin && account && (
            <Button
              variant="outline"
              onClick={() => {
                setOpened("");
                setNotice("");
                setTarget(user);
              }}
            >
              <KeyRound aria-hidden /> Reset password
            </Button>
          )}
          <RollReview
            user={user}
            own={roll === me}
            roles={rolesOf(roll)}
            // Somebody with a Google account can still sign in and answer.
            sales={
              user.google ? [] : sales.filter((sale) => sale.roll === roll)
            }
          />
          {admin && roll !== me && roll !== administrator && (
            <DeleteAccount
              user={user}
              roles={rolesOf(roll)}
              sales={sales.filter((sale) => sale.roll === roll)}
              onDeleted={() => {
                setOpened("");
                setNotice(`The account of ${user.name} (${roll}) was deleted.`);
              }}
            />
          )}
        </SheetFooter>
      </PersonCard>
    );
  }
}

function AccountList({
  users,
  renderUser,
}: {
  users: RegisteredUser[];
  renderUser: (user: RegisteredUser) => React.ReactNode;
}) {
  const wide = useWide();
  const [limit, setLimit] = useState(6);
  const visible = wide ? users : users.slice(0, limit);
  return (
    <div className="grid gap-3">
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-3">
        {visible.map((user) => (
          <li key={user.roll} className="min-w-0">
            {renderUser(user)}
          </li>
        ))}
      </ul>
      {visible.length < users.length && (
        <Button variant="outline" onClick={() => setLimit(limit + 6)}>
          Show more ({users.length - limit} left)
        </Button>
      )}
    </div>
  );
}
