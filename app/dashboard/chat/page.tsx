import { requireStudent, getStudentSession } from "@/lib/student-session";
import { studentDirectory, studentRoll } from "@/lib/student-directory";
import { refreshChat } from "@/lib/chat/actions";
import { GROUP, isThreadId } from "@/lib/chat/model";
import { classmates } from "@/lib/challenges/data";
import { chatContacts } from "@/lib/friends/data";
import { callFor, isSenior } from "@/lib/chat/intro";
import { genders } from "@/lib/gender-data";
import { withPlace } from "@/lib/student-profile";
import { getProfileFieldRows } from "@/lib/student-profile-data";
import { getScheduleAccess } from "@/lib/schedule/access";
import Chat from "@/components/chat/chat";

export const metadata = { title: "Chat" };

export default async function ChatPage({
  searchParams,
}: {
  searchParams: Promise<{ thread?: string | string[] }>;
}) {
  await requireStudent();
  const session = await getStudentSession();
  if (!session?.allowed || session.pendingApproval || !session.profile)
    return null;
  const params = await searchParams;
  const requested = Array.isArray(params.thread)
    ? params.thread[0]
    : params.thread;
  const roll = studentRoll(session.profile);
  const initialThread =
    isThreadId(requested) && requested !== roll ? requested : undefined;
  const access = await getScheduleAccess();
  const [directory, initial, rivals, rows, known] = await Promise.all([
    studentDirectory(roll),
    refreshChat(initialThread ?? GROUP),
    access?.ownSeriesConfigured &&
    !access.graduatedSeries.includes(access.ownSeries)
      ? classmates(access)
      : [],
    getProfileFieldRows(roll),
    genders(),
  ]);
  const contacts = await chatContacts(
    roll,
    access?.ownSeries ?? roll.slice(0, 2),
    directory.people,
  );
  const own = (key: string) =>
    rows.find(({ fieldKey }) => fieldKey === key)?.value ?? "";
  return (
    <Chat
      key={initial.me}
      initial={initial}
      initialThread={initialThread}
      contacts={contacts}
      rivals={rivals.map(({ roll }) => roll)}
      intro={{
        details: {
          roll,
          name: session.profile.fullName,
          series: roll.slice(0, 2),
          school: withPlace(own("school"), own("schoolDistrict")),
          college: withPlace(own("college"), own("collegeDistrict")),
          hometown: own("hometown"),
        },
        calls: Object.fromEntries(
          [...known].flatMap(([other, gender]) =>
            isSenior(other, roll) ? [[other, callFor(gender)]] : [],
          ),
        ),
      }}
      {...directory}
    />
  );
}
