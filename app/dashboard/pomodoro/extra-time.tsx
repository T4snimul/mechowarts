"use client";

import Choice from "@/components/shared/choice";
import { Label } from "@/components/ui/label";
import { SheetBody } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { useFocus } from "@/lib/focus/store";

const REMINDERS = [1, 2, 3, 5, 10, 15, 20, 30];
const LIMITS = [5, 10, 15, 20, 30, 45, 60];
const options = (some: number[]) =>
  some.map((minutes) => [String(minutes), minutes + " min"] as const);

/** Whether the timer goes on after its time is up, and until when. */
export default function ExtraTime() {
  const { settings, set } = useFocus();
  const { goOn, extra, remindEvery } = settings;
  return (
    <SheetBody className="grid content-start gap-4 text-base">
      <Label className="min-h-11 justify-between text-base font-normal">
        Count extra time
        <Switch checked={goOn} onCheckedChange={(goOn) => set({ goOn })} />
      </Label>
      {goOn && (
        <>
          <div className="flex items-center justify-between gap-4">
            <span aria-hidden>Remind me every</span>
            <Choice
              label="Remind me every"
              className="w-28"
              value={String(remindEvery)}
              onChange={(value) => set({ remindEvery: Number(value) })}
              options={options(REMINDERS)}
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <span aria-hidden>Stop by itself after</span>
            <Choice
              label="Stop by itself after"
              className="w-28"
              value={String(extra)}
              onChange={(value) => set({ extra: Number(value) })}
              options={options(LIMITS)}
            />
          </div>
          <p className="text-muted-foreground text-sm">
            {remindEvery < extra
              ? `You hear a sound when your time is up, and every ${remindEvery} min after that.`
              : "You hear a sound when your time is up. The timer stops before the first reminder."}{" "}
            On a phone, keep the app open to hear it.
          </p>
        </>
      )}
    </SheetBody>
  );
}
