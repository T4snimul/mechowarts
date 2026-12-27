import type { Chapter } from "@/lib/schedule/topics";
import type { Lesson } from "./types";

export type Topic = Chapter["topics"][number] & {
  words: string;
  chapter: string;
};
type Names = Pick<Lesson, "topics" | "chapter">;

const plain = (text: string) =>
  text.replace(/\s+/g, " ").trim().replace(/\.$/, "").toLowerCase();

export const topicsIn = (chapters: Chapter[]): Topic[] =>
  chapters.flatMap(({ title, topics }) =>
    topics.map((topic) => ({
      ...topic,
      words: plain(topic.text),
      chapter: title,
    })),
  );

/** The topics that each name of a lesson means in this syllabus. */
export function meanings({ topics: names, chapter }: Names, topics: Topic[]) {
  return names.map(plain).map((name) => {
    const same = topics.filter(({ words }) => words === name);
    const all = same.length
      ? same
      : topics.filter(({ words }) => words.includes(name));
    if (!chapter) return { name, topics: all };
    // Two chapters can have a topic of the same name.
    const own = all.filter((topic) => plain(topic.chapter) === plain(chapter));
    if (own.length) return { name, topics: own };
    // Without its chapter, a name can only mean the one topic called that.
    return { name, topics: same.length === 1 ? same : [] };
  });
}

/** What a lesson is about, in the words of this syllabus or of an older one. */
export function aboutIn(lesson: Lesson, topics: Topic[]) {
  const now = meanings(lesson, topics);
  if (!lesson.before) return now;
  const before = meanings(lesson.before, topics);
  const found = (list: typeof now) =>
    list.filter(({ topics }) => topics.length).length / list.length;
  return found(before) > found(now) ? before : now;
}
