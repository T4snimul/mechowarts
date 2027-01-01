import Link from "next/link";
import type { ReactNode } from "react";
import Brand from "@/components/shared/brand";
import PageHeader from "@/components/shared/page-header";
import RootFooter from "@/components/shared/root-footer";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { publicPage } from "@/lib/site";

const title = "Privacy | Mechowarts";
const description =
  "What Mechowarts stores about students of RUET Mechatronics, who can see it, and how to have it corrected or deleted.";
export const metadata = publicPage(title, description, "/privacy");

const CONTACT = "mechowarts@gmail.com";
const link = "text-action underline";

const parts = [
  "What we store",
  "Who can see it",
  "Google Calendar",
  "Services we use",
  "What stays on your device",
  "Correct or delete it",
] as const;
const anchor = (title: string) => title.toLowerCase().replaceAll(" ", "-");

function Section({
  title,
  children,
}: {
  title: (typeof parts)[number];
  children: ReactNode;
}) {
  return (
    <section
      id={anchor(title)}
      aria-labelledby={anchor(title) + "-title"}
      className="flex scroll-mt-6 flex-col gap-3"
    >
      <h2 id={anchor(title) + "-title"} className="text-section text-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}

const readers = ["Your series", "Other students", "Administrator"];
/**
 * What the others see, in the order of `readers`. True is everybody, false is
 * nobody. Each row follows the rule that is named above it.
 */
const table: [what: string, about: string, ...seen: (boolean | string)[]][] = [
  // loadSemesterData in lib/schedule/queries.ts, and lib/results/data.ts
  ["Marks, grades and CGPA", "What you type in", false, false, false],
  ["Attendance and submissions", "What you tick", false, false, false],
  // studentDirectory in lib/student-directory.ts
  [
    "Name and roll number",
    "In lists, leagues and chat, and in short at the sign in",
    true,
    true,
    true,
  ],
  // photosFor in lib/gender.ts
  [
    "Google photo",
    "Your picture in the app",
    "Your gender",
    "Your gender",
    "Your gender",
  ],
  // registeredUsers, and callFor in lib/chat/intro.ts
  [
    "Gender",
    "Not on your profile",
    "Your representative",
    "Juniors, when they write to you",
    true,
  ],
  // visibleDetails in lib/student-profile.ts, and lib/badges/shown.ts
  [
    "Profile details and badges",
    "Blood group, college, contacts",
    "You choose",
    "You choose",
    "You choose",
  ],
  // lib/leagues/data.ts
  [
    "XP of the week",
    "In the leagues",
    true,
    "Only the first 20",
    "Only the first 20",
  ],
  // loadResults in lib/championship/data.ts
  [
    "Marks in a championship",
    "On Fridays",
    "Only the first 10",
    false,
    "Only the first 10",
  ],
  // lib/wall/data.ts
  ["Posts and photos on the Wall", "What you share there", true, true, true],
  // offerBlood in lib/wall/actions.ts
  [
    "Phone number, if you offer blood",
    "Sent as a message in Chat",
    "Whoever asked",
    "Whoever asked",
    false,
  ],
  // conversation in lib/chat/queries.ts
  [
    "Chat messages",
    "To your series, a group or one person",
    "Whoever is in the chat",
    "Whoever is in the chat",
    false,
  ],
  // canSeeAlbum in lib/memories/data.ts
  ["Photos in an album", "Of your own series", true, false, true],
  // lib/donations/data.ts and app/dashboard/course-access/manage
  ["Payments to Mechowarts", "Amount and transaction ID", false, false, true],
];

/** One row for each thing. A phone puts the three answers below its name. */
function WhoSees() {
  const row =
    "sm:grid sm:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))] sm:items-center sm:gap-4";
  // The roles stay a table for whoever listens, whatever the layout.
  return (
    <div role="table" aria-label="Who can see what" className="sheet px-5 py-2">
      <div role="rowgroup" className="max-sm:sr-only">
        <div
          role="row"
          className={
            row +
            " border-ink text-muted-foreground border-b py-3 text-sm font-medium"
          }
        >
          <span role="columnheader">What</span>
          {readers.map((reader) => (
            <span key={reader} role="columnheader">
              {reader}
            </span>
          ))}
        </div>
      </div>
      <div role="rowgroup" className="divide-line divide-y">
        {table.map(([what, about, ...seen]) => (
          <div key={what} role="row" className={row + " py-3"}>
            <div role="rowheader">
              <p className="text-ink font-semibold">{what}</p>
              <p className="text-muted-foreground text-sm">{about}</p>
            </div>
            {seen.map((answer, i) => (
              <div
                key={readers[i]}
                role="cell"
                className="flex items-baseline justify-between gap-4 max-sm:mt-1"
              >
                <span
                  aria-hidden
                  className="text-muted-foreground shrink-0 text-sm sm:hidden"
                >
                  {readers[i]}
                </span>
                {answer === true ? (
                  <span className="text-action inline-flex self-center">
                    <Check aria-hidden className="size-5" />
                    <span className="sr-only">Yes</span>
                  </span>
                ) : answer ? (
                  <span className="text-ink max-sm:text-right">{answer}</span>
                ) : (
                  <span className="text-muted-foreground">No</span>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Points({ children }: { children: ReactNode }) {
  return (
    <ul className="marker:text-muted-foreground flex list-disc flex-col gap-2 pl-5">
      {children}
    </ul>
  );
}

/**
 * A promise to students, so every line has to be true of the code. Change it
 * together with what the app stores, or with who can see it.
 */
export default function PrivacyPage() {
  return (
    <div className="bg-page min-h-dvh">
      <div className="page-width flex flex-col gap-8 px-[18px] py-6 sm:px-[30px]">
        <nav
          aria-label="Mechowarts"
          className="flex items-center justify-between gap-4"
        >
          <Link href="/" className="flex min-h-11 items-center">
            <Brand />
          </Link>
          <Button asChild size="sm" variant="outline">
            <Link href="/sign-in">Sign in</Link>
          </Button>
        </nav>
        <main
          id="main"
          className="mx-auto flex w-full max-w-5xl flex-col gap-8 py-4 text-base wrap-anywhere"
        >
          <PageHeader
            title="Who can see what"
            detail="We show no ads and never sell your information. You always see your own. This table is the short version, and the full text is below it."
          />
          <div className="grid gap-3">
            <WhoSees />
            <p className="text-muted-foreground max-w-prose text-sm">
              The administrator is a student too, and sees their own series and
              chats like everybody in them. The few people who run the app can
              reach its database and files. They open them only to keep the app
              working or to help you.
            </p>
          </div>
          <div className="grid items-start gap-x-12 gap-y-8 pt-4 lg:grid-cols-[14rem_minmax(0,1fr)]">
            <nav aria-label="On this page" className="lg:sticky lg:top-6">
              <ul>
                {parts.map((title) => (
                  <li key={title}>
                    <a
                      href={"#" + anchor(title)}
                      className="text-action flex min-h-11 items-center hover:underline lg:min-h-9"
                    >
                      {title}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="text-muted-foreground mt-3 text-sm">
                Last changed on 1 January 2027
              </p>
            </nav>
            <div className="flex max-w-prose flex-col gap-10">
              <p>
                Mechowarts is made by students, for students of Mechatronics
                Engineering at RUET. It is not an official RUET site. It shows
                no ads, and we do not sell your information.
              </p>
              <Section title="What we store">
                <Points>
                  <li>
                    <strong>Your account:</strong> your name, roll number and
                    gender. If you sign in with Google, also your RUET email
                    address and your Google photo. If you use a password, we
                    store it scrambled, so nobody can read it.
                  </li>
                  <li>
                    <strong>Your studies:</strong> the attendance, marks and
                    grades you enter, the topics, slides and submissions you
                    tick, your focus sessions, lessons, answers and tests, and
                    the XP, leagues and badges that come from them.
                  </li>
                  <li>
                    <strong>What you choose to add:</strong> blood group, school
                    and college with their districts, hometown, WhatsApp and
                    Facebook on your profile, where you work after you graduate,
                    photos in your series’ album, and posts and photos on the
                    Wall.
                  </li>
                  <li>
                    <strong>What you share with others:</strong> chat messages,
                    notes, and who your friends are. For paid notes, also the
                    seller’s bKash number and the buyer’s transaction ID. We
                    never see your bKash PIN, and the money does not pass
                    through us.
                  </li>
                  <li>
                    <strong>If you offer blood:</strong> for which post, and
                    whether you gave. The phone number you type is sent to
                    whoever asked, as a message from you in Chat, and kept
                    nowhere else.
                  </li>
                  <li>
                    <strong>If you buy a course or storage:</strong> what you
                    bought, the amount and the bKash transaction ID.
                  </li>
                  <li>
                    <strong>If you donate:</strong> the amount, the bKash
                    transaction ID and your vote. A phone of the administrator
                    tells the app when money arrives. From that message we keep
                    the amount, the transaction ID and the last four digits of
                    the number it came from.
                  </li>
                  <li>
                    <strong>What keeps the app working:</strong> when you were
                    last online, and the address of your browser if you turn on
                    notifications. To stop people guessing passwords and names,
                    we also count attempts for a short time, by roll number and
                    by a scrambled form of the network address.
                  </li>
                </Points>
              </Section>

              <Section title="Who can see it">
                <Points>
                  <li>
                    <strong>Only you:</strong> your attendance, marks, grades,
                    CGPA and what you mark as submitted. The app does not show
                    them to classmates, representatives, teachers or the
                    administrator.
                  </li>
                  <li>
                    <strong>Whoever you choose:</strong> each detail on your
                    profile has its own setting, from only you to every student,
                    and so have your badges. Your level is shown with a profile
                    you share, and so are your badges until you choose something
                    else.
                  </li>
                  <li>
                    <strong>Your series:</strong> its chat and its album, your
                    XP of the week in the league, the first ten places of a
                    championship, and a focus session that you leave open for
                    others. The administrator can open every album, to take away
                    what should not be there.
                  </li>
                  <li>
                    <strong>The people in it:</strong> a private or group chat,
                    how each player did in a challenge, and a friendship or a
                    request for one. If you decline a request, we do not tell
                    who asked. If you offer blood, whoever asked sees your name
                    and phone number.
                  </li>
                  <li>
                    <strong>Students of your own gender:</strong> your Google
                    photo. Until you tell us your gender, nobody else sees it.
                    Your gender is not on your profile. The administrator and
                    your class representative see it, and a junior who
                    introduces themselves to you in Chat reads “ভাই” or “আপু” in
                    the message.
                  </li>
                  <li>
                    <strong>Every signed-in student:</strong> your name, roll
                    number, if you are online, your posts and photos on the
                    Wall, whatever your gender, your place in the department
                    league, the notes you publish, your workplace on the alumni
                    map if you are on it, and that you donated, unless you
                    choose to stay unnamed. Only the administrator sees the
                    amount.
                  </li>
                  <li>
                    <strong>Nobody, but the app uses it:</strong> when somebody
                    asks for your blood group on the Wall, we notify you, also
                    when only you can see the group. Whoever asked is not told
                    who was notified.
                  </li>
                  <li>
                    <strong>Anyone:</strong> whoever types your roll number on
                    the sign-in page sees your short name, so that you know it
                    is the right account. Your Google photo is there only in a
                    browser that has signed in with your roll number before.
                  </li>
                </Points>
                <p>
                  Your class representative and the administrator also see who
                  asked for an account, to approve it. The few people who run
                  the app can reach its database and files. They open them only
                  to keep the app working or to help you.
                </p>
              </Section>

              <Section title="Google Calendar">
                <p>
                  Where your series has it, you can see your classes and exams
                  in Google Calendar. This is what happens to your information:
                </p>
                <Points>
                  <li>
                    It is your choice. You type the Google address that should
                    get the calendar. When you remove it, we take it off the
                    calendar and delete it.
                  </li>
                  <li>
                    We use that address only to share your class calendar with
                    you. Nobody else sees it in the app. The administrator only
                    sees how many students use this.
                  </li>
                  <li>
                    The calendars belong to Mechowarts’ own Google account. We
                    do not ask to open your Google account, and we can’t see
                    your own calendars or events.
                  </li>
                </Points>
                <p>
                  Mechowarts’ use of information received from Google APIs
                  follows the{" "}
                  <a
                    href="https://developers.google.com/terms/api-services-user-data-policy"
                    className={link}
                  >
                    Google API Services User Data Policy
                  </a>
                  , including its Limited Use requirements.
                </p>
              </Section>

              <Section title="Services we use">
                <Points>
                  <li>
                    <strong>Clerk</strong> handles signing in with Google.
                  </li>
                  <li>
                    <strong>Neon</strong> keeps our database, in Singapore.
                  </li>
                  <li>
                    <strong>Cloudflare</strong> keeps the photos of the albums
                    and the Wall, the pages of paid notes, the pictures in
                    questions and the PDFs of submissions, in Asia. The storage
                    is closed to the public. A link to a photo or to a PDF stops
                    working within two days.
                  </li>
                  <li>
                    <strong>Vercel</strong> runs the site and counts visits to
                    each page, without cookies, names or roll numbers.
                  </li>
                  <li>
                    <strong>Google</strong> provides the sign-in, and will
                    provide the class calendar. Google Drive loads previews of
                    slides, books and free notes when you open them.
                  </li>
                  <li>
                    <strong>Your browser’s maker</strong> delivers
                    notifications, if you turn them on.
                  </li>
                </Points>
                <p>
                  They get only what they need for this, and have privacy
                  policies of their own.
                </p>
              </Section>

              <Section title="What stays on your device">
                <p>
                  Cookies keep you signed in and remember a few choices, such as
                  the menu. Your browser also keeps settings, drafts and answers
                  that are not sent yet. What you type in the open cover maker
                  stays in your browser.
                </p>
              </Section>

              <Section title="Correct or delete it">
                <p>
                  You can change your profile, marks and attendance in the app
                  at any time, and delete your account in the settings of your
                  profile. That erases your login, profile, marks, progress,
                  messages, notes and posts. Payments that arrived, blood you
                  gave, questions you wrote or corrected and photos you added to
                  an album stay, without your name and roll number. To have such
                  a photo deleted too, or for a copy or a correction, write to{" "}
                  <a href={`mailto:${CONTACT}`} className={link}>
                    {CONTACT}
                  </a>{" "}
                  from your RUET email address. We answer within 30 days.
                </p>
                <p>
                  Write to the same address if something here is unclear or
                  looks wrong. When this page changes, so does the date beside
                  the text.
                </p>
              </Section>
            </div>
          </div>
        </main>
      </div>
      <RootFooter />
    </div>
  );
}
