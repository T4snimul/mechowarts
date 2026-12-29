"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Palette } from "lucide-react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import { chooseColours } from "@/lib/donations/actions";
import { colours, type ColoursId } from "@/lib/donations/colours";

/** The colours of the app, which are a thank you for donors. */
export default function ColourChoice({
  chosen,
  donor,
}: {
  chosen: ColoursId;
  donor: boolean;
}) {
  const [shown, setShown] = useState(chosen);
  const action = useScheduleAction();
  return (
    <div className="flex items-start gap-3 py-3">
      <Palette
        aria-hidden
        className="text-muted-foreground mt-0.5 size-5 shrink-0"
      />
      <div className="grid min-w-0 flex-1 gap-2">
        <div>
          <p id="colours-title" className="text-base">
            Colours of the app
          </p>
          {!donor && (
            <p className="text-muted-foreground text-sm">
              <Link
                href="/dashboard/donate"
                className="text-action underline max-lg:-my-2.5 max-lg:inline-block max-lg:py-2.5"
              >
                Donate
              </Link>{" "}
              to choose your own.
            </p>
          )}
        </div>
        {donor && (
          <div
            role="radiogroup"
            aria-labelledby="colours-title"
            className="-ml-2 flex flex-wrap"
          >
            {colours.map(({ id, name, swatch }) => (
              <label
                key={id}
                title={name}
                className="has-checked:outline-ink has-focus-visible:outline-ring grid size-10.5 cursor-pointer place-items-center rounded-lg has-checked:outline-2 has-checked:-outline-offset-2 has-focus-visible:outline-2"
              >
                <input
                  type="radio"
                  name="colours"
                  value={id}
                  aria-label={name}
                  checked={shown === id}
                  onChange={async () => {
                    setShown(id);
                    if (!(await action.run(() => chooseColours(id))))
                      setShown(shown);
                  }}
                  className="sr-only"
                />
                <span
                  aria-hidden
                  style={{ backgroundColor: swatch }}
                  className="grid size-7 place-items-center rounded-full text-white"
                >
                  {shown === id && <Check className="size-4" />}
                </span>
              </label>
            ))}
          </div>
        )}
        <ActionError error={action.error} />
      </div>
    </div>
  );
}
