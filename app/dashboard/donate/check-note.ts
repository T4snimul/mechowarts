import type { DonationWork } from "@/lib/donations/data";
import { counted } from "@/lib/schedule/names";

/** bKash said the same amount, but auto verification was off. */
export const confirmed = ({
  poisha,
  amount,
}: DonationWork["waiting"][number]) => poisha === amount * 100;

/** What stands above the payments to check. */
export const checkNote = ({ waiting, autoVerify }: DonationWork) =>
  `${counted(waiting.length, "payment")} to check. ${
    autoVerify && !waiting.some(confirmed)
      ? "No bKash message with the same transaction ID and amount has arrived."
      : "Each one waits for your approval."
  }`;
