/**
 * Reads the course files in `questions/`. Used by the web seeder and by the mobile app's question build.
 * The format is described in questions/README.md.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { Course } from "../src/lib/courses.ts";

type Option = { letter: string; text: string; correct: boolean };
export type Question = {
  key: string;
  number: number;
  domain: number;
  text: string;
  options: Option[];
  notes: string[];
  explanation: string;
  sources: string;
};
export type CourseFile = Course & { questions: Question[] };

const PICK_WORDS: Record<string, number> = { TWO: 2, THREE: 3 };

/** Turns `&lt;` back into `<`, except inside `inline code`, where Markdown shows it as written. */
const decode = (s: string) =>
  s
    .split(/(`[^`]*`)/)
    .map((part, i) => (i % 2 ? part : part.replaceAll("&lt;", "<")))
    .join("")
    .trim();

/**
 * Swaps code blocks for short marks, so nothing inside them is read as a heading or an option.
 * `restore` puts them back.
 */
function hideCode(markdown: string) {
  const blocks: string[] = [];
  const notClosed = (at: number): never => {
    const heading = markdown.slice(0, at).match(/^### .+$/gm)?.at(-1);
    throw new Error(`A code block is not closed${heading ? `, in or just before "${heading.slice(4)}"` : ""}`);
  };
  const hidden = markdown.replace(/^```[^\n]*\n((?:[^\n]*\n)*?)```[ \t]*$/gm, (block, code: string, at: number) => {
    // An unclosed block runs on into the next question, so it holds another block or an answer section.
    if (/^(```|<\/?details>)/m.test(code)) notClosed(at);
    blocks.push(block.trimEnd());
    return `\u0000${blocks.length - 1}\u0000`;
  });
  if (/^```/m.test(hidden)) notClosed(markdown.lastIndexOf("\n```"));
  return { hidden, restore: (s: string) => s.replace(/\u0000(\d+)\u0000/g, (_, i) => blocks[Number(i)]) };
}

function parseHeader(markdown: string): Omit<Course, "domains"> & { counts: number[] } {
  const header = markdown.match(/^---\n([\s\S]*?)\n---\n/);
  if (!header) throw new Error("The course header is missing. The file must start with a block between two --- lines");
  const values = new Map<string, string>();
  for (const line of header[1].split("\n").filter((l) => l.trim())) {
    const pair = line.match(/^([a-z-]+): *(.*)$/);
    if (!pair) throw new Error(`Unreadable header line: "${line}"`);
    if (values.has(pair[1])) throw new Error(`"${pair[1]}" is in the header twice`);
    values.set(pair[1], pair[2].trim());
  }
  const take = (name: string, fallback?: string) => {
    const value = values.get(name) || fallback;
    values.delete(name);
    if (value === undefined) throw new Error(`"${name}" is missing from the header`);
    return value;
  };
  const whole = (name: string, value: string, max: number) => {
    if (!/^\d+$/.test(value) || Number(value) < 1 || Number(value) > max) {
      throw new Error(`"${name}" must be a whole number from 1 to ${max}, not "${value}"`);
    }
    return Number(value);
  };

  const id = take("id");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
    throw new Error(`"id" may use only small letters, digits and single hyphens, not "${id}"`);
  }
  const result = {
    id,
    name: take("name"),
    counts: take("exam-questions")
      .split(",")
      .map((n) => whole("exam-questions", n.trim(), 200)),
    minutes: whole("exam-minutes", take("exam-minutes", "90"), 600),
    passPercent: whole("pass-percent", take("pass-percent", "70"), 100),
    passNote: take("pass-note", ""),
  };
  const unknown = [...values.keys()];
  if (unknown.length > 0) throw new Error(`Unknown setting in the header: "${unknown[0]}"`);
  return result;
}

