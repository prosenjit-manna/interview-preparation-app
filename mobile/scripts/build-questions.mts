/**
 * Builds assets/questions.json from every course in `questions/`.
 *
 *   npm run questions
 *
 * The app imports the file on its next start when the content has changed.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { parseFolder } from "../../web/scripts/parse-questions.ts";

const source = fileURLToPath(new URL("../../questions", import.meta.url));
const target = new URL("../assets/questions.json", import.meta.url);

try {
  const courses = parseFolder(source);
  const version = createHash("sha256").update(JSON.stringify(courses)).digest("hex").slice(0, 16);
  fs.writeFileSync(target, JSON.stringify({ version, courses }));
  for (const { name, questions } of courses) console.log(`${name}: ${questions.length} questions`);
  console.log(`Wrote assets/questions.json (version ${version}).`);
} catch (error) {
  console.error(`Nothing was written.\n${error instanceof Error ? error.message : error}`);
  process.exit(1);
}
