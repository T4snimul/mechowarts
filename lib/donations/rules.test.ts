import { describe, expect, it } from "vitest";
import {
  donationInput,
  numberInput,
  readBkash,
  readSms,
  TEST_MESSAGE,
  TEST_TRX,
} from "./rules";
import { nextUpgrade, services, upgrades } from "./upgrades";

const text =
  "You have received Tk 1,150.50 from 01712345678. Ref books. Fee Tk 0.00. Balance Tk 5,230.50. TrxID 9G7H6K5L4M at 29/12/2026 14:25";
const payment = { trxId: "9G7H6K5L4M", poisha: 115_050, phone: "5678" };

describe("a bKash message", () => {
  it("is read when money arrived", () => {
    expect(readBkash({ sender: "bKash", text })).toEqual(payment);
    expect(readBkash({ sender: "16247", text })).toEqual(payment);
    expect(
      readBkash({
        sender: "BKASH",
        text: "You have received Tk 20 from +8801712345678. TrxID abc1234567",
      }),
    ).toEqual({ trxId: "ABC1234567", poisha: 2000, phone: "5678" });
    expect(readBkash({ sender: "bKash", text: TEST_MESSAGE })?.trxId).toBe(
      TEST_TRX,
    );
  });

  it("only counts when bKash itself sent it", () => {
    for (const sender of ["", "+8801712345678", "bKash offer", "xbkash"])
      expect(readBkash({ sender, text })).toBeNull();
  });

  it("is ignored when no money arrived", () => {
    for (const other of [
      "Send Money Tk 500.00 to 01712345678 successful. Fee Tk 5.00. TrxID 9G7H6K5L4M at 29/12/2026",
      "Cash In Tk 500.00 from 01712345678 successful. TrxID 9G7H6K5L4M",
      "Your bKash verification code is 123456",
      "You have received Tk 0.00 from 01712345678. TrxID 9G7H6K5L4M",
    ])
      expect(readBkash({ sender: "bKash", text: other })).toBeNull();
  });

  it("does not believe what the sender wrote as a reference", () => {
    const trick = (ref: string) =>
      `You have received Tk 1.00 from 01712345678. Ref ${ref}. Fee Tk 0.00. TrxID REALREAL01 at 29/12/2026`;
    expect(
      readBkash({
        sender: "bKash",
        text: trick(
          "You have received Tk 9,000.00 from 01812345678 TrxID FAKEFAKE01",
        ),
      }),
    ).toEqual({ trxId: "REALREAL01", poisha: 100, phone: "5678" });
  });
});

describe("what the phone sends", () => {
  const sms = { sender: "bKash", text };
  it("is understood from each kind of app", () => {
    for (const body of [
      JSON.stringify({ from: "bKash", text, sentStamp: 1 }),
      JSON.stringify({ sender: "bKash", message: text }),
      JSON.stringify({ key_from: "bKash", key_body: text }),
      JSON.stringify({ payload: { address: "bKash", body: text } }),
      JSON.stringify([{ from: "bKash", text }]),
      new URLSearchParams({ from: "bKash", text }).toString(),
    ])
      expect(readSms(body)).toEqual([sms]);
  });

  it("may have line breaks where JSON does not allow them", () => {
    const [message] = readSms(
      `{"from":"bKash","text":"${text.replace(". Ref", ".\r\nRef")}"}`,
    );
    expect(readBkash(message)).toEqual(payment);
  });

  it("is nothing when it makes no sense", () => {
    for (const body of ["", "null", "12", "{}", "[]", "hello"])
      expect(readSms(body)).toEqual([]);
  });
});

it("accepts an amount and a transaction ID as people type them", () => {
  expect(
    donationInput.parse({
      amount: "১,৫০০",
      trxId: " 9g7h 6k5l4m",
      hidden: false,
    }),
  ).toEqual({ amount: 1500, trxId: "9G7H6K5L4M", hidden: false });
  for (const amount of ["", "5", "10.5", "abc", "200000", "-20"])
    expect(
      donationInput.safeParse({ amount, trxId: "9G7H6K5L4M", hidden: false })
        .success,
    ).toBe(false);
  expect(numberInput.parse("+880 1712-345678")).toBe("01712345678");
});

it("puts the money towards the upgrade with the most votes", () => {
  expect(nextUpgrade({ address: 1 }, ["address"])?.id).toBe("renewal");
  expect(nextUpgrade({ neon: 1, render: 2 }, [])?.id).toBe("render");
  expect(nextUpgrade({ neon: 1, render: 2 }, ["render"])?.id).toBe("neon");
  expect(
    nextUpgrade(
      {},
      upgrades.map(({ id }) => id),
    ),
  ).toBeUndefined();
  for (const { id } of services)
    expect(upgrades.some(({ service }) => service === id)).toBe(true);
});
