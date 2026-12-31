import Link from "next/link";
import { Pending } from "@/app/dashboard/course-access/forms";
import PageHeader from "@/components/shared/page-header";
import { getScheduleDb } from "@/db";
import { donationSettings } from "@/db/schema";
import { MANAGE } from "@/lib/course-access/rules";
import { taka } from "@/lib/notes/words";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import { requireStudent } from "@/lib/student-session";
import { cn } from "@/lib/utils";
import { roomText, sizeText, WALL } from "@/lib/wall/rules";
import { lastStoragePayment, storageOf } from "@/lib/wall/storage";
import StorageCheckout from "./checkout";

export const metadata = { title: "Storage" };

export default async function StoragePage() {
  await requireStudent();
  const access = await getDashboardAccess();
  if (!access) return null;
  const roll = access.studentId.slice(8);
  const [storage, payment, [bkash]] = await Promise.all([
    storageOf(roll),
    lastStoragePayment(roll),
    getScheduleDb()
      .select({ number: donationSettings.number })
      .from(donationSettings),
  ]);
  const { used, limit, boughtMb, settings } = storage;
  const { freeMb, packMb, packPrice } = settings;
  const near = used >= limit * 0.8;
  return (
    <div className="mx-auto grid max-w-2xl gap-7">
      <PageHeader
        title={`Your photos use ${sizeText(used)} of ${sizeText(limit)}`}
        detail={
          boughtMb
            ? `${roomText(freeMb)} are free for everybody, and you bought ${roomText(boughtMb)}. Only photos on the Wall count.`
            : `${roomText(freeMb)} are free for everybody. Only photos on the Wall count, and a photo takes about 0.4 MB.`
        }
      />
      <div className="grid gap-1.5" data-guide="storage">
        <span
          aria-hidden
          className="bg-steel block h-2 overflow-hidden rounded-xs"
        >
          <span
            className={cn(
              "block h-full",
              near ? "bg-danger" : "bg-muted-foreground",
            )}
            style={{ width: Math.min(100, (used * 100) / limit) + "%" }}
          />
        </span>
        {near && (
          <p className="text-danger text-sm">
            {used >= limit ? "Your storage is full" : "Close to the limit"}
          </p>
        )}
      </div>
      <div className="flex flex-wrap gap-5">
        <Link href={WALL + "?show=mine"} className="section-link">
          Delete posts to make room
        </Link>
        {access.isAdmin && (
          <Link href={MANAGE + "#storage"} className="section-link">
            Change the price and the free storage
          </Link>
        )}
      </div>
      <section
        aria-labelledby="more-storage"
        className="border-line grid gap-5 border-t pt-5"
      >
        <div className="grid gap-1">
          <h2 id="more-storage" className="text-section">
            {roomText(packMb)} more for {taka(packPrice)}
          </h2>
          <p className="text-muted-foreground text-base">
            You pay once and keep it. You can buy it again when you need more.
          </p>
        </div>
        {payment?.state === "waiting" ? (
          <Pending payment={payment} />
        ) : (
          <>
            {payment?.state === "refused" && (
              <p role="status">
                We could not verify {payment.trxId}. Check the ID before trying
                again.
              </p>
            )}
            {bkash?.number ? (
              <StorageCheckout
                // Paid for, so the next one starts with an empty form.
                key={`${packMb}-${packPrice}-${boughtMb}`}
                offer={{ packMb, packPrice }}
                number={bkash.number}
              />
            ) : (
              <p>Payments are closed at the moment.</p>
            )}
          </>
        )}
      </section>
    </div>
  );
}
