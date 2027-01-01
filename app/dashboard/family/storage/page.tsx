import Link from "next/link";
import { Pending } from "@/app/dashboard/course-access/forms";
import Bench from "@/components/shared/bench";
import Block from "@/components/shared/block";
import PageHeader from "@/components/shared/page-header";
import { getScheduleDb } from "@/db";
import { donationSettings } from "@/db/schema";
import { MANAGE } from "@/lib/course-access/rules";
import { taka } from "@/lib/notes/words";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import { counted } from "@/lib/schedule/names";
import { requireStudent } from "@/lib/student-session";
import { cn } from "@/lib/utils";
import { roomText, sizeText, WALL } from "@/lib/wall/rules";
import { lastStoragePayment, storageOf } from "@/lib/wall/storage";
import StorageCheckout from "./checkout";

export const metadata = { title: "Storage" };

/** About what one photo takes, in MB. */
const PHOTO = 0.4;
/** More squares than this can't be counted, so each stands for several. */
const SQUARES = 100;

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
  const full = used >= limit;
  const inMb = (bytes: number) => bytes / 1024 / 1024;
  const fit = Math.floor(inMb(limit) / PHOTO);
  const left = Math.floor(inMb(Math.max(0, limit - used)) / PHOTO);
  const each = Math.ceil(fit / SQUARES);
  const squares = Math.floor(fit / each);
  const taken = Math.min(squares, Math.ceil(inMb(used) / PHOTO / each));
  return (
    <div className="stack page-width">
      <PageHeader
        title={
          left
            ? `Room for about ${counted(left, "more photo", "more photos")}`
            : "Your storage is full"
        }
        detail={`Your photos on the Wall use ${sizeText(used)} of ${sizeText(limit)}. Nothing else counts.`}
        facts={[
          { label: "Used", value: sizeText(used) },
          { label: "Free for all", value: roomText(freeMb) },
          { label: "Bought", value: boughtMb ? roomText(boughtMb) : "None" },
        ]}
      />
      <div className="rail">
        <Bench aria-labelledby="your-room" data-guide="storage">
          <h2 id="your-room" className="text-section mb-4">
            Your {sizeText(limit)}
          </h2>
          <div
            aria-hidden
            className="grid grid-cols-[repeat(auto-fill,minmax(1.75rem,1fr))] gap-1.5 @lg:grid-cols-[repeat(auto-fill,minmax(2.5rem,1fr))] @lg:gap-2"
          >
            {Array.from({ length: squares }, (_, i) => (
              <span
                key={i}
                className={cn(
                  "aspect-square rounded-xs border",
                  i >= taken
                    ? "border-dash border-dashed"
                    : near
                      ? "border-danger bg-danger"
                      : "border-ink bg-ink/85",
                )}
              />
            ))}
          </div>
          {near && (
            <p className="text-danger mt-4 text-base">
              {full ? "Your storage is full." : "Close to the limit."}
            </p>
          )}
          <p className="text-muted-foreground mt-4 text-base">
            {each > 1
              ? `One square is about ${each} photos of ${PHOTO} MB. `
              : `One square is one photo of about ${PHOTO} MB. `}
            Dashed is still free.
          </p>
          <Link href={WALL + "?show=mine"} className="section-link mt-3 w-fit">
            Delete posts to make room
          </Link>
        </Bench>
        <Block title={roomText(packMb) + " more"}>
          <p className="text-base">
            <span className="text-title text-ink tabular-nums">
              {taka(packPrice)}
            </span>{" "}
            once
          </p>
          <p className="text-muted-foreground mt-1 mb-4 text-base">
            Room for about {Math.floor(packMb / PHOTO).toLocaleString("en")}{" "}
            photos. You keep it, and can buy it again.
          </p>
          <div className="border-line border-t pt-4">
            {payment?.state === "waiting" ? (
              <Pending payment={payment} />
            ) : (
              <>
                {payment?.state === "refused" && (
                  <p role="status" className="mb-3">
                    We could not verify {payment.trxId}. Check the ID before
                    trying again.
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
                  <p className="text-base">
                    Payments are closed at the moment.
                  </p>
                )}
              </>
            )}
          </div>
          {access.isAdmin && (
            <Link
              href={MANAGE + "#storage"}
              className="section-link mt-4 w-fit"
            >
              Change the price and the free storage
            </Link>
          )}
        </Block>
      </div>
    </div>
  );
}
