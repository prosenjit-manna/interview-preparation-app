import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const SCHEMA = `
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

// Lets the app open before the seeder has run again. The seeder then replaces these settings.
const FIRST_COURSE = `
INSERT INTO courses (id, name, minutes, pass_percent, pass_note, domains, position) VALUES (
  'aws-clf-c02', 'AWS Cloud Practitioner', 90, 70, '',
  '[{"id":1,"name":"Cloud Concepts","examCount":16},{"id":2,"name":"Security and Compliance","examCount":19},{"id":3,"name":"Cloud Technology and Services","examCount":22},{"id":4,"name":"Billing, Pricing, and Support","examCount":8}]',
  0);
`;

const VERSION = 1;

function prepare(db: Database.Database, file: string) {
  const version = () => db.pragma("user_version", { simple: true }) as number;
  if (version() > VERSION) throw new Error(`${file} was made by a newer version of this app.`);
  if (version() === VERSION) return;

  const hasOldTables = () =>
    db.prepare("SELECT 1 FROM sqlite_schema WHERE type = 'table' AND name = 'questions'").get() !== undefined;
  if (hasOldTables()) {
    const backup = path.join(path.dirname(file), `${path.parse(file).name}-before-courses.db`);
    if (!fs.existsSync(backup)) db.prepare("VACUUM INTO ?").run(backup);
  }
  // Must be off while the questions table is replaced, and cannot change inside a transaction.
  db.pragma("foreign_keys = OFF");
  db.transaction(() => {
    if (version() === VERSION) return; // another process got here first
    const old = hasOldTables();
    if (old) db.exec(ADD_COURSES);
    db.exec(SCHEMA);
    if (old) db.exec(FIRST_COURSE);
    if ((db.pragma("foreign_key_check") as unknown[]).length > 0) {
      throw new Error("The database upgrade would break saved results, so nothing was changed.");
    }
    db.pragma(`user_version = ${VERSION}`);
  }).immediate();
}

// Kept on globalThis so hot reloads in development reuse one connection.
const store = globalThis as unknown as { examDb?: Database.Database };

/** Opens the database on first use. Set EXAM_DB to use a different file. */
export function getDb(): Database.Database {
  if (!store.examDb) {
    const file = process.env.EXAM_DB ?? path.join(process.cwd(), "data", "app.db");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const db = new Database(file);
    db.pragma("journal_mode = WAL");
    try {
      prepare(db, file);
    } catch (error) {
      db.close();
      throw error;
    }
    db.pragma("foreign_keys = ON");
    store.examDb = db;
  }
  return store.examDb;
}
