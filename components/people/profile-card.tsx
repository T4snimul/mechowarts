import type { ReactNode } from "react";
import { Droplet, Mail, Phone } from "lucide-react";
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
import { Button } from "@/components/ui/button";
import type { BadgeId } from "@/lib/badges/list";
import { contactLink } from "@/lib/contact-links";
import type { visibleDetails } from "@/lib/student-profile";
import { cn } from "@/lib/utils";

export type SharedField = Pick<
  NonNullable<ReturnType<typeof visibleDetails>>[number],
  "key" | "label" | "value"
>;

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

export type Profile = {
  name: string;
  photo?: string | null;
  /** The line below the name, such as a rank or a roll number. */
  detail?: ReactNode;
  /** Stands below that, such as the courses of a teacher. */
  tags?: ReactNode;
  blood?: string;
  badges?: BadgeId[];
  lines?: PersonLine[];
  links?: ProfileLink[];
  /** What to say when there are no details. */
  empty?: string;
  /** Its buttons. */
  children?: ReactNode;
};

/** It reaches over the whole card or row. What can be pressed by itself stands
 * above it. */
const whole =
  "text-ink focus-visible:after:outline-ring text-left wrap-anywhere after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2";

/** A number to call and an address to write to, as buttons. */
function Contacts({
  name,
  lines,
  icons,
}: {
  name: string;
  lines: PersonLine[];
  /** Only their pictures, for a row in a long list. */
  icons?: boolean;
}) {
  return lines.map(({ href, text }) => {
    if (!href) return null;
    const call = href.startsWith("tel:");
    const Icon = call ? Phone : Mail;
    const word = call ? "Call" : "Write";
    return (
      <Button
        key={href}
        asChild
        variant={icons ? "ghost" : "outline"}
        size={icons ? "icon" : "default"}
      >
        <a
          href={href}
          title={text}
          aria-label={`${word}${call ? "" : " to"} ${name}`}
        >
          <Icon aria-hidden className={icons ? "text-action size-5" : ""} />
          {!icons && word}
        </a>
      </Button>
    );
  });
}

