"use client";

import { useTransition, type ReactNode } from "react";
import { useClerk } from "@clerk/nextjs";
import { rollLogout } from "@/lib/roll-actions";

type Props = {
  className?: string;
  /** Says what it does when there is only an icon. */
  label?: string;
  children: ReactNode;
};

/** Signs out of whichever login this student used. */
export default function SignOut({
  google,
  ...props
}: Props & {
  /** They signed in with Google, not with their roll and a password. */
  google: boolean;
}) {
  return google ? <WithGoogle {...props} /> : <WithRoll {...props} />;
}

function WithGoogle(props: Props) {
  const clerk = useClerk();
  return (
    <Out {...props} leave={() => clerk.signOut({ redirectUrl: "/sign-in" })} />
  );
}

const WithRoll = (props: Props) => <Out {...props} leave={rollLogout} />;

function Out({
  leave,
  label,
  className,
  children,
}: Props & { leave: () => Promise<void> }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={pending}
      onClick={() => start(leave)}
      className={className}
    >
      {children}
    </button>
  );
}
