import type { ReactNode } from "react";
import { Droplet } from "lucide-react";
import TeacherAvatar from "@/components/schedule/teacher-avatar";
import { BadgeLine, BadgeList } from "@/components/shared/person-badges";
import PersonDetails, {
  type PersonLine,
} from "@/components/shared/person-details";
import { profileIcons } from "@/components/shared/profile-icons";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { BadgeId } from "@/lib/badges/list";
import { contactLink } from "@/lib/contact-links";
import type { visibleDetails } from "@/lib/student-profile";

type SharedField = NonNullable<ReturnType<typeof visibleDetails>>[number];

/** Another place to find somebody, which shows as a round icon. */
export type ProfileLink = PersonLine & { href: string };

/** What a student shares, sorted into the places it has on their card. */
export function sharedParts(fields: SharedField[]) {
  const parts = {
    blood: undefined as string | undefined,
    lines: [] as PersonLine[],
    links: [] as ProfileLink[],
  };
  for (const { key, label, value } of fields) {
    const icon = profileIcons[key];
    const href = contactLink(key, value);
    if (key === "bloodGroup") parts.blood = value;
    else if (href) parts.links.push({ icon, label, text: value, href });
    else parts.lines.push({ icon, label, text: value });
  }
  return parts;
}

/**
 * The card of a person on every page of people in Family: the picture on a strip of
 * drawing paper, the name and one line, the details, and the buttons at the
 * foot. A press anywhere else opens a panel with all of it, larger and with the
 * name of each detail.
 */
export default function ProfileCard({
  name,
  photo,
  detail,
  blood,
  badges = [],
  lines = [],
  links = [],
  empty,
  children,
}: {
  name: string;
  photo?: string | null;
  /** The line below the name, such as a rank or a roll number. */
  detail?: ReactNode;
  blood?: string;
  badges?: BadgeId[];
  lines?: PersonLine[];
  links?: ProfileLink[];
  /** What to say when there are no details. */
  empty?: string;
  /** Its buttons. They share the width. */
  children?: ReactNode;
}) {
  const all = [
    ...(blood ? [{ icon: Droplet, label: "Blood group", text: blood }] : []),
    ...lines,
    ...links,
  ];
  return (
    <Sheet>
      <article
        data-guide="person"
        aria-label={name}
        className="border-line bg-sheet hover:border-action relative flex h-full flex-col overflow-hidden rounded-xl border"
      >
        <div aria-hidden className="drawing-paper border-line h-16 border-b" />
        <div className="flex flex-1 flex-col px-4 pb-4">
          <div className="flex h-11 items-start justify-between gap-3">
            <TeacherAvatar
              size="card"
              name={name}
              photo={photo ?? undefined}
              className="ring-sheet -mt-10 ring-4"
            />
            {links.length > 0 && (
              <ul className="relative z-10 -mr-2 flex gap-1 pt-1">
                {links.map(({ icon: Icon, label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label} of ${name}`}
                      title={label}
                      className="text-muted-foreground hover:bg-muted hover:text-action grid size-9 place-items-center rounded-full max-lg:size-11"
                    >
                      <Icon aria-hidden className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="mt-2 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3>
                {/* It reaches over the whole card. What can be pressed by itself
                  stands above it. */}
                <SheetTrigger className="text-section text-ink focus-visible:after:outline-ring text-left wrap-anywhere after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2">
                  {name}
                </SheetTrigger>
              </h3>
              {detail && (
                <p className="text-muted-foreground text-sm wrap-anywhere tabular-nums">
                  {detail}
                </p>
              )}
            </div>
            {blood && (
              <p className="border-line text-ink flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-sm font-semibold">
                <Droplet
                  aria-hidden
                  className="text-danger size-4 fill-current"
                />
                <span className="sr-only">Blood group </span>
                {blood}
              </p>
            )}
          </div>
          <BadgeLine badges={badges} />
          {lines.length > 0 && (
            <dl className="mt-4 grid gap-2">
              {lines.map(({ icon: Icon, label, text, href }) => (
                <div key={label} className="flex items-start gap-2.5 text-sm">
                  <dt title={label} className="text-muted-foreground">
                    <Icon aria-hidden className="size-5" />
                    <span className="sr-only">{label}</span>
                  </dt>
                  <dd className="min-w-0 wrap-anywhere">
                    {href ? (
                      <a
                        href={href}
                        className="hover:text-action relative z-10 inline-block hover:underline max-lg:-my-3 max-lg:py-3"
                      >
                        {text}
                      </a>
                    ) : (
                      text
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {empty && !lines.length && !links.length && !blood && (
            <p className="text-muted-foreground mt-4 text-sm">{empty}</p>
          )}
          {children && (
            <footer className="mt-auto pt-4">
              <div className="relative z-10 flex flex-wrap gap-2 [&>:is(a,button)]:flex-1">
                {children}
              </div>
            </footer>
          )}
        </div>
      </article>
      <SheetContent
        className="overflow-y-auto sm:max-w-md"
        {...(!detail && { "aria-describedby": undefined })}
      >
        <div
          aria-hidden
          className="drawing-paper border-line h-28 shrink-0 border-b"
        />
        <SheetHeader className="gap-4 pt-0 pb-4">
          <TeacherAvatar
            size="xl"
            name={name}
            photo={photo ?? undefined}
            className="ring-sheet -mt-14 ring-4"
          />
          <div className="grid gap-1 wrap-anywhere">
            <SheetTitle className="text-title">{name}</SheetTitle>
            {detail && (
              <SheetDescription className="text-muted-foreground text-base tabular-nums">
                {detail}
              </SheetDescription>
            )}
          </div>
        </SheetHeader>
        <SheetBody>
          {all.length > 0 ? (
            <PersonDetails lines={all} />
          ) : (
            empty && <p className="text-muted-foreground text-base">{empty}</p>
          )}
          <BadgeList badges={badges} />
          {children && <SheetFooter>{children}</SheetFooter>}
        </SheetBody>
      </SheetContent>
    </Sheet>
  );
}
