/** The shortest password of a student, and of the administrator. */
export const PASSWORD_LENGTH = 4;
export const ADMIN_PASSWORD_LENGTH = 6;

/**
 * Who approved the login of the administrator, when they chose its password
 * themselves after signing in with Google. Anybody can ask for a login with
 * that roll, and a representative can approve it, so only this opens Admin.
 */
const OWN_ADMIN = "admin:";
export const ownAdminApproval = (clerkId: string) => OWN_ADMIN + clerkId;
export const isOwnAdminApproval = (approvedBy: string | null) =>
  !!approvedBy?.startsWith(OWN_ADMIN);

export type RollDecision = "approve" | "revoke" | "reject";
export interface RollState {
  approved: boolean;
  /** It was approved once, so there are marks and messages behind it. */
  used: boolean;
}

/** Why someone may not do this to a roll account, or "" when they may. */
export function decisionIssue(
  decision: RollDecision,
  { approved, used }: RollState,
  by: { own: boolean },
) {
  switch (decision) {
    case "approve":
      return approved ? "This student is already approved." : "";
    case "revoke":
      if (by.own) return "You can’t take away your own approval.";
      return approved ? "" : "This student is not approved any more.";
    case "reject":
      if (approved) return "This student is already approved.";
      return used
        ? "This account was used before. Only the administrator can delete it."
        : "";
    default:
      return "Choose an action.";
  }
}

/** A new request. Somebody whose approval was taken away does not wait here. */
export const isWaiting = (user: { account: RollState | null }) =>
  !!user.account && !user.account.approved && !user.account.used;
