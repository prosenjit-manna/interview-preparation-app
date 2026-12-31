# BeReady App: feature tracker

What the app does today, and the features that could be added next. Last reviewed on 31 December 2026.

- **This file:** new features, from idea to done.
- [exam-app-plan.md](exam-app-plan.md): the original build. It has 8 open boxes, all for mobile checks (F-01 below).
- [beready-app-brd.md](beready-app-brd.md): why the app exists, its rules and its risks.

**How to use it:** change the status in the overview as a feature moves along, and tick a box only once that step works in every app listed for the feature.

- **Status:** Proposed → Approved → In progress → Done, or Dropped
- **Priority:** Now = before sharing the app widely, Next = most useful after that, Later = worth doing, not urgent
- **Size:** S = a small change, M = several screens or files, L = a new area of the app

Priorities and sizes are suggestions. Apart from F-01 and F-06, which are under way, nothing here is approved yet.

## Already in the app

| Area | Features | Web | Mobile |
|---|---|---|---|
| Courses | Switch course, separate results per course, new course from one file | Done | Built |
| Exam | 65 questions by domain, 90 minutes, auto-submit, flags, question grid, resume | Done | Built |
| Practice | By domain, count and question type, with instant answers | Done | Built |
| Weak spots | Wrong and not attempted questions come up first | Done | Built |
| Results | Score, pass or fail, score by domain, review with filters | Done | Built |
| Skip an exam | Discard an unfinished exam or practice, delete a submitted result | Done | Built |
| Progress | Submissions list, score trend, average and best, accuracy by domain | Done | Built |
| Question bank | Search, filter by domain and progress, show answer and sources | Done | Built |
| Display | Light and dark mode, code in questions | Done | Built |
| Course content | AWS Cloud Practitioner (950 questions), JavaScript (155), JavaScript Interview (83) | Done | Built |

"Built" means the feature is finished, but the checks on a device are not.

## Overview of new features

