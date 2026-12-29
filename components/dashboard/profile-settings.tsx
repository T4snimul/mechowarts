"use client";

import { useTransition } from "react";
import { useTheme } from "next-themes";
import { useClerk } from "@clerk/nextjs";
import {
  ChevronRight,
  Lightbulb,
  LogOut,
  Moon,
  SquarePen,
  UserRoundCog,
} from "lucide-react";
import { setGuides, useGuides } from "@/components/guide/store";
import { Switch } from "@/components/ui/switch";
import { rollLogout } from "@/lib/roll-actions";
import { useHydrated } from "@/lib/use-hydrated";
import type { CalendarSetting } from "@/lib/google-calendar/data";
import type { ColoursId } from "@/lib/donations/colours";
import CalendarAddress from "./calendar-address";
import ColourChoice from "./colour-choice";
import OwnPassword from "./own-password";

const row =
  "flex min-h-13 w-full items-center gap-3 text-left text-base [&>svg]:size-5 [&>svg]:shrink-0 [&>svg]:text-muted-foreground";

/** How the app looks and works for you, and the way out. */
export default function ProfileSettings({
  google,
  calendar,
  colours,
  editing,
  toggleEditing,
}: {
  /**
   * Their roll, and whether it has a password, when they signed in with Google
   * rather than with that password.
   */
  google?: { roll: string; password: boolean };
  /** Where their class calendar is shared, if their series has one. */
  calendar?: CalendarSetting | null;
  /** The colours of the app, and whether they donated and may choose. */
  colours?: { chosen: ColoursId; donor: boolean };
  /** Whether an administrator is editing. Undefined for everyone else. */
  editing?: boolean;
  toggleEditing: () => Promise<void>;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useHydrated();
  const guides = useGuides();
  const clerk = useClerk();
  const [pending, start] = useTransition();
  return (
    <section aria-labelledby="settings-title" data-guide="settings">
      <h2 id="settings-title" className="text-section mb-2">
        Settings
      </h2>
      <ul className="border-line divide-line divide-y border-y">
        <li>
          <label className={row + " cursor-pointer"}>
            <Moon aria-hidden />
            <span className="flex-1">Dark mode</span>
            <Switch
              checked={hydrated && resolvedTheme === "dark"}
              onCheckedChange={(dark) => setTheme(dark ? "dark" : "light")}
            />
          </label>
        </li>
        {colours && (
          <li id="colours" className="scroll-mt-24">
            <ColourChoice {...colours} />
          </li>
        )}
        <li>
          <label className={row + " cursor-pointer"}>
            <Lightbulb aria-hidden />
            <span className="flex-1 py-2">
              Page guides
              <span className="text-muted-foreground block text-sm">
                At most one a day. Turn on again to see them all
              </span>
            </span>
            <Switch
              checked={hydrated && !guides.off}
              onCheckedChange={setGuides}
            />
          </label>
        </li>
        {editing !== undefined && (
          <li>
            <label className={row + " cursor-pointer"}>
              <SquarePen aria-hidden />
              <span className="flex-1 py-2">
                Admin editing
                <span className="text-muted-foreground block text-sm">
                  Adds editing to Courses and Calendar, and hides your own
                  attendance and marks there. Opens the Memories of every series
                  too. The Admin pages can always edit.
                </span>
              </span>
              <Switch
                checked={editing !== pending}
                disabled={pending}
                onCheckedChange={() => start(toggleEditing)}
              />
            </label>
          </li>
        )}
        {calendar && (
          <li id="google-calendar" className="scroll-mt-24">
            <CalendarAddress setting={calendar} className={row + " group"} />
          </li>
        )}
        {google && (
          <li>
            <button
              type="button"
              className={row + " group"}
              onClick={() => clerk.openUserProfile()}
            >
              <UserRoundCog aria-hidden />
              <span className="flex-1 group-hover:underline">
                Google account
              </span>
              <ChevronRight aria-hidden />
            </button>
          </li>
        )}
        {google && (
          <li>
            <OwnPassword
              roll={google.roll}
              chosen={google.password}
              admin={editing !== undefined}
              className={row + " group"}
            />
          </li>
        )}
        <li>
          <button
            type="button"
            className={row + " group"}
            disabled={pending}
            onClick={() =>
              google
                ? void clerk.signOut({ redirectUrl: "/sign-in" })
                : start(rollLogout)
            }
          >
            <LogOut aria-hidden />
            <span className="flex-1 group-hover:underline">Sign out</span>
          </button>
        </li>
      </ul>
    </section>
  );
}
