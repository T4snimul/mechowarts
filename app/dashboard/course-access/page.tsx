import Link from "next/link";
import { and, desc, eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import PageHeader from "@/components/shared/page-header";
import { getScheduleDb } from "@/db";
import { courseDiscounts, donations, donationSettings } from "@/db/schema";
import { offerings, purchases } from "@/lib/course-access/data";
import {
  checkoutHref,
  included,
  defaultPrice,
  FREE_QUESTIONS,
  sampleSize,
} from "@/lib/course-access/rules";
import { guestMode } from "@/lib/guest-rules";

import { taka } from "@/lib/notes/words";
import { questionsHref } from "@/lib/questions/marking";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import { courseHref } from "@/lib/schedule/machines";
import { requireStudent } from "@/lib/student-session";
import { Checkout, Pricing, Pending } from "./forms";

export const metadata = { title: "Course access" };

export default async function CourseAccess({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  await requireStudent();
  const access = await getDashboardAccess();
  if (!access || guestMode()) notFound();
  const { course } = await searchParams;
  const fullAccess = included(access);
  const [courses, paid] = await Promise.all([
    offerings(),
    fullAccess ? new Set<string>() : purchases(access.studentId.slice(8)),
  ]);
  const row = courses.find((c) => c.code === course);
  if (!row)
    return (
      <div className="mx-auto grid max-w-3xl gap-6">
        <PageHeader
          title="Course access"
          detail={
            access.isAdmin
              ? "Choose a course to set its price and discount codes."
              : "Choose a course to see what is included."
          }
        />
        <ul className="divide-line divide-y">
          {courses.map((c) => (
            <li key={c.code}>
              <Link
                className="text-action flex min-h-12 justify-between gap-4 py-3 hover:underline"
                prefetch={false}
                href={checkoutHref(c.code)}
              >
                {c.code} · {c.title}
                <span className="shrink-0 tabular-nums">
                  {access.isAdmin
                    ? taka(c.amount)
                    : fullAccess
                      ? "Included"
                      : paid.has(c.code)
                        ? "Purchased"
                        : taka(c.amount)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  const { code, amount } = row;
  const db = getScheduleDb();
  const full = fullAccess || paid.has(code);
  const [discounts, [payment], [settings]] = await Promise.all([
    access.isAdmin
      ? db
          .select()
          .from(courseDiscounts)
          .where(eq(courseDiscounts.course, code))
      : [],
    full
      ? []
      : db
          .select({
            id: donations.id,
            trxId: donations.trxId,
            state: donations.state,
            amount: donations.amount,
          })
          .from(donations)
          .where(
            and(
              eq(donations.course, code),
              eq(donations.roll, access.studentId.slice(8)),
            ),
          )
          .orderBy(desc(donations.createdAt))
          .limit(1),
    full
      ? []
      : db.select({ number: donationSettings.number }).from(donationSettings),
  ]);
  const free = Math.min(sampleSize(row), row.lessonCount);
  const sample = [
    free && `${free} of ${row.lessonCount} lessons`,
    row.questionCount &&
      `${Math.min(FREE_QUESTIONS, row.questionCount)} of ${row.questionCount} questions`,
  ]
    .filter(Boolean)
    .join(" and ");
  return (
    <div className="mx-auto grid max-w-2xl gap-7">
      <Link href="/dashboard/course-access" className="section-link w-fit">
        All courses
      </Link>
      <PageHeader
        eyebrow={code}
        title={row.title}
        detail={
          full
            ? "You have full access to this course."
            : `You can try ${sample} for free. One payment unlocks the rest of this course permanently.`
        }
      />
      <div className="flex flex-wrap gap-5">
        <Link
          href={courseHref(row) + "&level=" + row.level}
          className="section-link"
        >
          Open course
        </Link>
        {row.questionCount > 0 && (
          <Link href={questionsHref({ course: code })} className="section-link">
            Question bank
          </Link>
        )}
      </div>
      {access.isAdmin && (
        <Pricing
          key={code + amount}
          course={code}
          amount={amount}
          standard={defaultPrice(row.credits)}
          discounts={discounts}
        />
      )}
      {!full &&
        (payment?.state === "waiting" ? (
          <Pending payment={payment} />
        ) : (
          <>
            {payment?.state === "refused" && (
              <p role="status">
                We could not verify {payment.trxId}. Check the ID before trying
                again.
              </p>
            )}
            {settings?.number ? (
              <Checkout
                key={code + amount}
                course={code}
                amount={amount}
                number={settings.number}
              />
            ) : (
              <p>Payments are closed. You can still use the free material.</p>
            )}
          </>
        ))}
    </div>
  );
}
