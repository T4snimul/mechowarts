import type { ReactNode } from "react";
import { Droplet } from "lucide-react";
import TeacherAvatar from "@/components/schedule/teacher-avatar";
import { BadgeLine } from "@/components/shared/person-badges";
import { profileIcons } from "@/components/shared/profile-icons";
import type { BadgeId } from "@/lib/badges/list";
import SocialLinks, { isSocial, type SharedField } from "./social-links";

/**
 * A student with everything they share: blood group beside the name, where they
 * come from below it, and their contacts as icons.
 */
export default function StudentCard({
  name,
  roll,
  photo,
  level,
  badges = [],
  fields,
  children,
}: {
  name: string;
  roll: string;
  photo: string | null;
  level?: number;
  badges?: BadgeId[];
  fields: SharedField[];
  /** Its buttons. */
  children?: ReactNode;
}) {
  const blood = fields.find(({ key }) => key === "bloodGroup")?.value;
  const lines = fields.filter(
    (field) => field.key !== "bloodGroup" && !isSocial(field),
  );
  return (
    <article
      data-guide="person"
      aria-label={name}
      className="border-line bg-sheet flex h-full flex-col gap-4 rounded-xl border p-4"
    >
      <header className="flex items-start gap-3">
        <TeacherAvatar size="lg" name={name} photo={photo ?? undefined} />
        <div className="min-w-0 flex-1">
          <h3 className="text-ink text-base font-semibold wrap-anywhere">
            {name}
          </h3>
          <p className="text-muted-foreground text-sm tabular-nums">
            {roll}
            {level !== undefined && ` · Level ${level}`}
          </p>
          <BadgeLine badges={badges} />
        </div>
        {blood && (
          <p className="border-danger text-danger flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-sm font-semibold">
            <Droplet aria-hidden className="size-4" />
            <span className="sr-only">Blood group </span>
            {blood}
          </p>
        )}
      </header>
      {!fields.length && (
        <p className="text-muted-foreground text-base">
          No other details shared yet.
        </p>
      )}
      <div className="flex items-end justify-between gap-3 empty:hidden">
        {lines.length > 0 && (
          <dl className="grid min-w-0 gap-2">
            {lines.map(({ key, label, value }) => {
              const Icon = profileIcons[key];
              return (
                <div key={key} className="flex items-start gap-2.5 text-base">
                  <dt title={label} className="text-muted-foreground pt-0.5">
                    <Icon aria-hidden className="size-5" />
                    <span className="sr-only">{label}</span>
                  </dt>
                  <dd className="min-w-0 wrap-anywhere">{value}</dd>
                </div>
              );
            })}
          </dl>
        )}
        <SocialLinks name={name} fields={fields} />
      </div>
      <footer className="mt-auto flex flex-wrap items-center gap-2 empty:hidden">
        {children}
      </footer>
    </article>
  );
}
