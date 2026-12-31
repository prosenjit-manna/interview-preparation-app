# Exam practice app: task tracker

A box is ticked only once that item works.

### Phase 1: Setup
- [x] 1.1 Create the tracking file in `docs/`
- [x] 1.2 Scaffold `web/` with Next.js, TypeScript and Tailwind (without a nested git repo)
- [x] 1.3 Add `better-sqlite3`; git-ignore the database, `node_modules` and `.next`
- [x] 1.4 Shared layout and navigation, light and dark

### Phase 2: Database and seeder
- [x] 2.1 Schema and connection (`web/src/lib/db.ts`)
- [x] 2.2 Markdown parser: domain, options, answers, notes, explanation, sources (`web/scripts/seed.ts`)
- [x] 2.3 `npm run seed`: one transaction, safe to re-run, stops with a clear message on a malformed question
- [x] 2.4 Confirm 950 questions: 136 / 226 / 385 / 203 by domain

### Phase 3: Exam engine
- [x] 3.1 Random pick by domain weights, no repeats within an exam (`web/src/lib/exam.ts`)
- [x] 3.2 Start, save answer, flag and submit as server actions
- [x] 3.3 Scoring, total and per domain
- [x] 3.4 Server-side time limit: late answers rejected, expired exams submitted when next opened

### Phase 4: Exam preparation UI
- [x] 4.1 Home page with both modes and resume
- [x] 4.2 Question screen: single choice, multiple choice with a "Select TWO" limit, saved on each click
- [x] 4.3 Countdown, question grid, flagging, submit confirmation
- [x] 4.4 Practice mode: choose domain and question count, instant feedback
- [x] 4.5 Usable by keyboard and on a phone

### Phase 5: Results and lists
- [x] 5.1 Result page with domain breakdown and question review
- [x] 5.2 Submissions list with mode filter
- [x] 5.3 History: score trend and domain accuracy, exams separate from practice
- [x] 5.4 All questions: search, domain filter, pages

### Phase 6: Final check
- [x] 6.1 Lint, type check and production build pass
- [x] 6.2 Full run-through in the running app (see below)
- [x] 6.3 Setup and run steps added to the tracking file

### Phase 7: Focus on weak spots
- [x] 7.1 Exams and practice favour questions last answered wrong or not attempted yet
- [x] 7.2 Domain split kept; wrong ones take up to half the places so new ones still appear
- [x] 7.3 Home page shows how many are wrong and not attempted
- [x] 7.4 Questions page: filter by wrong, not attempted or right
- [x] 7.5 Practice: only wrong or only not attempted questions
- [x] 7.6 Result review: separate filters for wrong and not attempted

### Phase 8: Mobile app (React Native)
- [x] 8.1 Expo app in `mobile/` with SQLite on the phone, no login, works offline
- [x] 8.2 Questions bundled from the same Markdown file and parser as the web app
- [x] 8.3 Question updates imported on the next start, results kept
- [x] 8.4 Exam: 65 questions by domain, 90 minutes, auto-submit, flags, resume
- [x] 8.5 Practice: domain, count and question type, instant feedback
- [x] 8.6 Favour wrong and not attempted questions
- [x] 8.7 Result review, submissions, history, and all questions with search and filters
- [x] 8.8 Checked on an iOS simulator and an Android emulator, in light and dark

## Multiple courses

Each course is one Markdown file in `questions/`. Adding a course needs a new file, not code changes.

### Phase 9: Question files
- [x] 9.1 Create `questions/` and move the Cloud Practitioner file there, with a header
- [x] 9.2 Parser reads the header, any number of domains, and code in questions
- [x] 9.3 All 950 Cloud Practitioner questions keep the same keys as before
- [x] 9.4 `npm run seed -- --check` checks every file without importing
- [x] 9.5 `questions/README.md`: how to add a question or a course

### Phase 10: JavaScript course
- [x] 10.1 `questions/javascript.md` from the MIT-licensed set, with credit and licence text
- [x] 10.2 Sort into four domains, each with more questions than an exam needs
- [x] 10.3 Run the code samples in Node.js and compare with the stated answers; correct or note any that differ

### Phase 11: Web app
- [x] 11.1 Database upgrade with backup, existing results kept
- [x] 11.2 Seeder imports every file in `questions/`
- [x] 11.3 Exam engine, scoring and queries work per course
- [x] 11.4 Course switcher in the header, choice remembered
- [x] 11.5 Home, submissions, history, questions and results show the right course
- [x] 11.6 Code blocks and inline code display properly
- [x] 11.7 App title changed to "Exam practice"

### Phase 12: Mobile app
- [x] 12.1 `npm run questions` bundles every course
- [ ] 12.2 On-device database upgrade, existing results kept
- [ ] 12.3 Exam engine, scoring and queries work per course
- [ ] 12.4 Course switcher on the home screen, choice remembered
- [ ] 12.5 All screens show the right course, and code displays properly
- [ ] 12.6 App name changed to "Exam practice", app ID unchanged

### Phase 13: Final check
- [ ] 13.1 Lint, type checks, web build and mobile release build pass
- [ ] 13.2 Full run-through of both courses in both apps
- [ ] 13.3 `readme.md`, `mobile/README.md` and the tracker's setup steps updated

## Setup and run

### Web app

Needs Node.js 24. From the `web` folder:

```bash
npm install
npm run seed
npm run dev
```

Open <http://localhost:3000>.

- **Update the questions:** edit or add a file in `questions/`, then run `npm run seed` again. Your results are kept. `npm run seed -- --check` only checks the files.
- **Upgrade from the single-course version:** happens the first time the app or the seeder runs. A copy of the old database is saved as `web/data/app-before-courses.db`.
- **Your data:** everything is in `web/data/`, which git ignores. To back it up, stop the app and copy that folder.
- **Faster version:** run `npm run build`, then `npm start`.

### Mobile app

Needs Node.js 24, plus Xcode (iOS) or Android Studio (Android) for a simulator. From the `mobile` folder:

```bash
npm install
npm start
```

Then press `i` for iOS or `a` for Android, or scan the QR code with the Expo Go app on your phone. Expo Go must support Expo SDK 58.

- **Update the questions:** edit or add a file in `questions/`, then run `npm run questions`. The app imports them the next time it starts.
- **Your data:** it stays on the phone and is separate from the web app. Deleting the app (or Expo Go) deletes it.
