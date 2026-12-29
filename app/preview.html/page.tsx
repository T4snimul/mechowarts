// Throwaway: made-up data to look at. Never commit it.
import curriculum from "@/data/curriculum.json";
import { TopicList, PaperList } from "@/components/questions/question-lists";
import PickTopics from "@/app/dashboard/questions/pick-topics";
import CourseQuestions from "@/components/schedule/course-questions";
import CourseTabs from "@/components/schedule/course-tabs";
import ViewLinks from "@/components/shared/view-links";
import type { CourseQuestions as Questions } from "@/lib/questions/practice";
import { splitSyllabus } from "@/lib/schedule/syllabus";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; view?: string }>;
}) {
  const { page, view } = await searchParams;
  const code = "EEE 2287";
  const chapters = splitSyllabus(
    curriculum.find((c) => c.code === code)!.syllabus,
  );
  const topics = chapters.flatMap(({ title, topics }) =>
    topics.map(({ key, text }) => ({ key, text, chapter: title })),
  );
  const rows: Questions["rows"] = topics.flatMap(({ key }, i) =>
    Array.from({ length: (i * 7) % 13 }, (_, j) => ({
      id: `${i}-${j}`,
      kind: j % 3 ? ("written" as const) : ("choice" as const),
      topicKey: key,
      papers:
        j % 4 === 3
          ? [{ year: 2019 + (j % 5), exam: "ct" as const, part: "CT 1" }]
          : [
              {
                year: 2015 + ((i + j) % 9),
                exam: "final" as const,
                part: "1(a)",
              },
            ],
      right: i > 5 && i < 9 && j < 4 ? j % 2 === 0 : null,
      triedAt: i > 5 && i < 9 && j < 4 ? new Date(i * 1000) : null,
      saved: null,
      savedAt: null,
    })),
  );
  const questions: Questions = {
    title: "Electro-Mechanical Systems and Drives",
    course: { code, type: "theory", level: "2-2" },
    chapters,
    topics,
    rows,
  };
  const href = "/preview.html?a=1";
  return (
    <main className="h-dvh overflow-y-auto px-4.5 py-6 lg:px-7.5">
      <div className="mx-auto flex max-w-[70rem] flex-col gap-8">
        {page === "bank" ? (
          <>
            <div className="no-scrollbar -mx-4.5 overflow-x-auto px-4.5 whitespace-nowrap *:w-max lg:mx-0 lg:px-0">
              <ViewLinks
                label="Bank"
                links={[
                  "Topics",
                  "Semester finals",
                  "Class tests",
                  "Yours",
                ].map((label, i) => ({
                  label,
                  href: "#" + i,
                  open: view ? i === 1 : !i,
                }))}
              />
            </div>
            {view ? (
              <PaperList course={code} questions={questions} exam="final" />
            ) : (
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center justify-between gap-4">
                  <a className="section-link text-base" href="#l">
                    See its 25 lessons
                  </a>
                  <PickTopics course={code} topics={[]} />
                </div>
                <TopicList course={code} questions={questions} />
              </div>
            )}
          </>
        ) : (
          <CourseTabs
            href={href}
            first="lessons"
            lessons="Lessons"
            materials="Materials"
            syllabus="Syllabus"
            questions={
              <CourseQuestions
                course={code}
                questions={questions}
                href={href}
              />
            }
          />
        )}
      </div>
    </main>
  );
}