| ID | Feature | Apps | Priority | Size | Status |
|---|---|---|---|---|---|
| [F-01](#f-01-finish-the-mobile-checks) | Finish the mobile checks | Mobile | Now | S | In progress |
| [F-02](#f-02-clear-the-content-rights) | Clear the content rights | Content | Now | M | Proposed |
| [F-03](#f-03-own-app-icon-and-start-screen) | Own app icon and start screen | Both | Now | S | Proposed |
| [F-04](#f-04-about-page) | About page | Both | Now | S | Proposed |
| [F-05](#f-05-prepare-for-the-app-stores) | Prepare for the app stores | Mobile | Now | M | Proposed |
| [F-06](#f-06-discard-or-delete-an-attempt) | Discard or delete an attempt | Both | Now | S | In progress |
| [F-07](#f-07-back-up-restore-and-move-results) | Back up, restore and move results | Both | Now | M | Proposed |
| [F-08](#f-08-report-a-wrong-question) | Report a wrong question | Both | Next | S | Proposed |
| [F-09](#f-09-practise-the-mistakes-from-one-result) | Practise the mistakes from one result | Both | Next | S | Proposed |
| [F-10](#f-10-bookmarks) | Bookmarks | Both | Next | M | Proposed |
| [F-11](#f-11-spaced-review) | Spaced review | Both | Next | M | Proposed |
| [F-12](#f-12-short-exams) | Short exams | Both | Next | S | Proposed |
| [F-13](#f-13-readiness-check) | Readiness check | Both | Next | M | Proposed |
| [F-14](#f-14-time-per-question) | Time per question | Both | Later | M | Proposed |
| [F-15](#f-15-shuffle-answer-options) | Shuffle answer options | Both | Later | M | Proposed |
| [F-16](#f-16-personal-notes) | Personal notes | Both | Later | S | Proposed |
| [F-17](#f-17-daily-goal-and-reminder) | Daily goal and reminder | Both | Later | M | Proposed |
| [F-18](#f-18-interview-flashcards) | Interview flashcards | Both | Next | L | Proposed |
| [F-19](#f-19-mock-interview) | Mock interview | Both | Later | L | Proposed |
| [F-20](#f-20-coding-exercises) | Coding exercises | Web | Later | L | Proposed |
| [F-21](#f-21-explanations-for-every-aws-question) | Explanations for every AWS question | Content | Next | L | Proposed |
| [F-22](#f-22-review-doubtful-answers) | Review doubtful answers | Content | Next | M | Proposed |
| [F-23](#f-23-more-javascript-questions) | More JavaScript questions | Content | Next | M | Proposed |
| [F-24](#f-24-third-course) | Third course | Content | Later | L | Proposed |
| [F-25](#f-25-automatic-check-of-question-files) | Automatic check of question files | Content | Next | S | Proposed |
| [F-26](#f-26-add-a-course-file-on-the-phone) | Add a course file on the phone | Mobile | Later | L | Proposed |
| [F-27](#f-27-accessibility-check) | Accessibility check | Both | Next | M | Proposed |

**Suggested next step:** F-01 and F-03. They are small, and they finish or fix things people will notice straight away.

## Release readiness

### F-01: Finish the mobile checks

The multi-course mobile app is built but not fully checked. The iPhone version has never been run.

- [ ] Finish boxes 12.2 to 13.3 in [exam-app-plan.md](exam-app-plan.md)
- [ ] Run the app on a physical phone

### F-02: Clear the content rights

One AWS source (Ditectrev) states no licence. Most of its questions also appear in the MIT-licensed source, which makes the problem smaller than it looks:

| AWS questions found in | Count |
|---|---|
| The MIT-licensed source only | 348 |
| Both the MIT-licensed and the unlicensed source | 588 |
| The unlicensed source only (136, 745, 746 and 747) | 4 |
| AWS official sample questions and the MIT-licensed source | 10 |

- [ ] Replace or remove the 4 questions found only in the unlicensed source
- [ ] For the 588 shared questions, confirm that the wording and explanation come from the MIT-licensed source
- [ ] Get permission for the questions from [sudheerj/javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions), which states no licence, or remove them: the 83 in the JavaScript Interview course and the 522 open questions in `questions/interview/`
- [ ] Check whether the 10 AWS sample questions may be republished, or remove them
- [ ] Add the MIT licence text for the AWS source to its question file
- [ ] Choose a licence for this repository, which has none today

### F-03: Own app icon and start screen

The mobile app still uses the default Expo icon.

- [ ] Design one icon that is clear at small sizes and has no AWS logo
- [ ] Replace the iPhone, Android and start screen images in `mobile/assets`
- [ ] Replace the web browser tab icon
- [ ] Check it on a home screen in light and dark mode

### F-04: About page

Users need to know where questions come from and that this is not an official AWS app.

- [ ] Show the app version, and the sources and licence of each course
- [ ] State that the app is not affiliated with or endorsed by AWS
- [ ] Explain what is stored and where
- [ ] Link to it from the home page in both apps

### F-05: Prepare for the app stores

**Needs:** F-01 to F-04, and a decision to publish.

- [ ] Decide the final app ID. It is still `com.prosenjit.clfc02practice` and cannot change after publishing. Changing it now makes phones treat the app as new, so existing results stay in the old app.
- [ ] Create a signing key and store a copy safely ([mobile/README.md](../mobile/README.md) explains how)
- [ ] Remove Android permissions the app does not need, such as drawing over other apps
- [ ] Publish a privacy policy
- [ ] Write the store description and take screenshots

## Everyday use

### F-06: Discard or delete an attempt

For an exam started or submitted without enough time. It also clears a practice session with no answers, which could not be finished or removed before.

Checked in a browser and on an Android emulator. Not run on an iPhone yet.

- [x] Discard an unfinished exam or practice, after a confirmation
- [x] Delete a submitted result, after a confirmation
- [x] Explain that deleting a result also changes the wrong and not attempted lists
- [ ] Reset all results of one course

### F-07: Back up, restore and move results

Results live on one device. A file the user saves and opens needs no account or cloud service, and also moves results between web and phone.

- [ ] Save all results to one file
- [ ] Restore from a file, with a clear message if the file is damaged or from a newer version
- [ ] Match questions by content key, because internal numbers differ between devices
- [ ] Merge without duplicates when the same file is opened twice
- [ ] Decide on phone backups: Android's automatic backup is switched on, so results may be copied to the user's Google account. Keep it and say so, or switch it off.

### F-08: Report a wrong question

Many answers are community-written, but a user who spots a mistake has no easy way to report it.

- [ ] Show the question's number and sources in the result review
- [ ] Add a "Report" button that prepares a message with the course, question number and chosen answer
- [ ] Decide where reports go, such as email or GitHub
- [ ] Send nothing without the user pressing send

## Learning

### F-09: Practise the mistakes from one result

Practice can already use all wrong questions, but not only those from the exam just taken.

- [ ] Add "Practise these mistakes" to the result page, including unanswered questions
- [ ] Add "Retake this exam" with the same questions
- [ ] Mark retakes in the history, because repeated questions raise the score

### F-10: Bookmarks

Flags belong to one attempt. A bookmark stays on the question.

- [ ] Add or remove a bookmark during practice, in the review and in the question bank
- [ ] Filter the question bank by bookmarks
- [ ] Practise only bookmarked questions
- [ ] Keep bookmarks when questions are updated

### F-11: Spaced review

A question answered correctly once hardly ever returns until the wrong and new ones run out. With 950 AWS questions, early topics can be forgotten before the exam.

- [ ] Bring back correct answers after growing gaps, such as 3, 7 and 21 days
- [ ] Show how many questions are due today, with a button to start
- [ ] Return a question to the start of the cycle if it is answered wrong
- [ ] Keep the current exam selection rules unchanged

### F-12: Short exams

A full exam takes 90 minutes, which does not suit every day.

- [ ] Offer a half and a quarter exam with the same split by domain and a matching time limit
- [ ] Show the length in submissions
- [ ] Keep short exams apart from full ones in the average and score trend

### F-13: Readiness check

- [ ] Show, per course, whether the learner looks ready, based on recent full exams
- [ ] Name the weakest domain, with a button to practise it
- [ ] Ask for more exams when there are too few results to judge
- [ ] Explain how it is worked out, and that it does not guarantee a pass

### F-14: Time per question

- [ ] Record the time spent on each exam question
- [ ] Show the slowest questions and the average on the result page
- [ ] Leave out time when the app is closed

### F-15: Shuffle answer options

Options always appear in the same order, so learners may remember the letter instead of the answer.

- [ ] Shuffle options once per attempt, and keep that order in the review
- [ ] Score by the original option, so existing results stay valid
- [ ] Check the one AWS explanation that may refer to an option by its letter

### F-16: Personal notes

- [ ] Add, edit and delete a private note on any question
- [ ] Show it with the answer, never during an exam
- [ ] Search notes in the question bank

### F-17: Daily goal and reminder

- [ ] Set a daily number of questions, off by default
- [ ] Show today's progress and the number of days in a row
- [ ] Offer a daily reminder on the phone, created by the phone itself so it works offline

## Interview preparation

The tagline promises interview preparation, but today the app only has multiple-choice questions. F-18 is the smallest step that fulfils it.

### F-18: Interview flashcards

- [ ] Extend the question file format with open questions and a model answer
- [ ] Show the question, then the answer when asked for
- [ ] Let the learner mark it as known, partly known or not known
- [ ] Bring back the ones not known first
- [ ] Bring in the 522 open JavaScript questions already collected in [questions/interview/javascript.md](../questions/interview/javascript.md), once their rights are clear (F-02)
- [ ] Keep these results apart from exam scores

### F-19: Mock interview

**Needs:** F-18.

- [ ] Choose a course, length and level
- [ ] Ask open questions one at a time, with a time limit for each
- [ ] Let the learner type an answer or say it aloud
- [ ] Compare with the model answer and a checklist, and self-score
- [ ] Show a summary with strong and weak topics

### F-20: Coding exercises

**Needs:** a decision, because it is a large addition.

- [ ] Add an exercise format with a task, starter code and checks
- [ ] Run the learner's code safely, apart from the app and its data, with a time limit
- [ ] Show which checks passed, and a sample solution

## Content

### F-21: Explanations for every AWS question

503 of the 950 AWS questions show the right answer without saying why. All 155 JavaScript questions have an explanation.

Each explanation should say why the answer is right, and why the most tempting option is wrong, checked against AWS documentation.

- [ ] Domain 1, Cloud Concepts: 76 missing
- [ ] Domain 2, Security and Compliance: 119 missing
- [ ] Domain 3, Cloud Technology and Services: 214 missing
- [ ] Domain 4, Billing, Pricing, and Support: 94 missing

### F-22: Review doubtful answers

- [ ] Settle the 2 disputed answers still marked "Open" in Appendix B of the AWS file
- [ ] Update or replace the 69 questions with a note about an outdated name or service
- [ ] Check the domain of each question, because they were sorted by keyword

### F-23: More JavaScript questions

With 155 questions and 65 per exam, questions repeat after about two exams. The separate JavaScript Interview course has 83 questions and 40 per exam, so it repeats just as soon.

- [ ] Agree a target number of questions
- [ ] Find sources whose licence allows reuse, or write new questions
- [ ] Run every code sample and confirm its answer
- [ ] Add the most to the domains with the fewest spare questions

### F-24: Third course

**Needs:** a decision on the subject.

- [ ] Choose a subject and check that its sources can be reused
- [ ] Write the file, following [questions/README.md](../questions/README.md)
- [ ] Have someone who knows the subject review the answers

### F-25: Automatic check of question files

A contributor can run the file check by hand, but nothing makes sure it happened.

- [ ] Decide where it runs: on GitHub for every contribution, or only on the contributor's computer
- [ ] Run `npm run seed -- --check` there, and block files with errors
- [ ] Warn about likely duplicate questions and missing explanations

### F-26: Add a course file on the phone

New questions reach the phone only with a new version of the app.

- [ ] Open a course file on the phone and check it before importing
- [ ] Show the same clear errors as the web importer
- [ ] Keep added courses when the app is updated, and allow removing them

## Quality

### F-27: Accessibility check

Buttons and answers already carry labels for screen readers, but nobody has tested the full flow with one.

- [ ] Complete an exam with VoiceOver and with TalkBack
- [ ] Check all screens with the largest text size
- [ ] Check colour contrast in light and dark mode
- [ ] Announce remaining time at useful moments, not every second

## Technical notes

- **Database changes:** F-10, F-14 and F-16 all need one. Plan them together, so users' results are upgraded only once.
- **Shared file format:** F-18 and F-20 change the parser, which both apps use. Existing questions must keep their content keys, or past results are lost.
- **Two apps:** the web and mobile apps have separate exam code, so each rule change must be made and checked in both.

## Not planned

These go against the current scope: no login, no cloud service, and results stay with the user.

| Idea | Why not now |
|---|---|
| Accounts and automatic sync | Needs a server. F-07 covers moving results by file |
| Leaderboards and sharing scores online | Needs accounts |
| Usage tracking | Would break the privacy promise |
| Payments and subscriptions | Needs a decision on the business model, and F-02 first |

## Decisions needed

1. Which "Now" features are approved?
2. Will the app be published, or stay private? F-02 to F-05 matter most if it is published.
3. Should the app grow into interview preparation (F-18 to F-20), or should the tagline change?
4. What is the subject of the third course (F-24)?
