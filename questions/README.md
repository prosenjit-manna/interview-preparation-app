# Question files

Each Markdown file in this folder is one course. Both apps read every file here, so you can add questions or a whole course without changing any code.

| File | Course |
|---|---|
| [aws-clf-c02.md](aws-clf-c02.md) | AWS Cloud Practitioner, 950 questions |
| [javascript.md](javascript.md) | JavaScript, 155 questions |
| [javascript-interview.md](javascript-interview.md) | JavaScript Interview, 83 questions |

The [interview/](interview/) folder holds [522 open JavaScript questions](interview/javascript.md) to read. The apps ignore it, because they only support multiple-choice questions.

## Add or change a question

1. Open the course file and find the right `## Domain` section.
2. Add your question at the end of that section, using the format below. Give it a number that is not used in the file yet. Numbers don't have to be in order.
3. [Check your work](#check-your-work).

````markdown
### 156. What does this log?

```javascript
console.log(typeof null);
```

- A. `"null"`
- B. `"object"`
- C. `"undefined"`

<details><summary>Show answer</summary>

**Answer: B. `"object"`**

This is an old JavaScript bug that was kept so existing websites don't break.

_Sources: MDN, typeof_

</details>
````

- **Question:** the first line holds the number and the question. Code or more text can follow it, before the options.
- **Options:** 2 to 8, starting with A, each on one line.
- **Answer:** repeat the letter and the full text of the right option, without the full stop at the end.
- **More than one right answer:** end the question line with `(Select TWO)` or `(Select THREE)`, and separate the answers with `; `, for example `**Answer: A. First; C. Third**`.
- **Explanation:** optional. It can use bold text, bullet points, links such as `<https://example.com>`, `inline code` and code blocks.
- **Note:** optional. Start the line with `> ` for a warning, such as an outdated service name.
- **Sources:** required. Say where the question comes from. Only copy questions if their licence allows it.

Fixing an explanation, note or answer keeps everyone's results. Changing the text of a question or its options makes it a new question, which starts as not attempted.

## Add a course

Create a file such as `python.md`. It must start with a header, followed by numbered domains with their questions:

```markdown
---
id: python
name: Python
exam-questions: 20, 25, 20
exam-minutes: 90
pass-percent: 70
---

# Python: Questions and Answers

## Domain 1: Basics

### 1. First question

## Domain 2: Functions

## Domain 3: Classes
```

| Setting | Meaning |
|---|---|
| `id` | Small letters, digits and hyphens. **Never change it later**, because saved results are linked to it. |
| `name` | The name shown in the apps |
| `exam-questions` | How many questions an exam takes from each domain, in order. The larger courses use 65 in total. |
| `exam-minutes` | Optional, 90 if left out |
| `pass-percent` | Optional, 70 if left out |
| `pass-note` | Optional. A sentence shown after the pass mark. |

Each domain needs at least as many questions as an exam takes from it. Two or three times as many is better, so exams differ. Other `##` sections, such as contents or a licence, are ignored by the apps.

If you delete a file, its course disappears from the apps, but saved results are kept and return if the file does.

## Check your work

You need Node.js 24. This checks every file and names the file and question if something is wrong:

```bash
cd web
npm install
npm run seed -- --check
```

Then load the questions into the apps:

- **Web:** `npm run seed` in the `web` folder
- **Mobile:** `npm run questions` in the `mobile` folder, then restart or rebuild the app
