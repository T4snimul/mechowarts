import { profileIcons } from "@/components/shared/profile-icons";
import { contactLink } from "@/lib/contact-links";
import type { visibleDetails } from "@/lib/student-profile";

export type SharedField = NonNullable<
  ReturnType<typeof visibleDetails>
>[number];

/** Whether a detail is an address to open, which shows as an icon. */
export const isSocial = ({ key, value }: SharedField) =>
  !!contactLink(key, value);

/** WhatsApp and Facebook of a student, one round icon each. */
export default function SocialLinks({
  name,
  fields,
}: {
  name: string;
  fields: SharedField[];
}) {
  const links = fields.filter(isSocial);
  if (!links.length) return null;
  return (
    <ul className="flex shrink-0 gap-1.5">
      {links.map(({ key, label, value }) => {
        const Icon = profileIcons[key];
        return (
          <li key={key}>
            <a
              href={contactLink(key, value)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} on ${label}`}
              title={label}
              className="border-line text-muted-foreground hover:border-action hover:text-action grid size-10 place-items-center rounded-full border max-lg:size-11"
            >
              <Icon aria-hidden className="size-5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
