"use client";

import { useId, useState } from "react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { StorageSettings } from "@/lib/wall/rules";
import { saveStorageSettings } from "@/lib/wall/storage-actions";

const fields: { key: keyof StorageSettings; label: string; most: number }[] = [
  { key: "freeMb", label: "Free MB for each student", most: 10_000 },
  { key: "packMb", label: "MB sold at a time", most: 100_000 },
  { key: "packPrice", label: "Price of that, in taka", most: 100_000 },
];

/** How much room photos on the Wall get, and what more of it costs. */
export default function StoragePrices({
  settings,
}: {
  settings: StorageSettings;
}) {
  const id = useId();
  const [typed, type] = useState(() => ({
    freeMb: String(settings.freeMb),
    packMb: String(settings.packMb),
    packPrice: String(settings.packPrice),
  }));
  const action = useScheduleAction(JSON.stringify(typed));
  const changed = fields.some(
    ({ key }) => typed[key] !== String(settings[key]),
  );
  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        void action.run(() =>
          saveStorageSettings({
            freeMb: Number(typed.freeMb),
            packMb: Number(typed.packMb),
            packPrice: Number(typed.packPrice),
          }),
        );
      }}
    >
      <p className="text-muted-foreground max-w-prose text-base">
        For photos on the Wall. What somebody bought before stays as large as it
        was. Cloudflare gives 10 GB for free and takes money for more.
      </p>
      <div className="grid items-end gap-4 sm:grid-cols-3">
        {fields.map(({ key, label, most }) => (
          <div key={key} className="grid gap-2">
            <Label htmlFor={id + key}>{label}</Label>
            <Input
              id={id + key}
              type="number"
              required
              min={1}
              max={most}
              value={typed[key]}
              onChange={({ target }) => type({ ...typed, [key]: target.value })}
            />
          </div>
        ))}
      </div>
      <Button
        variant="outline"
        className="w-fit"
        disabled={!changed || action.pending}
      >
        Save storage
      </Button>
      <ActionError error={action.error} />
    </form>
  );
}
