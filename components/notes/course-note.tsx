import Link from "next/link";
import { redirect } from "next/navigation";
import EmptyNote from "@/components/shared/empty-note";
import { Button } from "@/components/ui/button";
import { guestMode } from "@/lib/guest-rules";
import { loadNote } from "@/lib/notes/data";
import { getScheduleAccess } from "@/lib/schedule/access";
import { listCourses } from "@/lib/schedule/curriculum";
import { courseHref } from "@/lib/schedule/machines";
import NotePage from "./note-page";

/** One note, opened from the materials of its course or by its id alone. */
export default async function CourseNote({
  id,
  type,
  series,
  level,
  course,
}: {
  id: string;
  /** The page it was opened on. */
  type: "theory" | "lab";
  series?: string;
  level?: string;
  course?: string;
}) {
  const access = await getScheduleAccess();
  if (!access) redirect("/dashboard");
  const note = guestMode() ? null : await loadNote(access, id);
  // The bell only knows the id, so its links all start at the theories.
  if (note && !course && note.course.type !== type)
    redirect(courseHref(note.course) + "&note=" + note.id);
  /** The materials of a course, in the series and semester it was opened in. */
  const materials = (of: { code: string; type: typeof type }, at?: string) =>
    courseHref(of) +
    "&" +
    new URLSearchParams({
      ...(series && { series }),
      ...(at && { level: at }),
      tab: "materials",
      part: "note",
    });
  if (!note)
    return (
      <Page>
        <EmptyNote
          level="h1"
          title="These notes are no longer here"
          action={
            <Button asChild>
              {course ? (
                <Link href={materials({ code: course, type }, level)}>
                  See the other materials
                </Link>
              ) : (
                <Link href="/dashboard/theories">See your courses</Link>
              )}
            </Button>
          }
        >
          Their owner or the administrator may have deleted them.
        </EmptyNote>
      </Page>
    );
  // A semester can hold a course of another one, so it goes back to where it
  // was opened. The owner may have moved the note to another course since.
  const back =
    course === note.course.code && level
      ? materials({ code: course, type }, level)
      : materials(note.course, note.course.level);
  return (
    <Page>
      <NotePage
        key={note.id}
        note={note}
        back={back}
        courses={note.mine ? await listCourses() : []}
      />
    </Page>
  );
}

const Page = ({ children }: { children: React.ReactNode }) => (
  <div className="mx-auto flex max-w-[70rem] flex-col gap-8">{children}</div>
);
