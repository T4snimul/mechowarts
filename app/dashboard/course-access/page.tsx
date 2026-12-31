import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/shared/page-header";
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
import { requireStudent } from "@/lib/student-session";
import { Checkout, Pending, SemesterCheckout } from "./forms";

export const metadata = { title: "Course access" };

type Semester = Awaited<ReturnType<typeof semesterOffers>>[number];
type Payment = Awaited<ReturnType<typeof ownPayments>>[number];

export default async function CourseAccess({
  searchParams,
}: {
  searchParams: Promise<{ course?: string; semester?: string }>;
}) {
  await requireStudent();
  const access = await getDashboardAccess();
  if (!access || guestMode()) notFound();
  const { course, semester } = await searchParams;
  const roll = access.studentId.slice(8);
  const all = included(access);
  const paid = all ? new Set<string>() : await purchases(roll);
  const [semesters, settings, sent, [bkash]] = await Promise.all([
    semesterOffers(paid),
    loadSettings(),
    all ? [] : ownPayments(roll),
    getScheduleDb()
      .select({ number: donationSettings.number })
      .from(donationSettings),
  ]);
  const number = bkash?.number;
  const manage = access.isAdmin && (
    <Link href={MANAGE} className="section-link w-fit">
      Change prices and see payments
    </Link>
  );

  const chosen = semesters.find(({ level }) => level === semester);
  if (chosen) {
    const { level, courses, left, open, full, amount } = chosen;
    const own = sent.find((payment) => payment.semester === level);
    const waiting = sent.find(
      (payment) =>
        payment.state === "waiting" &&
        courses.some(({ code }) => code === payment.course),
    );
    const has = all || !left.length;
    return (
      <div className="mx-auto grid max-w-2xl gap-7">
        <AllCourses />
        <PageHeader
          title={"Semester " + level}
          detail={
            has
              ? "You have full access to every course of this semester."
              : open
                ? `One payment unlocks ${counted(left.length, "course")} permanently.` +
                  (amount < full
                    ? ` Together they cost ${taka(amount)} instead of ${taka(full)}.`
                    : "")
                : "You have the other courses of this semester, so unlock the last one by itself."
          }
        />
        {manage}
        <Courses courses={courses} state={(c) => stateOf(c, all, paid)} />
        {!has &&
          open &&
          (waiting ? (
            <>
              <p>
                Your payment for {waiting.course} is checked first, because the
                price of the semester depends on it.
              </p>
              <Pending payment={waiting} />
            </>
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
          ))}
      </div>
    );
  }

  const row = semesters
    .flatMap(({ courses }) => courses)
    .find(({ code }) => code === course);
  if (!row)
    return (
      <div className="mx-auto grid max-w-3xl gap-6">
        <PageHeader
          title="Course access"
          detail={
            all
              ? "You have full access to every course."
              : "Unlock one course, or a full semester at once. Each has a free sample."
          }
        />
        {manage}
        <div className="grid gap-8" data-guide="semester-access">
          {semesters.map((one) => (
            <section key={one.level} className="grid gap-2">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h2 className="text-section">Semester {one.level}</h2>
                {!all && <SemesterLink semester={one} />}
              </div>
              <Courses
                courses={one.courses}
                state={(c) => stateOf(c, all, paid)}
              />
            </section>
          ))}
        </div>
      </div>
    );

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
    <div className="mx-auto grid max-w-2xl gap-7">
      <AllCourses />
      <PageHeader
        eyebrow={code}
        title={row.title}
        detail={
          has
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
        {!has && payment?.state !== "waiting" && (
          <SemesterLink semester={bundle} />
        )}
      </div>
      {manage}
      {!has && (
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
      )}
    </div>
  );
}

const AllCourses = () => (
  <Link href={ACCESS} className="section-link w-fit">
    All courses
  </Link>
);

const stateOf = (
  { code, amount }: Semester["courses"][number],
  all: boolean,
  paid: Set<string>,
) => (all ? "Included" : paid.has(code) ? "Purchased" : taka(amount));

function SemesterLink({
  semester: { level, open, amount, full },
}: {
  semester: Semester;
}) {
  return (
    open && (
      <Link
        href={semesterHref(level)}
        prefetch={false}
        className="section-link tabular-nums"
      >
        Unlock the full semester for {taka(amount)}
        {amount < full && ` instead of ${taka(full)}`}
      </Link>
    )
  );
}

function Courses({
  courses,
  state,
}: {
  courses: Semester["courses"];
  state: (course: Semester["courses"][number]) => string;
}) {
  return (
    <ul className="divide-line divide-y">
      {courses.map((c) => (
        <li key={c.code}>
          <Link
            className="text-action flex min-h-12 justify-between gap-4 py-3 hover:underline"
            prefetch={false}
            href={checkoutHref(c.code)}
          >
            {c.code} · {c.title}
            <span className="shrink-0 tabular-nums">{state(c)}</span>
          </Link>
        </li>
      ))}
    </ul>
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
        <p role="status">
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
