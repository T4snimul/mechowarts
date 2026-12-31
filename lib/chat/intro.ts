import type { Gender } from "@/lib/gender";

/** How a junior speaks to a senior. Without a gender it is both. */
export const callFor = (gender: Gender | undefined) =>
  gender === "male" ? "ভাই" : gender === "female" ? "আপু" : "ভাই/আপু";

export type IntroDetails = {
  roll: string;
  name: string;
  series: string;
  /** With their places, such as "Rajshahi Collegiate School, Rajshahi". */
  school?: string;
  college?: string;
  hometown?: string;
};

/** The first message of a junior to a senior. What is not known is left out. */
export function introText(
  { roll, name, series, school, college, hometown }: IntroDetails,
  call = callFor(undefined),
) {
  const about = [
    `আমার রোলঃ ${roll}`,
    school && `আমার স্কুলঃ ${school}`,
    college && `আমার কলেজঃ ${college}`,
    hometown && `আমার হোমটাউনঃ ${hometown}`,
  ].filter(Boolean);
  return [
    `আসসালামু আলাইকুম ${call}, আমি ${name}।\nমেকাট্রনিক্স ইঞ্জিনিয়ারিং, ${series} সিরিজ,\nরাজশাহী প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয়, রাজশাহী।`,
    about.join("\n"),
    `${call}, আমি কি আপনার সাথে পরিচিত হতে পারি?`,
  ]
    .filter(Boolean)
    .join("\n\n");
}

/** Only somebody of a later series introduces themselves. */
export const isSenior = (roll: string, me: string) =>
  /^\d{2}08\d{3}$/.test(roll) && roll.slice(0, 2) < me.slice(0, 2);
