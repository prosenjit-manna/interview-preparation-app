import { getDb } from "./db";
import type { Course, Progress } from "./courses";
import { PROGRESS_SQL, closeExpired, type Attempt, type DomainScore, type Mode, type Option } from "./exam";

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
  return getDb().getAllSync<CourseRow>("SELECT * FROM courses WHERE active = 1 ORDER BY position").map(toCourse);
}

/** The course an attempt belongs to, even if it can no longer be chosen. */
export function courseOf(attempt: Attempt): Course {
  return toCourse(getDb().getFirstSync<CourseRow>("SELECT * FROM courses WHERE id = ?", attempt.course)!);
}

/** The chosen course, or the first one if none is chosen yet. */
export function activeCourse(): Course {
  const chosen = getDb().getFirstSync<{ value: string }>("SELECT value FROM meta WHERE key = 'course'");
  const courses = listCourses();
  return courses.find((c) => c.id === chosen?.value) ?? courses[0];
}

export function chooseCourse(id: string) {
  getDb().runSync("INSERT OR REPLACE INTO meta (key, value) VALUES ('course', ?)", id);
}

export type OpenAttempt = Attempt & { answered: number };

/** Unfinished attempts in every course, so a running exam is never hidden. */
export function openAttempts(): OpenAttempt[] {
  closeExpired();
  return getDb().getAllSync<OpenAttempt>(
    `SELECT a.*, (SELECT COUNT(*) FROM attempt_questions WHERE attempt_id = a.id
       AND CASE a.mode WHEN 'exam' THEN selected <> '' ELSE is_correct IS NOT NULL END) AS answered
     FROM attempts a WHERE status = 'in_progress' ORDER BY started_at DESC`,
  );
}

export type Submitted = Attempt & { submitted_at: number; score: number };

export function submissions(course: string, mode: Mode | null, limit = -1): Submitted[] {
  closeExpired();
  return getDb().getAllSync<Submitted>(
    `SELECT * FROM attempts WHERE course = $course AND status = 'submitted' AND ($mode IS NULL OR mode = $mode)
     ORDER BY submitted_at DESC, id DESC LIMIT $limit`,
    { $course: course, $mode: mode, $limit: limit },
  );
}

export function domainAccuracy(course: string, mode: Mode): DomainScore[] {
  return getDb().getAllSync<DomainScore>(
    `SELECT q.domain, SUM(aq.is_correct) AS correct, COUNT(*) AS total
     FROM attempt_questions aq
     JOIN attempts a ON a.id = aq.attempt_id
     JOIN questions q ON q.id = aq.question_id
     WHERE a.course = ? AND a.status = 'submitted' AND a.mode = ? AND aq.is_correct IS NOT NULL
     GROUP BY q.domain ORDER BY q.domain`,
    course,
    mode,
  );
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

export type Filters = { course: string; search: string; domain: number | null; progress: Progress | null };

const FROM = `questions q JOIN (${PROGRESS_SQL}) p ON p.question_id = q.id`;
const WHERE = `q.course = $course AND q.active = 1 AND ($progress IS NULL OR p.progress = $progress)
  AND ($domain IS NULL OR q.domain = $domain)
  AND (q.text LIKE $like ESCAPE '\\' OR EXISTS (
    SELECT 1 FROM options o WHERE o.question_id = q.id AND o.text LIKE $like ESCAPE '\\'))`;

const params = ({ course, search, domain, progress }: Filters) => ({
  $course: course,
  $domain: domain,
  $progress: progress,
  $like: `%${search.trim().replace(/[\\%_]/g, "\\$&")}%`,
});

export function countQuestions(filters: Filters): number {
  return getDb().getFirstSync<{ n: number }>(`SELECT COUNT(*) AS n FROM ${FROM} WHERE ${WHERE}`, params(filters))!.n;
}

/** Questions after the given number, so the list can grow as it scrolls. */
export function listQuestions(filters: Filters, after = 0, limit = 20): BankQuestion[] {
  const db = getDb();
  const rows = db.getAllSync<Omit<BankQuestion, "options" | "correct" | "notes"> & { notes: string }>(
    `SELECT q.*, p.progress FROM ${FROM} WHERE ${WHERE} AND q.number > $after ORDER BY q.number LIMIT $limit`,
    { ...params(filters), $after: after, $limit: limit },
  );
  return rows.map((row) => {
    const options = db.getAllSync<Option & { is_correct: number }>(
      "SELECT letter, text, is_correct FROM options WHERE question_id = ? ORDER BY letter",
      row.id,
    );
    return {
      ...row,
      notes: JSON.parse(row.notes),
      options,
      correct: options.filter((o) => o.is_correct).map((o) => o.letter).join(""),
    };
  });
}