function Links({ name, links }: { name: string; links: ProfileLink[] }) {
  return links.map(({ icon: Icon, label, href }) => (
    <Button key={label} asChild variant="ghost" size="icon">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} of ${name}`}
        title={label}
      >
        <Icon aria-hidden className="text-action size-5" />
      </a>
    </Button>
  ));
}

export function BloodGroup({ group }: { group: string }) {
  return (
    <span className="text-ink inline-flex shrink-0 items-center gap-1 text-sm font-semibold">
      <Droplet aria-hidden className="text-danger size-4 fill-current" />
      <span className="sr-only">Blood group </span>
      {group}
    </span>
  );
}

/**
 * Everything about a person: the picture on a strip of drawing paper, the name,
 * the buttons, and each detail by its name. It stands beside a list, or in a
 * side panel.
 */
export function OpenProfile({
  panel = false,
  name,
  photo,
  detail,
  tags,
  blood,
  badges = [],
  lines = [],
  links = [],
  empty,
  children,
}: Profile & { panel?: boolean }) {
  const Title = panel ? SheetTitle : "h2";
  const Detail = panel ? SheetDescription : "div";
  const all = [
    ...(blood ? [{ icon: Droplet, label: "Blood group", text: blood }] : []),
    ...lines,
    ...links,
  ];
  const details = (
    <>
      {all.length > 0 ? (
        <PersonDetails lines={all} />
      ) : (
        empty && <p className="text-muted-foreground text-base">{empty}</p>
      )}
      <BadgeList badges={badges} />
    </>
  );
  return (
    <>
      <div
        aria-hidden
        className={cn(
          "drawing-paper border-line shrink-0 border-b",
          panel ? "h-28" : "h-24",
        )}
      />
      <SheetHeader className={cn("gap-4 pt-0 pb-4", !panel && "px-5")}>
        <TeacherAvatar
          size={panel ? "xl" : "card"}
          name={name}
          photo={photo ?? undefined}
          className={cn("ring-sheet ring-4", panel ? "-mt-14" : "-mt-10")}
        />
        <div className="grid gap-1 wrap-anywhere">
          <Title
            className={cn("text-ink", panel ? "text-title" : "text-section")}
          >
            {name}
          </Title>
          {detail && (
            <Detail className="text-muted-foreground text-base tabular-nums">
              {detail}
            </Detail>
          )}
          {tags}
        </div>
      </SheetHeader>
      {panel ? (
        <SheetBody>
          {details}
          {children && <SheetFooter>{children}</SheetFooter>}
        </SheetBody>
      ) : (
        <div className="grid gap-5 px-5 pb-5">
          {children && (
            <div className="flex flex-wrap gap-2 [&>:is(a,button)]:flex-1">
              {children}
            </div>
          )}
          {details}
        </div>
      )}
    </>
  );
}

/** The same in a side panel. */
export function ProfilePanel({
  onCloseAutoFocus,
  ...person
}: Profile & { onCloseAutoFocus?: (event: Event) => void }) {
  return (
    <SheetContent
      className="overflow-y-auto sm:max-w-md"
      onCloseAutoFocus={onCloseAutoFocus}
      {...(!person.detail && { "aria-describedby": undefined })}
    >
      <OpenProfile panel {...person} />
    </SheetContent>
  );
}

/**
 * The card of a person in a grid: the picture beside the name, the details, and
 * the buttons at the foot. A press anywhere else opens the panel.
 */
export default function ProfileCard(person: Profile) {
  const { name, photo, detail, tags, blood, empty, children } = person;
  const { badges = [], lines = [], links = [] } = person;
  const ways = lines.filter(({ href }) => href);
  const facts = lines.filter(({ href }) => !href);
  return (
    <Sheet>
      <article
        data-guide="person"
        aria-label={name}
        className="border-line bg-sheet hover:border-action relative flex h-full flex-col gap-4 rounded-xl border p-4"
      >
        <div className="flex items-start gap-4">
          <TeacherAvatar size="lg" name={name} photo={photo ?? undefined} />
          <div className="min-w-0 flex-1">
            <h3>
              <SheetTrigger className={cn("text-section", whole)}>
                {name}
              </SheetTrigger>
            </h3>
            {detail && (
              <div className="text-muted-foreground text-sm wrap-anywhere tabular-nums">
                {detail}
              </div>
            )}
            {tags}
            <BadgeLine badges={badges} />
          </div>
          {blood && <BloodGroup group={blood} />}
        </div>
        {(facts.length > 0 || links.length > 0) && (
          <div className="flex items-end justify-between gap-3">
            <dl className="grid min-w-0 gap-2">
              {facts.map(({ icon: Icon, label, text }) => (
                <div key={label} className="flex items-start gap-2.5 text-sm">
                  <dt title={label} className="text-muted-foreground">
                    <Icon aria-hidden className="size-5" />
                    <span className="sr-only">{label}</span>
                  </dt>
                  <dd className="min-w-0 wrap-anywhere">{text}</dd>
                </div>
              ))}
            </dl>
            {links.length > 0 && (
              <div className="relative z-10 -my-2.5 -mr-2 flex shrink-0">
                <Links name={name} links={links} />
              </div>
            )}
          </div>
        )}
        {empty && !lines.length && !links.length && !blood && (
          <p className="text-muted-foreground text-sm">{empty}</p>
        )}
        {(children || ways.length > 0) && (
          <footer className="relative z-10 mt-auto flex flex-wrap gap-2 [&>:is(a,button)]:flex-1">
            <Contacts name={name} lines={ways} />
            {children}
          </footer>
        )}
      </article>
      <ProfilePanel {...person} />
    </Sheet>
  );
}

/** A person as one line of a list. A press on it opens the same panel. */
export function ProfileRow({
  lead,
  say,
  aside,
  contacts,
  tools,
  ...person
}: Profile & {
  /** Stands above the name, such as what somebody can help with. */
  lead?: string;
  /** Goes on after the name, such as "wants to be friends". */
  say?: string;
  /** A short fact in a column of its own, where there is room. */
  aside?: ReactNode;
  /** How to call or write, in words or only as pictures. */
  contacts?: "words" | "icons";
  /** What can be pressed in the row itself. */
  tools?: ReactNode;
}) {
  const { name, photo, detail, tags, lines = [], links = [] } = person;
  return (
    <Sheet>
      <article
        data-guide="person"
        aria-label={name}
        className="hover:bg-muted relative -mx-2 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-md px-2 py-3"
      >
        <TeacherAvatar
          size={lead ? "lg" : "md"}
          name={name}
          photo={photo ?? undefined}
        />
        <div className="min-w-0 flex-1 basis-32">
          {lead && <p className="text-section text-ink">{lead}</p>}
          <h3>
            <SheetTrigger
              className={cn(
                "text-base",
                lead ? "font-medium" : "font-semibold",
                whole,
              )}
            >
              {name}
              {say && " " + say}
            </SheetTrigger>
          </h3>
          {detail && (
            <div className="text-muted-foreground text-sm wrap-anywhere tabular-nums">
              {detail}
            </div>
          )}
          {tags}
        </div>
        {aside && (
          <div className="text-muted-foreground w-36 text-sm max-md:hidden">
            {aside}
          </div>
        )}
        {(contacts || tools) && (
          <div className="relative z-10 flex flex-wrap gap-2">
            {contacts && (
              <Contacts
                name={name}
                lines={lines}
                icons={contacts === "icons"}
              />
            )}
            {contacts && links.length > 0 && (
              <span className="flex max-sm:hidden">
                <Links name={name} links={links} />
              </span>
            )}
            {tools}
          </div>
        )}
      </article>
      <ProfilePanel {...person} />
    </Sheet>
  );
}
