import Link from "next/link";
import { Smartphone } from "lucide-react";
import { confirmed } from "@/app/dashboard/donate/check-note";
import {
  AutoVerify,
  CheckAgain,
  Unclaimed,
} from "@/app/dashboard/donate/payment-work";
import SetupGuide from "@/app/dashboard/donate/setup-guide";
import { when } from "@/app/dashboard/donate/when";
import NoAccess from "@/components/dashboard/no-access";
import Block from "@/components/shared/block";
import PageHeader from "@/components/shared/page-header";
import PageLinks from "@/components/shared/page-links";
import Tag from "@/components/shared/tag";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { loadSettings, semesterOffers } from "@/lib/course-access/data";
import { loadCodes, loadPayments } from "@/lib/course-access/payments";
import {
  ACCESS,
  defaultPrice,
  MANAGE,
  purchaseName,
} from "@/lib/course-access/rules";
import { isDeletedRoll } from "@/lib/deleted-roll";
import { loadDonationWork } from "@/lib/donations/data";
import { guestMode } from "@/lib/guest-rules";
import { taka } from "@/lib/notes/words";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import { counted } from "@/lib/schedule/names";
import { siteUrl } from "@/lib/site";
import { requireStudent } from "@/lib/student-session";
import { loadStorageSettings } from "@/lib/wall/storage";
import PopUp from "./pop-up";
import { General, Prices } from "./prices";
import StoragePrices from "./storage";
import WaitingPayments from "./waiting";

export const metadata = { title: "Payments" };

const states = {
  waiting: "To check",
  verified: "Arrived",
  refused: "Not found",
};
const tones = { waiting: "test", verified: "on", refused: "danger" } as const;

