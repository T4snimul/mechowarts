import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, LockKeyholeOpen } from "lucide-react";
import Block from "@/components/shared/block";
import CoursePart from "@/components/shared/course-part";
import PageHeader from "@/components/shared/page-header";
import Tag from "@/components/shared/tag";
import ViewLinks from "@/components/shared/view-links";
import { Button } from "@/components/ui/button";
import { getScheduleDb } from "@/db";
import { donationSettings } from "@/db/schema";
import {
  loadSettings,
  ownPayments,
  purchases,
  semesterOffers,
} from "@/lib/course-access/data";
import {
  ACCESS,
  checkoutHref,
  included,
  MANAGE,
  sampleSize,
  semesterHref,
} from "@/lib/course-access/rules";
import { guestMode } from "@/lib/guest-rules";
import { taka } from "@/lib/notes/words";
import { questionsHref } from "@/lib/questions/marking";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import { courseHref } from "@/lib/schedule/machines";
import { counted } from "@/lib/schedule/names";
import { getSemesterOptions } from "@/lib/schedule/queries";
import { requireStudent } from "@/lib/student-session";
import { Checkout, Pending, SemesterCheckout } from "./forms";

export const metadata = { title: "Course access" };

type Semester = Awaited<ReturnType<typeof semesterOffers>>[number];
type Payment = Awaited<ReturnType<typeof ownPayments>>[number];

