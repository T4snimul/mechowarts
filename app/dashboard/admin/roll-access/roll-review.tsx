"use client";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import ConfirmAction from "@/components/shared/confirm-action";
import { Ban, Trash2 } from "lucide-react";
import type { OpenSale } from "@/lib/notes/buyers";
import { deleteAccount, reviewRoll } from "@/lib/roll-actions";
import { decisionIssue, type RollDecision } from "@/lib/roll-rules";
import { counted, listed } from "@/lib/schedule/names";
import type { RegisteredUser } from "@/lib/student-directory";
import { Button } from "@/components/ui/button";

type Props = {
  user: RegisteredUser;
  own?: boolean;
  /** What the roll is, such as "class representative". */
  roles?: string[];
  /** Their paid notes, when only this account can answer a buyer. */
  sales?: OpenSale[];
};

/** Starts again once the account is not what it was, without the old error. */
export default function RollReview(props: Props) {
  const { account } = props.user;
  return (
    account && (
      <Review
        key={[account.id, account.approved, account.used].join()}
        {...props}
        account={account}
      />
    )
  );
}

function Review({
  user: { name, roll, google },
  account,
  own = false,
  roles = [],
  sales = [],
}: Props & { account: NonNullable<RegisteredUser["account"]> }) {
  const { error, pending, run } = useScheduleAction();
  const decide = (decision: RollDecision) =>
    void run(() => reviewRoll({ id: account.id, decision }));
  const may = (decision: RollDecision) =>
    !decisionIssue(decision, account, { own });
  const role = listed(roles);
  const after = google
    ? ` They can still sign in with Google${role && ` and stay ${role}`}.`
    : role && ` Their role as ${role} is taken away too.`;
  const words = {
    revoke: {
      label: "Take away approval",
      title: "Take away the approval of " + name + "?",
      description:
        "They are signed out everywhere and have to wait for approval again. Their marks and progress stay, and you can approve them again at any time." +
        (google ? " They can still sign in with Google." : "") +
        (role
          ? " Their role stays with the roll number until an administrator removes it."
          : "") +
        aboutSales(sales),
    },
    reject: {
      label: "Reject",
      title: "Reject " + name + "?",
      description:
        "This removes the request for roll " +
        roll +
        ". The student can ask again." +
        after,
    },
  };
  // At most one of them, since each needs the one before it.
  const against = (["revoke", "reject"] as const).find(may);
  if (!against && !may("approve")) return null;
  return (
    <div className="grid gap-2">
      {/* Somebody else was faster, so neither button can work any more. */}
      {!error?.stale && (
        <div className="flex flex-wrap gap-2 *:flex-1">
          {may("approve") && (
            <Button
              size="sm"
              disabled={pending}
              onClick={() => decide("approve")}
            >
              {account.used ? "Approve again" : "Approve"}
            </Button>
          )}
          {against && (
            <ConfirmAction
              title={words[against].title}
              description={words[against].description}
              confirm={words[against].label}
              onConfirm={() => decide(against)}
            >
              <Button
                size="sm"
                variant="outline"
                className="text-danger"
                disabled={pending}
              >
                {against === "revoke" && <Ban aria-hidden />}
                {words[against].label}
              </Button>
            </ConfirmAction>
          )}
        </div>
      )}
      <ActionError error={error} />
    </div>
  );
}

/** Only the administrator may, and never their own. */
export function DeleteAccount({
  user: { name, roll },
  roles = [],
  sales = [],
  onDeleted,
}: Props & { onDeleted: () => void }) {
  const { error, pending, run } = useScheduleAction();
  const role = listed(roles);
  return (
    <div className="grid gap-2">
      <ConfirmAction
        title={"Delete the account of " + name + "?"}
        description={
          "This can’t be undone. Their login, marks, progress, messages, notes and posts are erased. Payments that arrived stay without their name. To only keep somebody out, take away the approval instead." +
          (role && ` Their role as ${role} is taken away too.`) +
          aboutDeletedNotes(sales)
        }
        confirm="Delete account"
        onConfirm={() => void run(() => deleteAccount(roll), onDeleted)}
      >
        <Button
          size="sm"
          variant="outline"
          className="text-danger"
          disabled={pending}
        >
          <Trash2 aria-hidden /> Delete account
        </Button>
      </ConfirmAction>
      <ActionError error={error} />
    </div>
  );
}

/** What it means for their paid notes that nobody can answer a buyer. */
function aboutSales(sales: OpenSale[]) {
  const titles = sales
    .filter(({ onSale }) => onSale)
    .map(({ title }) => `“${title}”`);
  const waiting = sales.reduce((sum, sale) => sum + sale.waiting, 0);
  const one = titles.length === 1;
  const names = listed(
    titles.length > 3
      ? [...titles.slice(0, 2), titles.length - 2 + " more notes"]
      : titles,
  );
  return (
    (!titles.length
      ? ""
      : ` ${names} ${one ? "is" : "are"} on sale. Nobody can buy ${one ? "it" : "them"} until this student can sign in again, and whoever bought ${one ? "it" : "them"} can still read ${one ? "it" : "them"}.`) +
    (waiting
      ? ` ${counted(waiting, "student")} paid and still ${waiting === 1 ? "waits" : "wait"} for an answer.`
      : "")
  );
}

/** The paid notes go too, and whoever bought one loses it. */
function aboutDeletedNotes(sales: OpenSale[]) {
  if (!sales.length) return "";
  const titles = sales.map(({ title }) => `“${title}”`);
  return ` ${listed(titles.length > 3 ? [...titles.slice(0, 2), titles.length - 2 + " more paid notes"] : titles)} can’t be opened any more, also by students who paid. They hear it in the bell.`;
}
