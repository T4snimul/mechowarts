// node scripts/lessons/bank.mjs 2-1 [--save]
// Give the bank one reproducible version of each standalone exercise.
// No exam year, no past-paper attribution and no student credited as author.
import { createHash } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import { config } from "dotenv";
import { load } from "./project.mjs";

config({ path: ".env.local", quiet: true });
const { written } = await load("data/lessons/index.ts");
const { randomFrom } = await load("lib/lessons/tasks.ts");
const { aboutIn, topicsIn } = await load("lib/lessons/names.ts");
const { splitSyllabus } = await load("lib/schedule/syllabus.ts");
const { questionInput, sameText } = await load("lib/questions/schema.ts");
const { formulaIssue } = await load("lib/questions/formulas.ts");
const sql = neon(process.env.DATABASE_URL);
const level = process.argv[2];
if (!/^\d-[12]$/.test(level)) throw Error("Give a semester, such as 2-1.");
const courses =
  await sql`select code, syllabus from curriculum where level=${level} and type='theory'`;
const pending = [];
for (const { code, syllabus } of courses) {
  const topics = topicsIn(splitSyllabus(syllabus));
  const known =
    await sql`select id,body from questions where course_code=${code}`;
  const bodies = new Set(known.map((row) => sameText(row.body)));
  const ids = new Set(known.map((row) => row.id));
  const before = pending.length;
  const lessons = written.filter((l) => l.course === code);
  if (!lessons.length && process.argv.includes("--drafts")) {
    if (process.argv.includes("--save"))
      throw Error("Only published lessons may be saved.");
    const draft = await load(
      "data/lessons/" + code.toLowerCase().replace(" ", "-") + "/index.ts",
    );
    lessons.push(...draft.lessons);
  }
  for (const lesson of lessons) {
    const topic = aboutIn(lesson, topics).flatMap((m) => m.topics)[0];
    if (!topic) throw Error("Missing bank topic for " + lesson.id);
    function add(key, input, marks = null) {
      const q = questionInput.parse(input);
      for (const text of [q.body, q.explanation, ...(q.choices ?? [])]) {
        const issue = formulaIssue(text);
        if (issue) throw Error(lesson.id + ": " + issue);
      }
      // A later correction by an editor must survive running this again.
      const hex = createHash("sha256")
        .update("lesson/" + lesson.id + "/" + key)
        .digest("hex");
      const id = [
        hex.slice(0, 8),
        hex.slice(8, 12),
        "8" + hex.slice(13, 16),
        "a" + hex.slice(17, 20),
        hex.slice(20, 32),
      ].join("-");
      if (ids.has(id) || bodies.has(sameText(q.body))) return;
      bodies.add(sameText(q.body));
      pending.push({ id, code, topic: topic.key, marks, ...q });
    }
    const seed = 24731;
    for (const [index, task] of (
      lesson.practice?.(randomFrom(seed)) ?? []
    ).entries()) {
      const base = { kind: task.kind, body: task.ask, explanation: task.why };
      if (task.kind === "number")
        add("task" + index, {
          ...base,
          answerValue: task.answer,
          unit: task.unit || null,
          tolerancePercent: task.within,
        });
      if (task.kind === "choice" && task.choices.length === 4)
        add("task" + index, {
          ...base,
          choices: task.choices,
          answerIndex: task.answer,
        });
    }
    for (const [index, make] of (lesson.written ?? []).entries()) {
      const { ask, guide, figure } = make(randomFrom(seed));
      if (figure) continue; // Bank solutions cannot display lesson drawings.
      add(
        "paper" + index,
        {
          kind: "written",
          body: ask,
          explanation: guide
            .map(([marks, line]) => `(${marks}) ${line}`)
            .join("\n"),
        },
        guide.reduce((n, [m]) => n + m, 0),
      );
    }
  }
  console.log(code, pending.length - before, "new questions");
}
console.log(pending.length, "ready");
if (process.argv.includes("--save") && pending.length) {
  const result = await sql`insert into questions
    (id,course_code,topic_key,kind,body,explanation,choices,answer_index,answer_value,tolerance_percent,unit,marks,asked_in,written_by)
    select id,code,topic,kind,body,explanation,choices,"answerIndex","answerValue","tolerancePercent",unit,marks,'{}','lessons'
    from jsonb_to_recordset(${JSON.stringify(pending)}::jsonb)
    as q(id uuid,code text,topic text,kind text,body text,explanation text,choices jsonb,"answerIndex" integer,"answerValue" float8,"tolerancePercent" float8,unit text,marks float8)
    on conflict do nothing returning id`;
  console.log(result.length, "added");
}
