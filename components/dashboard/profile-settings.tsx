"use client";

import EditingShield from "./editing-shield";
import { useTheme } from "next-themes";
import { useClerk } from "@clerk/nextjs";
import {
  ChevronRight,
  Lightbulb,
  LogOut,
  Moon,
  Sun,
  UserRoundCog,
} from "lucide-react";
import { setGuides, useGuides } from "@/components/guide/store";
import Block from "@/components/shared/block";
import { Switch } from "@/components/ui/switch";
import { useHydrated } from "@/lib/use-hydrated";
import type { CalendarSetting } from "@/lib/google-calendar/data";
import type { ColoursId } from "@/lib/donations/colours";
import CalendarAddress from "./calendar-address";
import DeleteOwnAccount from "./delete-own-account";
import ColourChoice from "./colour-choice";
import OwnPassword from "./own-password";
import SignOut from "./sign-out";

const row =
  "flex min-h-13 w-full items-center gap-3 text-left text-base [&>svg]:size-5 [&>svg]:shrink-0 [&>svg]:text-muted-foreground";

/** How the app looks and works for you, and the way out. */
export default function ProfileSettings({
  roll,
  google,
  calendar,
  colours,
  admin = false,
  editing,
  toggleEditing,
}: {
  /** Left out for whoever can't delete their account. */
  roll?: string;
  /**
   * Their roll, and whether it has a password, when they signed in with Google
   * rather than with that password.
   */
  google?: { roll: string; password: boolean };
  /** Where their class calendar is shared, if their series has one. */
  calendar?: CalendarSetting | null;
  /** The colours of the app, and whether they have the perks of a donor. */
  colours?: { chosen: ColoursId; donor: boolean };
  admin?: boolean;
  /** Undefined for students without an editing role. */
  editing?: boolean;
  toggleEditing: () => Promise<void>;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useHydrated();
  const guides = useGuides();
  const clerk = useClerk();
  return (
    <>
      <Block title="Look">
        <div
          role="radiogroup"
          aria-label="Look"
          className="grid grid-cols-2 gap-2"
        >
          {(
            [
              ["light", "Light", Sun],
              ["dark", "Dark", Moon],
            ] as const
          ).map(([value, label, Icon]) => (
            <label
              key={value}
              className="border-line has-checked:border-action has-checked:text-action has-checked:bg-selected has-focus-visible:outline-ring flex min-h-20 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border text-base has-checked:font-semibold has-focus-visible:outline-2"
            >
              <input
                type="radio"
                name="look"
                value={value}
                checked={
                  hydrated && (resolvedTheme === "dark") === (value === "dark")
                }
                onChange={() => setTheme(value)}
                className="sr-only"
              />
              <Icon aria-hidden className="size-5" />
              {label}
            </label>
          ))}
        </div>
        {colours && (
          <div id="colours" className="scroll-mt-24">
            <ColourChoice {...colours} />
          </div>
        )}
      </Block>
      <Block
        title="Settings"
        guide="settings"
        aside={
          editing !== undefined && (
            <EditingShield editing={editing} toggleEditing={toggleEditing} />
          )
        }
      >
        <ul className="divide-line divide-y">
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
                admin={admin}
                className={row + " group"}
              />
            </li>
          )}
          <li>
            <SignOut google={!!google} className={row + " group"}>
              <LogOut aria-hidden />
              <span className="flex-1 group-hover:underline">Sign out</span>
            </SignOut>
          </li>
        </ul>
      </Block>
      {roll && (
        <DeleteOwnAccount
          roll={roll}
          google={!!google}
          className={row + " group px-5"}
        />
      )}
    </>
  );
}
