import type { ComponentType } from "react";
import { Droplet, GraduationCap, MapPin, School } from "lucide-react";
import { FacebookIcon, WhatsappIcon } from "@/components/icons/social-icons";
import type { ShownFieldKey } from "@/lib/student-profile";

/** An icon of Lucide, or one of ours. */
export type Icon = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true";
}>;

/** The same icon for a detail on your profile and on the Students page. */
export const profileIcons: Record<ShownFieldKey, Icon> = {
  bloodGroup: Droplet,
  school: School,
  college: GraduationCap,
  hometown: MapPin,
  whatsapp: WhatsappIcon,
  facebook: FacebookIcon,
};