export default async function CourseAccess({
  searchParams,
}: {
  searchParams: Promise<{
    course?: string;
    semester?: string;
    /** The semester whose courses are listed. */
    level?: string;
  }>;
}) {
  await requireStudent();
  const access = await getDashboardAccess();
  if (!access || guestMode()) notFound();
  const { course, semester, level: shown } = await searchParams;
  const roll = access.studentId.slice(8);
  const all = included(access);
  const paid = all ? new Set<string>() : await purchases(roll);
  const [semesters, settings, sent, [bkash], own] = await Promise.all([
    semesterOffers(paid),
    loadSettings(),
    all ? [] : ownPayments(roll),
    getScheduleDb()
      .select({ number: donationSettings.number })
      .from(donationSettings),
    access.ownSeries ? getSemesterOptions(access.ownSeries, false) : [],
  ]);
  const number = bkash?.number;
  const manage = access.isAdmin && (
    <Link href={MANAGE} className="section-link w-fit">
      Change prices and see payments
    </Link>
  );

  const chosen = semesters.find(({ level }) => level === semester);
  if (chosen) {
    const { level, courses, left, open, amount } = chosen;
    const own = sent.find((payment) => payment.semester === level);
    const waiting = sent.find(
      (payment) =>
        payment.state === "waiting" &&
        courses.some(({ code }) => code === payment.course),
    );
    const has = all || !left.length;
    return (
      <div className="stack page-width">
        <PageHeader
          eyebrow={<AllCourses level={level} />}
          title={has || !open ? "Semester " + level : `Unlock all of ${level}`}
          detail={
            has
              ? "You have full access to every course of this semester."
              : open
                ? `One payment unlocks ${counted(left.length, "course")} permanently.`
                : "You have the other courses of this semester, so unlock the last one by itself."
          }
          facts={!has && open ? savings(chosen) : undefined}
        />
        {manage}
        <div className={!has && open ? "rail" : "stack"}>
          <Courses
            title="What you get"
            courses={courses}
            state={(c) => stateOf(c, all, paid, sent)}
          />
          {!has && open && (
            <Block className="max-[71.99rem]:order-first">
              {waiting ? (
                <div className="grid gap-4">
                  <p>
                    Your payment for {waiting.course} is checked first, because
                    the price of the semester depends on it.
                  </p>
                  <Pending payment={waiting} />
                </div>
              ) : (
                <Pay payment={own} number={number}>
                  {number && (
                    <SemesterCheckout
                      key={amount}
                      level={level}
                      amount={amount}
                      number={number}
                    />
                  )}
                </Pay>
              )}
            </Block>
          )}
        </div>
      </div>
    );
  }

  const row = semesters
    .flatMap(({ courses }) => courses)
    .find(({ code }) => code === course);
  if (!row) {
    const running = own.find(({ state }) => state === "active")?.level;
    const one =
      semesters.find(({ level }) => level === shown) ??
      semesters.find(({ level }) => level === running) ??
      semesters[0];
    const buy = !all && one?.open;
    return (
      <div className="stack page-width">
        <PageHeader
          title={
            all
              ? "Every course is open to you"
              : buy
                ? `Unlock ${one.level} for ${taka(one.amount)}`
                : one && !one.left.length
                  ? `You have all of ${one.level}`
                  : "Course access"
          }
          detail={
            all
              ? "All lessons and past questions, with nothing to pay."
              : (buy
                  ? `All lessons and past questions of ${counted(one.left.length, "course")}. ` +
                    (one.left.length < one.courses.length
                      ? "What you have already is not in the price. "
                      : "")
                  : "") +
                "You can also unlock one course. Each has a free sample."
          }
          facts={buy ? savings(one) : undefined}
        >
          {buy && (
            <Button asChild size="lg" className="text-base max-sm:w-full">
              <Link href={semesterHref(one.level)} prefetch={false}>
                <LockKeyholeOpen aria-hidden /> Unlock the semester
              </Link>
            </Button>
          )}
        </PageHeader>
        {manage}
        {one && (
          <div className="stack" data-guide="semester-access">
            {/* Four of them are wider than a small phone. */}
            <div className="no-scrollbar -mx-4.5 overflow-x-auto px-4.5 whitespace-nowrap *:w-max lg:mx-0 lg:px-0">
              <ViewLinks
                label="Semesters"
                links={semesters.map(({ level }) => ({
                  label: level + (level === running ? ", your semester" : ""),
                  href: ACCESS + "?level=" + level,
                  open: level === one.level,
                }))}
              />
            </div>
            <Courses
              title={"Courses of " + one.level}
              courses={one.courses}
              state={(c) => stateOf(c, all, paid, sent)}
            />
          </div>
        )}
        {!all && number && (
          <Block aria-label="How it works">
            <ol className="flex flex-wrap gap-x-10 gap-y-3 text-base">
              {[
                "Send the money with bKash",
                "Type the transaction ID here",
                "It opens once the payment is verified",
              ].map((step, i) => (
                <li key={step} className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="border-ink grid size-7 shrink-0 place-items-center rounded-full border-[1.5px] font-semibold tabular-nums"
                  >
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </Block>
        )}
      </div>
    );
  }

  const { code, amount } = row;
  const has = all || paid.has(code);
  const bundle = semesters.find(({ level }) => level === row.level)!;
  const payment = sent.find(
    (one) => one.course === code || one.semester === row.level,
  );
  const free = Math.min(sampleSize(row, settings), row.lessonCount);
  const sample = [
    free && `${free} of ${row.lessonCount} lessons`,
    row.questionCount &&
      `${Math.min(settings.freeQuestions, row.questionCount)} of ${row.questionCount} questions`,
  ]
    .filter(Boolean)
    .join(" and ");
  return (
    <div className="stack page-width">
      <div className="flex items-start gap-5">
        <CoursePart
          code={code}
          lab={row.type === "lab"}
          className="size-20 max-lg:hidden"
        />
        <div className="min-w-0 flex-1">
          <PageHeader
            eyebrow={
              <span className="flex flex-wrap items-center gap-x-4">
                <AllCourses level={row.level} />
                <span>{code}</span>
              </span>
            }
            title={row.title}
            detail={
              has
                ? "You have full access to this course."
                : `You can try ${sample} for free. One payment unlocks the rest of this course permanently.`
            }
          >
            <Button asChild variant="outline">
              <Link href={courseHref(row) + "&level=" + row.level}>
                Open course
              </Link>
            </Button>
            {row.questionCount > 0 && (
              <Button asChild variant="outline">
                <Link href={questionsHref({ course: code })}>
                  Question bank
                </Link>
              </Button>
            )}
          </PageHeader>
        </div>
      </div>
      {manage}
      {!has && (
        <div className="rail">
          <Block>
            <Pay payment={payment} number={number}>
              {number && (
                <Checkout
                  key={code + amount}
                  course={code}
                  amount={amount}
                  number={number}
                />
              )}
            </Pay>
          </Block>
          {bundle.open && payment?.state !== "waiting" && (
            <Block title={"Or all of " + row.level}>
              <p className="text-base">
                {counted(bundle.left.length, "course")} for{" "}
                <strong className="tabular-nums">{taka(bundle.amount)}</strong>
                {bundle.amount < bundle.full &&
                  ` instead of ${taka(bundle.full)}`}
                .
              </p>
              <Button asChild variant="outline" className="mt-4 w-full">
                <Link href={semesterHref(row.level)} prefetch={false}>
                  Unlock the semester
                </Link>
              </Button>
            </Block>
          )}
        </div>
      )}
    </div>
  );
}

const AllCourses = ({ level }: { level: string }) => (
  <Link href={ACCESS + "?level=" + level} className="section-link w-fit">
    <ArrowLeft aria-hidden className="size-4" />
    All courses
  </Link>
);

/** What a semester costs, and how much less that is. */
const savings = ({ amount, full }: Semester) =>
  amount < full
    ? [
        { label: "One by one", value: taka(full) },
        { label: "You save", value: taka(full - amount) },
      ]
    : [{ label: "Together", value: taka(amount) }];

type State = { text: string; tone: "on" | "test" } | null;

/** Whether they have a course, or paid for it. Nothing when they can buy it. */
const stateOf = (
  { code, level }: Semester["courses"][number],
  all: boolean,
  paid: Set<string>,
  sent: Payment[],
): State =>
  all
    ? { text: "Included", tone: "on" }
    : paid.has(code)
      ? { text: "Purchased", tone: "on" }
      : sent.some(
            (one) =>
              one.state === "waiting" &&
              (one.course === code || one.semester === level),
          )
        ? { text: "Payment is being checked", tone: "test" }
        : null;

function Courses({
  title,
  courses,
  state,
}: {
  title: string;
  courses: Semester["courses"];
  state: (course: Semester["courses"][number]) => State;
}) {
  return (
    <Block title={title} className="@container">
      <ul className="divide-line border-line divide-y border-t">
        {courses.map((c) => {
          const now = state(c);
          return (
            <li key={c.code}>
              <Link
                className="group grid min-h-16 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 py-2.5"
                prefetch={false}
                href={checkoutHref(c.code)}
              >
                <CoursePart code={c.code} lab={c.type === "lab"} />
                <span className="min-w-0">
                  <span className="text-ink block text-base leading-snug font-semibold wrap-anywhere group-hover:underline group-hover:underline-offset-4">
                    {c.title}
                  </span>
                  <span className="text-muted-foreground block text-sm">
                    {c.code}
                  </span>
                </span>
                <span className="flex items-center gap-5 text-base tabular-nums max-sm:flex-col max-sm:items-end max-sm:gap-1">
                  {now ? (
                    <Tag
                      tone={now.tone}
                      className="max-sm:max-w-28 max-sm:text-right max-sm:whitespace-normal"
                    >
                      {now.text}
                    </Tag>
                  ) : (
                    <>
                      <span className="text-ink font-semibold">
                        {taka(c.amount)}
                      </span>
                      {/* All of the row is the link, so this only says so. */}
                      <span className="text-action text-sm font-medium">
                        Unlock
                      </span>
                    </>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Block>
  );
}

/** What became of the last payment, or the form for a new one. */
function Pay({
  payment,
  number,
  children,
}: {
  payment?: Payment;
  number?: string | null;
  children: ReactNode;
}) {
  if (payment?.state === "waiting") return <Pending payment={payment} />;
  return (
    <>
      {payment?.state === "refused" && (
        <p role="status" className="text-danger mb-4">
          We could not verify {payment.trxId}. Check the ID before trying again.
        </p>
      )}
      {number ? (
        children
      ) : (
        <p>Payments are closed. You can still use the free material.</p>
      )}
    </>
  );
}
