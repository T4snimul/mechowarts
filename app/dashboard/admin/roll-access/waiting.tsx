"use client";

import { useState } from "react";
import TeacherAvatar from "@/components/schedule/teacher-avatar";
import Block from "@/components/shared/block";
import Tag from "@/components/shared/tag";
import { genderNames } from "@/lib/gender";
import { counted, listed } from "@/lib/schedule/names";
import type { RegisteredUser } from "@/lib/student-directory";
import { cn } from "@/lib/utils";
import { useWide } from "../use-wide";
import RollReview from "./roll-review";

/**
 * Who asked for an account. The one that is open stands beside the list, or
 * below its row where there is no room for that.
 */
export default function Waiting({
  users,
  me,
  rolesOf,
}: {
  users: RegisteredUser[];
  me: string;
  /** What a roll is already, such as "class representative". */
  rolesOf: (roll: string) => string[];
}) {
  const wide = useWide();
  const [chosen, choose] = useState("");
  const open = users.find(({ roll }) => roll === chosen) ?? users[0];
  const review = (
    <Review
      key={open.roll}
      user={open}
      own={open.roll === me}
      roles={rolesOf(open.roll)}
      wide={wide}
    />
  );
  return (
    <div className="rail" data-guide="waiting">
      <Block title="To approve" aside={counted(users.length, "student")}>
        <ul className="divide-line border-ink divide-y border-t">
          {users.map((user) => {
            const on = user.roll === open.roll;
            return (
              <li key={user.roll} className={cn(on && "bg-selected")}>
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => choose(user.roll)}
                  className={cn(
                    "flex w-full items-center gap-3 px-3 py-3 text-left text-base",
                    !on && "hover:bg-muted",
                  )}
                >
                  <TeacherAvatar
                    size="md"
                    name={user.name}
                    photo={user.image ?? undefined}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="text-ink block leading-snug font-semibold wrap-anywhere">
                      {user.name}
                    </span>
                    <span className="text-muted-foreground block text-sm tabular-nums">
                      {user.roll}
                      {user.gender && ` · ${genderNames[user.gender]}`}
                    </span>
                  </span>
                  {user.account?.shared && <Tag tone="test">Used before</Tag>}
                  <span className="text-muted-foreground tabular-nums max-sm:hidden sm:w-24">
                    {user.roll.slice(0, 2)} Series
                  </span>
                </button>
                {on && !wide && <div className="px-3 pb-4">{review}</div>}
              </li>
            );
          })}
        </ul>
      </Block>
      {wide && <Block>{review}</Block>}
    </div>
  );
}

/** What to compare with the student ID, then the decision. */
function Review({
  user,
  own,
  roles,
  wide,
}: {
  user: RegisteredUser;
  own: boolean;
  roles: string[];
  wide: boolean;
}) {
  const { name, roll, image, gender, google, account } = user;
  return (
    <div className="grid gap-4">
      {wide && (
        <div className="flex items-center gap-3">
          <TeacherAvatar
            className="size-14"
            name={name}
            photo={image ?? undefined}
          />
          <h3 className="text-section text-ink min-w-0 wrap-anywhere">
            {name}
          </h3>
        </div>
      )}
      <dl className="border-ink bg-sheet flex justify-between gap-3 border px-4 py-3 text-center">
        {(
          [
            ["Series", roll.slice(0, 2)],
            ["Mechatronics", roll.slice(2, 4)],
            ["Student", roll.slice(4)],
          ] as const
        ).map(([label, part]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-muted-foreground text-sm">{label}</dt>
            <dd className="text-title text-ink tabular-nums">{part}</dd>
          </div>
        ))}
      </dl>
      <dl className="divide-line border-line divide-y border-y text-base">
        {(
          [
            ["Gender", gender ? genderNames[gender] : "Not known yet"],
            ["Signs in with", google ? "Google and roll login" : "Roll login"],
            ["Roll used before", account?.shared ? "Yes" : "No"],
          ] as const
        ).map(([label, text]) => (
          <div key={label} className="flex justify-between gap-4 py-2.5">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-ink text-right font-semibold">{text}</dd>
          </div>
        ))}
      </dl>
      {account?.shared && (
        <p className="text-base">
          Another account used this roll before. Approving opens its marks and
          messages, so make sure it is the same student.
        </p>
      )}
      {!google && !!roles.length && (
        <p className="text-base">
          This roll is still {listed(roles)}. Approving gives this student that
          role.
        </p>
      )}
      <RollReview user={user} own={own} roles={roles} />
    </div>
  );
}
