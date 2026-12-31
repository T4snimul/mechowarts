"use client";

import { PayForm } from "@/app/dashboard/course-access/forms";
import type { StorageSettings } from "@/lib/wall/rules";
import { buyStorage } from "@/lib/wall/storage-actions";

export default function StorageCheckout({
  offer,
  number,
}: {
  offer: Pick<StorageSettings, "packMb" | "packPrice">;
  number: string;
}) {
  return (
    <PayForm
      amount={offer.packPrice}
      number={number}
      pay={(transaction) => buyStorage(offer, transaction)}
    />
  );
}
