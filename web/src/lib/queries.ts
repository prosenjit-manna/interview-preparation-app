import "server-only";
import { getDb } from "./db.ts";
import type { Course, Progress } from "./courses.ts";
import { PROGRESS_SQL, closeExpired, type Attempt, type DomainScore, type Mode, type Option } from "./exam.ts";

type CourseRow = {
  id: string;
  name: string;
  minutes: number;
  pass_percent: number;
  pass_note: string;
  domains: string;
};

const toCourse = (row: CourseRow): Course => ({
  id: row.id,
  name: row.name,
  minutes: row.minutes,
  passPercent: row.pass_percent,
  passNote: row.pass_note,
  domains: JSON.parse(row.domains),
});

/** Courses that can be chosen. One whose file was removed is left out. */
export function listCourses(): Course[] {
  const rows = getDb().prepare("SELECT * FROM courses WHERE active = 1 ORDER BY position").all() as CourseRow[];
  return rows.map(toCourse);
}

/** The course an attempt belongs to, even if it can no longer be chosen. */
export function courseOf(attempt: Attempt): Course {
  const row = getDb().prepare("SELECT * FROM courses WHERE id = ?").get(attempt.course) as CourseRow | undefined;
  if (!row) throw new Error(`The course "${attempt.course}" is missing. Run “npm run seed”.`);
  return toCourse(row);
}

export type OpenAttempt = Attempt & { answered: number };

/** Unfinished attempts in every course, so a running exam is never hidden. */
export function openAttempts(): OpenAttempt[] {
  closeExpired();
  return getDb()
    .prepare(
      `SELECT a.*, (SELECT COUNT(*) FROM attempt_questions WHERE attempt_id = a.id
         AND CASE a.mode WHEN 'exam' THEN selected <> '' ELSE is_correct IS NOT NULL END) AS answered
       FROM attempts a WHERE status = 'in_progress' ORDER BY started_at DESC`,
    )
    .all() as OpenAttempt[];
}

export type Submitted = Attempt & { submitted_at: number; score: number };

export function submissions(course: string, mode: Mode | null, limit = -1): Submitted[] {
  closeExpired();
  return getDb()
    .prepare(
      `SELECT * FROM attempts WHERE course = @course AND status = 'submitted' AND (@mode IS NULL OR mode = @mode)
       ORDER BY submitted_at DESC, id DESC LIMIT @limit`,
    )
    .all({ course, mode, limit }) as Submitted[];
}

export function domainAccuracy(course: string, mode: Mode): DomainScore[] {
  return getDb()
    .prepare(
      `SELECT q.domain, SUM(aq.is_correct) AS correct, COUNT(*) AS total
       FROM attempt_questions aq
       JOIN attempts a ON a.id = aq.attempt_id
       JOIN questions q ON q.id = aq.question_id
       WHERE a.course = ? AND a.status = 'submitted' AND a.mode = ? AND aq.is_correct IS NOT NULL
       GROUP BY q.domain ORDER BY q.domain`,
    )
    .all(course, mode) as DomainScore[];
}

export type BankQuestion = {
  id: number;
  number: number;
  domain: number;
  text: string;
  explanation: string;
  notes: string[];
  sources: string;
  progress: Progress;
  options: Option[];
  correct: string;
};

export const PAGE_SIZE = 20;

export function searchQuestions(
  course: string,
  search: string,
  domain: number | null,
  progress: Progress | null,
  page: number,
) {
  const db = getDb();
  const params = { course, domain, progress, like: `%${search.replace(/[\\%_]/g, "\\$&")}%` };
  const from = `questions q JOIN (${PROGRESS_SQL}) p ON p.question_id = q.id`;
  const where = `q.course = @course AND q.active = 1 AND (@progress IS NULL OR p.progress = @progress) AND (@domain IS NULL OR q.domain = @domain)
    AND (q.text LIKE @like ESCAPE '\\' OR EXISTS (
      SELECT 1 FROM options o WHERE o.question_id = q.id AND o.text LIKE @like ESCAPE '\\'))`;
  const total = db.prepare(`SELECT COUNT(*) FROM ${from} WHERE ${where}`).pluck().get(params) as number;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pages);
  const rows = db
    .prepare(`SELECT q.*, p.progress FROM ${from} WHERE ${where} ORDER BY q.number LIMIT @limit OFFSET @offset`)
    .all({ ...params, limit: PAGE_SIZE, offset: (current - 1) * PAGE_SIZE }) as (Omit<
    BankQuestion,
    "options" | "correct" | "notes"
  > & { notes: string })[];
  const optionsOf = db.prepare("SELECT letter, text, is_correct FROM options WHERE question_id = ? ORDER BY letter");
  const questions: BankQuestion[] = rows.map((row) => {
    const options = optionsOf.all(row.id) as (Option & { is_correct: number })[];
    return {
      ...row,
      notes: JSON.parse(row.notes),
      options,
      correct: options.filter((o) => o.is_correct).map((o) => o.letter).join(""),
    };
  });
  return { questions, total, pages, page: current };
}
