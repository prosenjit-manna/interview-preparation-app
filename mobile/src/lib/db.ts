import { openDatabaseSync, type SQLiteDatabase } from "expo-sqlite";
import bank from "../../assets/questions.json";
import type { Course } from "./courses";

const SCHEMA = `
CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT NOT NULL) WITHOUT ROWID;

CREATE TABLE IF NOT EXISTS courses (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  minutes INTEGER NOT NULL,
  pass_percent INTEGER NOT NULL,
  pass_note TEXT NOT NULL,
  domains TEXT NOT NULL,
  position INTEGER NOT NULL,
  active INTEGER NOT NULL DEFAULT 1
) WITHOUT ROWID;

CREATE TABLE IF NOT EXISTS questions (
  id INTEGER PRIMARY KEY,
  course TEXT NOT NULL,
  key TEXT NOT NULL,
  number INTEGER NOT NULL,
  domain INTEGER NOT NULL,
  text TEXT NOT NULL,
  explanation TEXT NOT NULL,
  notes TEXT NOT NULL,
  sources TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  UNIQUE (course, key)
);
CREATE INDEX IF NOT EXISTS questions_course ON questions (course, active, domain);

CREATE TABLE IF NOT EXISTS options (
  question_id INTEGER NOT NULL REFERENCES questions (id),
  letter TEXT NOT NULL,
  text TEXT NOT NULL,
  is_correct INTEGER NOT NULL,
  PRIMARY KEY (question_id, letter)
) WITHOUT ROWID;

CREATE TABLE IF NOT EXISTS attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course TEXT NOT NULL,
  mode TEXT NOT NULL CHECK (mode IN ('exam', 'practice')),
  domain INTEGER,
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'submitted')),
  started_at INTEGER NOT NULL,
  expires_at INTEGER,
  submitted_at INTEGER,
  score INTEGER,
  total INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS attempt_questions (
  attempt_id INTEGER NOT NULL REFERENCES attempts (id),
  position INTEGER NOT NULL,
  question_id INTEGER NOT NULL REFERENCES questions (id),
  selected TEXT NOT NULL DEFAULT '',
  flagged INTEGER NOT NULL DEFAULT 0,
  is_correct INTEGER,
  PRIMARY KEY (attempt_id, position),
  UNIQUE (attempt_id, question_id)
) WITHOUT ROWID;
`;

/**
 * Moves a database from before courses existed to the current tables. Everything in it
 * belonged to AWS Cloud Practitioner. Question ids stay the same, so results still match.
 */
const ADD_COURSES = `
CREATE TABLE questions_new (
  id INTEGER PRIMARY KEY,
  course TEXT NOT NULL,
  key TEXT NOT NULL,
  number INTEGER NOT NULL,
  domain INTEGER NOT NULL,
  text TEXT NOT NULL,
  explanation TEXT NOT NULL,
  notes TEXT NOT NULL,
  sources TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  UNIQUE (course, key)
);
INSERT INTO questions_new (id, course, key, number, domain, text, explanation, notes, sources, active)
  SELECT id, 'aws-clf-c02', key, number, domain, text, explanation, notes, sources, active FROM questions;
DROP TABLE questions;
ALTER TABLE questions_new RENAME TO questions;
ALTER TABLE attempts ADD COLUMN course TEXT NOT NULL DEFAULT 'aws-clf-c02';
`;

const VERSION = 1;

function prepare(db: SQLiteDatabase) {
  const version = db.getFirstSync<{ user_version: number }>("PRAGMA user_version")!.user_version;
  if (version >= VERSION) return;
  const old = db.getFirstSync("SELECT 1 FROM sqlite_schema WHERE type = 'table' AND name = 'questions'") !== null;
  // Must be off while the questions table is replaced, and cannot change inside a transaction.
  db.execSync("PRAGMA foreign_keys = OFF");
  db.withTransactionSync(() => {
    if (old) db.execSync(ADD_COURSES);
    db.execSync(SCHEMA);
    if (db.getAllSync("PRAGMA foreign_key_check").length > 0) {
      throw new Error("The database upgrade would break saved results, so nothing was changed.");
    }
    db.execSync(`PRAGMA user_version = ${VERSION}`);
  });
}

type BankCourse = Course & {
  questions: {
    key: string;
    number: number;
    domain: number;
    text: string;
    options: { letter: string; text: string; correct: boolean }[];
    notes: string[];
    explanation: string;
    sources: string;
  }[];
};
type Bank = { version: string; courses: BankCourse[] };

/**
 * Imports the bundled questions when they differ from what the phone already has.
 * Questions are matched by content, and attempts are never touched.
 */
export function importQuestions(db: SQLiteDatabase, { version, courses }: Bank) {
  const current = db.getFirstSync<{ value: string }>("SELECT value FROM meta WHERE key = 'questions'");
  if (current?.value === version) return;

  db.withTransactionSync(() => {
    db.runSync("UPDATE courses SET active = 0");
    db.runSync("UPDATE questions SET active = 0");
    const question = db.prepareSync(
      `INSERT INTO questions (course, key, number, domain, text, explanation, notes, sources, active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
       ON CONFLICT (course, key) DO UPDATE SET number = excluded.number, domain = excluded.domain,
         explanation = excluded.explanation, notes = excluded.notes, sources = excluded.sources, active = 1
       RETURNING id`,
    );
    const option = db.prepareSync(
      `INSERT INTO options (question_id, letter, text, is_correct) VALUES (?, ?, ?, ?)
       ON CONFLICT (question_id, letter) DO UPDATE SET is_correct = excluded.is_correct`,
    );
    try {
      courses.forEach((course, position) => {
        db.runSync(
          `INSERT INTO courses (id, name, minutes, pass_percent, pass_note, domains, position, active)
           VALUES (?, ?, ?, ?, ?, ?, ?, 1)
           ON CONFLICT (id) DO UPDATE SET name = excluded.name, minutes = excluded.minutes,
             pass_percent = excluded.pass_percent, pass_note = excluded.pass_note,
             domains = excluded.domains, position = excluded.position, active = 1`,
          course.id,
          course.name,
          course.minutes,
          course.passPercent,
          course.passNote,
          JSON.stringify(course.domains),
          position,
        );
        for (const q of course.questions) {
          const row = question
            .executeSync<{ id: number }>(
              course.id,
              q.key,
              q.number,
              q.domain,
              q.text,
              q.explanation,
              JSON.stringify(q.notes),
              q.sources,
            )
            .getFirstSync();
          if (!row) throw new Error(`Question ${q.number} was not saved`);
          for (const o of q.options) option.executeSync(row.id, o.letter, o.text, o.correct ? 1 : 0);
        }
      });
    } finally {
      question.finalizeSync();
      option.finalizeSync();
    }
    db.runSync("INSERT OR REPLACE INTO meta (key, value) VALUES ('questions', ?)", version);
  });
}

let opened: SQLiteDatabase | undefined;

/** Opens the on-device database, creating and filling it on first use. */
export function getDb(): SQLiteDatabase {
  if (!opened) {
    const db = openDatabaseSync("exam.db");
    db.execSync("PRAGMA journal_mode = WAL");
    prepare(db);
    db.execSync("PRAGMA foreign_keys = ON");
    importQuestions(db, bank);
    opened = db;
  }
  return opened;
}
