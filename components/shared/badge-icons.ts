import {
  Bolt,
  Bot,
  CalendarCheck,
  Cog,
  Flag,
  HeartHandshake,
  Hourglass,
  ListChecks,
  Metronome,
  SearchCheck,
  Shield,
  Timer,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import type { BadgeId } from "@/lib/badges/list";

export const badgeIcons: Record<BadgeId, LucideIcon> = {
  "first-fit": Bolt,
  "part-complete": Cog,
  "full-assembly": Bot,
  "ready-early": CalendarCheck,
  "ten-hours": Timer,
  "hundred-hours": Hourglass,
  "ten-steady-weeks": Metronome,
  contender: Flag,
  "full-marks": ListChecks,
  champion: Trophy,
  titanium: Shield,
  inspector: SearchCheck,
  supporter: HeartHandshake,
};