export default async function ManageCourseAccess({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  await requireStudent();
  const access = await getDashboardAccess();
  if (!access?.isAdmin || guestMode())
    return (
      <NoAccess
        title="This page is for the administrator"
        href={ACCESS}
        link="Go to Course access"
      >
        If that is you, turn on admin editing first.
      </NoAccess>
    );
  const { q, page } = await searchParams;
  const search = typeof q === "string" ? q.slice(0, 100) : "";
  const [work, payments, settings, semesters, codes, storage] =
    await Promise.all([
      loadDonationWork(true),
      loadPayments(search, Number(page)),
      loadSettings(),
      semesterOffers(new Set()),
      loadCodes(),
      loadStorageSettings(),
    ]);
  const { waiting, messages, number, heardAt } = work;
  const { rows, arrived } = payments;
  const proved = waiting.some(confirmed);
  return (
    <div className="stack page-width">
      <PageHeader
        title={
          waiting.length
            ? counted(waiting.length, "payment") +
              (waiting.length === 1 ? " needs you" : " need you")
            : "No payment needs you"
        }
        detail={
          !waiting.length
            ? "Payments that bKash did not prove wait here. Prices change as soon as you save them."
            : work.autoVerify && !proved
              ? "No bKash message has the same transaction ID and amount. Look in the bKash app before you decide."
              : "Each one waits for your approval."
        }
        facts={[
          { label: "Arrived", value: taka(arrived.taka) },
          {
            label: "To check",
            value: taka(waiting.reduce((sum, { amount }) => sum + amount, 0)),
          },
        ]}
      />
      {(waiting.length > 0 || messages.length > 0) && (
        <Block aria-label="Payments to check">
          {waiting.length > 0 && <WaitingPayments rows={waiting} />}
          <Unclaimed messages={messages} />
        </Block>
      )}
      <div className="rail">
        <div className="stack">
          <Block
            title="Prices"
            guide="prices"
            aside={
              <Link href={ACCESS} className="section-link">
                What students see
              </Link>
            }
          >
            <Prices
              settings={settings}
              codes={codes}
              semesters={semesters.map((one) => ({
                level: one.level,
                percent: one.percent,
                own: one.ownPercent !== null,
                amount: one.amount,
                full: one.full,
                courses: one.courses.map((c) => ({
                  code: c.code,
                  title: c.title,
                  type: c.type,
                  credits: c.credits,
                  amount: c.amount,
                  own: c.price !== null,
                  standard: defaultPrice(c.credits, settings.perCredit),
                })),
              }))}
            />
          </Block>
        </div>
        <div className="stack">
          <Block title="Automatic check">
            <div className="grid gap-3">
              <p className="flex items-start gap-3 text-base">
                <Smartphone
                  aria-hidden
                  className="text-action mt-0.5 size-5 shrink-0"
                />
                <span>
                  <span className="text-ink block font-semibold">
                    {!number
                      ? "There is no bKash number yet"
                      : heardAt
                        ? "Your phone is connected"
                        : "Your phone has not called yet"}
                  </span>
                  <span className="text-muted-foreground block text-sm tabular-nums">
                    {!number
                      ? "Nobody can pay until you add it."
                      : heardAt
                        ? "Last message on " + when(heardAt)
                        : "Until then you check every payment by hand."}
                  </span>
                </span>
              </p>
              <AutoVerify on={work.autoVerify} />
              <PopUp
                link={
                  number && heardAt
                    ? "Number and setup of the phone"
                    : "Set up the number and the phone"
                }
                title="bKash number and setup"
                about="The phone that gets the bKash messages sends them here, so payments count by themselves."
              >
                <SetupGuide
                  work={work}
                  address={new URL("/api/bkash", siteUrl).href}
                />
              </PopUp>
            </div>
          </Block>
          <Block title="Free, and storage">
            <dl className="divide-line divide-y text-base">
              {[
                ["Lessons of a theory", settings.freeTheory],
                ["Lessons of a lab", settings.freeLab],
                ["Lessons of a smaller lab", settings.freeSmallLab],
                ["Questions of a course", settings.freeQuestions],
                ["Photos on the Wall", storage.freeMb + " MB"],
                [storage.packMb + " MB more", taka(storage.packPrice)],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-2.5">
                  <dt>{label}</dt>
                  <dd className="text-ink font-semibold tabular-nums">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <PopUp
              link="Change"
              title="Prices for all, and what is free"
              about="They change for everybody as soon as you save them."
            >
              <section aria-labelledby="for-all" className="grid gap-4">
                <h3 id="for-all" className="text-section">
                  Courses
                </h3>
                <General key={JSON.stringify(settings)} settings={settings} />
              </section>
              <section
                aria-labelledby="storage"
                className="border-line grid gap-4 border-t pt-4"
              >
                <h3 id="storage" className="text-section">
                  Storage
                </h3>
                <StoragePrices
                  key={JSON.stringify(storage)}
                  settings={storage}
                />
              </section>
            </PopUp>
          </Block>
        </div>
      </div>
      <Block
        title="All payments"
        guide="payments"
        aside={`${taka(arrived.taka)} arrived in ${counted(arrived.count, "payment")}`}
      >
        <div className="grid grid-cols-1 gap-4">
          <form action={MANAGE} className="flex max-w-md gap-2" role="search">
            <Input
              key={search}
              type="search"
              name="q"
              aria-label="Search payments"
              placeholder="Name, roll, course, storage or transaction ID"
              defaultValue={search}
            />
            <Button variant="outline">Search</Button>
          </form>
          {rows.length ? (
            <Table className="text-base">
              <TableHeader>
                <TableRow>
                  {["Student", "For", "Amount", "State", "Transaction", ""].map(
                    (head) => (
                      <TableHead key={head}>
                        {head || <span className="sr-only">Change</span>}
                      </TableHead>
                    ),
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={row.id} className="tabular-nums">
                    <TableCell>
                      {row.name}
                      <span className="text-muted-foreground block text-sm">
                        {!isDeletedRoll(row.roll) && row.roll}
                      </span>
                    </TableCell>
                    <TableCell>
                      {purchaseName(row)}
                      {row.discount && (
                        <span className="text-muted-foreground block text-sm">
                          Code {row.discount}
                        </span>
                      )}
                    </TableCell>
                    <TableCell>{taka(row.amount)}</TableCell>
                    <TableCell>
                      <Tag tone={tones[row.state]}>{states[row.state]}</Tag>
                      {row.state !== "waiting" && (
                        <span className="text-muted-foreground block text-sm">
                          {row.decidedBy ? "By hand" : "By itself"}
                        </span>
                      )}
                    </TableCell>
                    <TableCell>
                      {row.trxId}
                      <span className="text-muted-foreground block text-sm">
                        {when(row.createdAt)}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      {row.decidedBy && !isDeletedRoll(row.roll) && (
                        <CheckAgain id={row.id} />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-muted-foreground py-4 text-base">
              {search ? "No matching payments." : "Nobody has paid yet."}
            </p>
          )}
          <PageLinks
            label="Pages of payments"
            page={payments.page}
            pages={payments.pages}
            href={(to) =>
              `${MANAGE}?${new URLSearchParams({ ...(search && { q: search }), page: String(to) })}`
            }
          />
        </div>
      </Block>
    </div>
  );
}
