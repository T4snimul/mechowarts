import { z } from "zod";
import { englishDigits, mobileNumber } from "@/lib/phone";
import { referenceInput } from "@/lib/notes/rules";
import { upgradeIds } from "./upgrades";

export const DONATE = "/dashboard/donate";
export const LOWEST_DONATION = 10;
export const HIGHEST_DONATION = 100_000;
/** At most this many of one student wait for an answer. */
export const MOST_WAITING = 3;

/** What the phone sends its secret in. */
export const SECRET_HEADER = "x-webhook-secret";

const taka = z
  .string()
  .transform((text) => Number(englishDigits(text).replace(/[,\s৳]/g, "")))
  .refine((n) => Number.isInteger(n) && n > 0, "Write a whole number of taka.");

export const donationInput = z.object({
  amount: taka.refine(
    (n) => n >= LOWEST_DONATION && n <= HIGHEST_DONATION,
    `Write an amount from ${LOWEST_DONATION} to 100,000 taka.`,
  ),
  trxId: referenceInput,
  hidden: z.boolean(),
});
export type DonationInput = z.input<typeof donationInput>;

export const upgradeInput = z.enum(upgradeIds, "Choose an upgrade.");
export const costInput = z.object({
  upgrade: upgradeInput,
  amount: taka.refine((n) => n <= HIGHEST_DONATION, "That is too much."),
});
export const numberInput = z
  .string()
  .transform((text) => mobileNumber(text) ?? "")
  .refine(Boolean, "Write a bKash number, such as 01712345678.");

export const autoVerifyInput = z.boolean("Choose on or off.");

/** In the test of the setup guide. It is no payment, so it is never kept. */
export const TEST_TRX = "TEST000000";
export const TEST_MESSAGE = `You have received Tk 10.00 from 01700000000. Fee Tk 0.00. Balance Tk 10.00. TrxID ${TEST_TRX} at 01/01/2027 10:00`;

/** The names bKash writes with. Anybody can send the words from a number. */
const isBkash = (sender: string) => /^\s*(bkash|16247)\s*$/i.test(sender);

// Whoever sends money can write a reference into the message. The amount is
// therefore read from its start, and the transaction ID from its end.
const RECEIVED =
  /^\s*You have received (?:Tk\.?|BDT|৳)\s*([\d,]+(?:\.\d{1,2})?) from (?:\+?88)?(01[3-9]\d{8})\b[\s\S]*\bTrxID\s*:?\s*([A-Za-z0-9]{8,12})\b(?![\s\S]*\bTrxID\b)/i;

export type Sms = { sender: string; text: string };

/** The payment in a bKash message about money that arrived, or nothing. */
export function readBkash({ sender, text }: Sms) {
  if (!isBkash(sender)) return null;
  const [, amount, phone, trxId] = RECEIVED.exec(text) ?? [];
  if (!trxId) return null;
  const poisha = Math.round(Number(amount.replaceAll(",", "")) * 100);
  if (!(poisha > 0 && poisha <= 2_000_000_000)) return null;
  return { trxId: trxId.toUpperCase(), poisha, phone: phone.slice(-4) };
}

const TEXT = ["text", "message", "body", "msg", "content", "sms"];
const SENDER = ["from", "sender", "address", "phone", "number", "title"];

/**
 * The messages in what a forwarding app sent. Each app has its own names for
 * the sender and the text, and some wrap them in something else.
 */
export function readSms(body: string): Sms[] {
  // Some apps put the line breaks of a message into JSON as they are.
  const flat = body.replace(/[\r\n\t]+/g, " ").trim();
  let sent: unknown;
  try {
    sent = JSON.parse(flat);
  } catch {
    sent = Object.fromEntries(new URLSearchParams(flat));
  }
  return find(sent).slice(0, 50);
}

function find(value: unknown, depth = 0): Sms[] {
  if (!value || typeof value !== "object" || depth > 4) return [];
  if (Array.isArray(value)) return value.flatMap((v) => find(v, depth + 1));
  const said = new Map(
    Object.entries(value).map(([key, v]) => [
      key.toLowerCase().replace(/^key_|[^a-z]/g, ""),
      v,
    ]),
  );
  const first = (names: string[]) =>
    names.map((name) => said.get(name)).find((v) => typeof v === "string");
  const text = first(TEXT);
  if (text) return [{ sender: String(first(SENDER) ?? ""), text }];
  return Object.values(value).flatMap((v) => find(v, depth + 1));
}
