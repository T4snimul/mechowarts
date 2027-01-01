import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  goOn,
  PaperList,
  TopicList,
  triedOf,
} from "@/components/questions/question-lists";
import { Button } from "@/components/ui/button";
import { exams, examsName, questionsHref } from "@/lib/questions/marking";
import type { CourseQuestions as Questions } from "@/lib/questions/practice";
import Block from "@/components/shared/block";
import Meter from "./meter";
import QuestionViews from "./question-views";

/**
 * The question bank of one course, on its page: by topic, by semester final and
 * by class test. Tests, saved questions and the search stay in the bank.
 */
export default function CourseQuestions({
  course,
  questions,
  href,
}: {
  course: string;
  questions: Questions;
  /** The page of the course, which every view adds to. */
  href: string;
}) {
  const { rows } = questions;
  const tried = triedOf(rows);
  const asked = exams.filter((exam) =>
    rows.some(({ papers }) => papers.some((p) => p.exam === exam)),
  );
  const list = { course, questions, from: "course" as const };
  return (
    <>
      <Block className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <Meter
          label="Tried by you"
          done={tried}
          total={rows.length}
          things="questions"
        />
        <Button asChild className="max-sm:w-full">
          <Link
            href={questionsHref({
              course,
              view: "all",
              n: goOn(rows),
              from: "course",
            })}
          >
            {tried ? "Keep practising" : "Start practising"}
          </Link>
        </Button>
      </Block>
      <QuestionViews
        href={href + "&tab=questions"}
        views={[
          {
            label: "Topics",
            content: <TopicList {...list} beside={asked.length > 0} />,
          },
          ...asked.map((exam) => ({
            name: exam,
            label: examsName(exam),
            content: <PaperList {...list} exam={exam} />,
          })),
        ]}
      />
      <Link
        href={questionsHref({ course })}
        className="section-link w-fit text-base"
      >
        Take a test, search or see your saved questions
        <ArrowRight aria-hidden className="size-4" />
      </Link>
    </>
  );
}
