/**
 * Imports every course in `questions/` into SQLite.
 *
 *   npm run seed                  uses ../questions
 *   npm run seed -- <folder>      uses another folder
 *   npm run seed -- --check       only checks the files, and changes nothing
 *
 * Safe to re-run: questions are matched by content and attempts are never touched.
 */
import path from "node:path";
import { getDb } from "../src/lib/db.ts";
import { parseFolder, type CourseFile } from "./parse-questions.ts";

function save(courses: CourseFile[]) {
  const db = getDb();
  const exists = db.prepare("SELECT 1 FROM questions WHERE course = ? AND key = ?");
  const upsertCourse = db.prepare(
    `INSERT INTO courses (id, name, minutes, pass_percent, pass_note, domains, position, active)
     VALUES (@id, @name, @minutes, @passPercent, @passNote, @domains, @position, 1)
     ON CONFLICT (id) DO UPDATE SET name = excluded.name, minutes = excluded.minutes,
       pass_percent = excluded.pass_percent, pass_note = excluded.pass_note,
       domains = excluded.domains, position = excluded.position, active = 1`,
  );
  const upsertQuestion = db
    .prepare(
      `INSERT INTO questions (course, key, number, domain, text, explanation, notes, sources, active)
       VALUES (@course, @key, @number, @domain, @text, @explanation, @notes, @sources, 1)
       ON CONFLICT (course, key) DO UPDATE SET number = excluded.number, domain = excluded.domain,
         explanation = excluded.explanation, notes = excluded.notes,
         sources = excluded.sources, active = 1
       RETURNING id`,
    )
    .pluck();
  const upsertOption = db.prepare(
    `INSERT INTO options (question_id, letter, text, is_correct) VALUES (?, ?, ?, ?)
     ON CONFLICT (question_id, letter) DO UPDATE SET is_correct = excluded.is_correct`,
  );

  return db
    .transaction(() => {
      db.prepare("UPDATE courses SET active = 0").run();
      db.prepare("UPDATE questions SET active = 0").run();
      return courses.map(({ questions, domains, ...course }, position) => {
        upsertCourse.run({ ...course, domains: JSON.stringify(domains), position });
        let added = 0;
        for (const { options, notes, ...q } of questions) {
          if (!exists.get(course.id, q.key)) added++;
          const id = upsertQuestion.get({ ...q, course: course.id, notes: JSON.stringify(notes) });
          for (const o of options) upsertOption.run(id, o.letter, o.text, o.correct ? 1 : 0);
        }
        return added;
      });
    })
    .immediate();
}

try {
  const args = process.argv.slice(2);
  const check = args.includes("--check");
  const folder = path.resolve(args.find((a) => !a.startsWith("--")) ?? "../questions");
  const courses = parseFolder(folder);
  const added = check ? null : save(courses);
  courses.forEach(({ name, domains, questions }, i) => {
    console.log(`${name}: ${questions.length} questions${added ? ` (${added[i]} new)` : ""}`);
    for (const d of domains) console.log(`  ${d.name}: ${questions.filter((q) => q.domain === d.id).length}`);
  });
  console.log(check ? "All files are fine. Nothing was imported." : "Import finished.");
} catch (error) {
  console.error(`Stopped, nothing was changed.\n${error instanceof Error ? error.message : error}`);
  process.exit(1);
}