function parseQuestion(block: string, domain: number, restore: (s: string) => string): Question {
  const heading = block.split("\n", 1)[0].match(/^(\d+)\. (.+)$/);
  if (!heading) throw new Error(`Unreadable question heading: "${block.split("\n", 1)[0].slice(0, 80)}"`);
  const number = Number(heading[1]);
  const fail = (why: string): never => {
    throw new Error(`Question ${number}: ${why}`);
  };

  const [question, details] = block.split("<details>");
  if (!details) return fail("the answer section is missing");

  const listed = [...question.matchAll(/^- ([A-H])\. (.+)$/gm)].map((m) => ({
    letter: m[1],
    text: m[2].trim(),
    at: m.index,
    end: m.index + m[0].length,
  }));
  if (listed.length < 2) return fail("fewer than two options");
  listed.forEach((o, i) => {
    if (o.letter !== "ABCDEFGH"[i]) fail(`option ${o.letter} is out of order`);
    const next = question.slice(o.end, listed[i + 1]?.at).trim();
    if (next) fail(`there is text after option ${o.letter}: "${restore(next).slice(0, 60)}"`);
  });

  const answer = details.match(/^\*\*Answer: (.+)\*\*$/m);
  if (!answer) return fail("the answer line is missing");
  const letters = [...answer[1].matchAll(/(?:^|; )([A-H])\. /g)].map((m) => m[1]);
  // The answer line repeats the option text, so it must rebuild exactly.
  const rebuilt = letters
    .map((l) => `${l}. ${listed.find((o) => o.letter === l)?.text.replace(/\.+$/, "")}`)
    .join("; ");
  if (rebuilt !== answer[1]) fail(`the answer does not match the options ("${answer[1]}")`);

  const pick = heading[2].match(/\bSelect (TWO|THREE)\b/);
  if (letters.length !== (pick ? PICK_WORDS[pick[1]] : 1)) {
    fail(`has ${letters.length} answers, which does not match the question text`);
  }

  const notes: string[] = [];
  const explanation: string[] = [];
  let sources = "";
  const rest = details.slice(details.indexOf(answer[0]) + answer[0].length).split("</details>")[0];
  for (const line of rest.split("\n")) {
    const source = line.match(/^_Sources: (.+)_$/);
    if (source) sources = source[1];
    else if (line.startsWith("> ")) notes.push(line.slice(2).trim());
    else explanation.push(line.trimEnd());
  }
  if (!sources) fail("the sources line is missing");

  // Text and code between the heading and the first option belong to the question.
  const body = restore(decode(question.slice(heading[0].length, listed[0].at)));
  const text = decode(heading[2]) + (body && `\n\n${body}`);
  const options = listed.map((o) => ({
    letter: o.letter,
    text: decode(o.text),
    correct: letters.includes(o.letter),
  }));
  const key = createHash("sha256")
    .update(JSON.stringify([text, options.map((o) => o.text)]))
    .digest("hex");
  return { key, number, domain, text, options, notes, explanation: restore(explanation.join("\n").trim()), sources };
}

export function parseCourse(raw: string): CourseFile {
  const markdown = raw.replaceAll("\r\n", "\n");
  const { counts, ...course } = parseHeader(markdown);
  const { hidden, restore } = hideCode(markdown);

  const domains: Course["domains"] = [];
  const questions: Question[] = [];
  for (const section of hidden.split(/^## /m).slice(1)) {
    const heading = section.match(/^Domain (\d+): (.+)/);
    if (!heading) continue; // contents, notes and appendices
    const id = domains.length + 1;
    if (Number(heading[1]) !== id) throw new Error(`"${heading[0]}" should be Domain ${id}`);
    const own = section
      .split(/^### /m)
      .slice(1)
      .map((block) => parseQuestion(block, id, restore));
    const examCount = counts[id - 1] ?? 0;
    if (own.length < examCount) {
      throw new Error(`"${heading[0]}" has ${own.length} questions, but an exam needs ${examCount}`);
    }
    domains.push({ id, name: heading[2].trim(), examCount });
    questions.push(...own);
  }
  if (domains.length !== counts.length) {
    throw new Error(`"exam-questions" has ${counts.length} numbers, but the file has ${domains.length} domains`);
  }

  const numbers = new Set<number>();
  const keys = new Map<string, number>();
  for (const q of questions) {
    if (numbers.has(q.number)) throw new Error(`Question number ${q.number} is used twice`);
    if (keys.has(q.key)) throw new Error(`Question ${q.number} repeats question ${keys.get(q.key)}`);
    numbers.add(q.number);
    keys.set(q.key, q.number);
  }
  return { ...course, domains, questions };
}

/** Reads every course in a folder, in file name order. Any problem stops the whole read. */
export function parseFolder(folder: string): CourseFile[] {
  if (!fs.existsSync(folder)) throw new Error(`Folder not found: ${folder}`);
  const files = fs
    .readdirSync(folder)
    .filter((name) => name.endsWith(".md") && name.toLowerCase() !== "readme.md")
    .sort();
  if (files.length === 0) throw new Error(`No course files in ${folder}`);

  const owner = new Map<string, string>();
  return files.map((name) => {
    try {
      const course = parseCourse(fs.readFileSync(path.join(folder, name), "utf8"));
      if (owner.has(course.id)) throw new Error(`The id "${course.id}" is already used by ${owner.get(course.id)}`);
      owner.set(course.id, name);
      return course;
    } catch (error) {
      throw new Error(`${name}: ${error instanceof Error ? error.message : error}`);
    }
  });
}
