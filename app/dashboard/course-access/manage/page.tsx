import Link from "next/link";
import { checkNote } from "@/app/dashboard/donate/check-note";
import {
  AutoVerify,
  CheckAgain,
  Fold,
  Unclaimed,
  WaitingList,
} from "@/app/dashboard/donate/payment-work";
import SetupGuide from "@/app/dashboard/donate/setup-guide";
import { when } from "@/app/dashboard/donate/when";
import NoAccess from "@/components/dashboard/no-access";
import PageHeader from "@/components/shared/page-header";
import PageLinks from "@/components/shared/page-links";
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
import { Codes, General, SemesterPrices } from "./prices";
import StoragePrices from "./storage";

export const metadata = { title: "Payments and prices" };

const states = {
  waiting: "To check",
  verified: "Arrived",
  refused: "Not found",
};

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
  return (
    <div className="mx-auto grid max-w-[70rem] gap-10 *:min-w-0">
      <PageHeader
        title={
          waiting.length
            ? counted(waiting.length, "payment") + " to check"
            : "Payments and prices"
        }
        detail={
          waiting.length
            ? checkNote(work)
            : "Nothing to check. Prices and discounts change as soon as you save them."
        }
        actions={
          <Link href={ACCESS} className="section-link">
            What students see
          </Link>
        }
      />
      <section aria-label="Payments to check" className="grid gap-4">
        <WaitingList rows={waiting} />
        <AutoVerify on={work.autoVerify} />
        <div className="border-line divide-line divide-y border-y">
          <Fold title="bKash number and setup" open={!number || !heardAt}>
            <SetupGuide
              work={work}
              address={new URL("/api/bkash", siteUrl).href}
            />
          </Fold>
          <Unclaimed messages={messages} />
        </div>
      </section>

      <section
        aria-labelledby="prices"
        className="grid gap-6"
        data-guide="prices"
      >
        <h2 id="prices" className="text-section">
          Prices and discounts
        </h2>
        <General key={JSON.stringify(settings)} settings={settings} />
        <div className="border-line divide-line divide-y border-y">
          {semesters.map(
            ({ level, courses, percent, amount, full, ...one }) => (
              <Fold
                key={level}
                title={`Semester ${level}: ${taka(amount)}${amount < full ? ` instead of ${taka(full)}` : ""}`}
              >
                <SemesterPrices
                  level={level}
                  percent={percent}
                  own={one.ownPercent !== null}
                  standard={settings.semesterPercent}
                  courses={courses.map((c) => ({
                    code: c.code,
                    title: c.title,
                    amount: c.amount,
                    own: c.price !== null,
                    standard: defaultPrice(c.credits, settings.perCredit),
                  }))}
                />
              </Fold>
            ),
          )}
          <Fold title={`Discount codes (${codes.length})`}>
            <Codes
              codes={codes}
              courses={semesters.flatMap(({ level, courses }) =>
                courses.map(({ code, title }) => ({ code, title, level })),
              )}
            />
          </Fold>
        </div>
      </section>

      <section aria-labelledby="storage" className="grid gap-6">
        <h2 id="storage" className="text-section">
          Storage
        </h2>
        <StoragePrices key={JSON.stringify(storage)} settings={storage} />
      </section>

      <section
        aria-labelledby="payments"
        className="grid gap-4"
        data-guide="payments"
      >
        <div className="grid gap-1">
          <h2 id="payments" className="text-section">
            All payments
          </h2>
          <p className="text-muted-foreground text-base tabular-nums">
            {taka(arrived.taka)} arrived in {counted(arrived.count, "payment")}.
          </p>
        </div>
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
                    {states[row.state]}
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
          <p className="text-muted-foreground border-line border-y py-6 text-base">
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
      </section>
    </div>
  );
}
