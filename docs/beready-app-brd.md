# BeReady App: Business Requirements Document

> Make perfect yourself and be ready for interview

| | |
|---|---|
| **Version** | 0.1 (draft for review) |
| **Date** | 31 December 2026 |
| **Owner** | Prosenjit Manna |
| **Covers** | Web app and mobile app (Android and iPhone), version 1.0.0 |

## 1. Summary

BeReady App helps people prepare for certification exams and technical interviews by taking realistic practice exams. It shows them where they are weak and brings back the questions they got wrong or have not tried.

It runs as a web app on the user's own computer and as a mobile app that works offline. There is no login, and the app does not send results anywhere. Two courses are available today: AWS Cloud Practitioner (950 questions) and JavaScript (155 questions). Anyone can contribute a course by adding one text file.

The web app is complete. The mobile app is built, but its final checks are not finished. **The main obstacle to publishing is content rights: one source of the AWS course states no licence. Only 4 of the 950 questions come from it alone, but 588 more appear in both that source and an MIT-licensed one, and their wording still has to be checked** (see risk R1).

## 2. Business need

People preparing for an exam or interview face these problems:

- Free questions are scattered across many sources, with duplicates and conflicting answers.
- Reading questions and answers does not prepare anyone for a timed exam.
- Learners repeat what they already know because nothing tracks their weak areas.
- Many practice tools need an account or an internet connection.

## 3. Goals

| ID | Goal |
|---|---|
| G1 | Give learners practice that feels like the real exam |
| G2 | Show learners their weak areas and focus practice on them |
| G3 | Let learners practise anywhere, without an account or internet connection |
| G4 | Support many subjects in one app, with content that anyone can contribute |

## 4. Users and stakeholders

| Group | What they need |
|---|---|
| **Learners** | Realistic exams, clear explanations, visible progress |
| **Content contributors** | A simple way to add or correct questions without programming |
| **Product owner** | Decides on content, scope and release |

There is no administrator role, because the app has no accounts or central service.

## 5. Scope

**In scope**

- Timed exams, untimed practice, results, history and a searchable question bank
- Several courses, each with its own results
- Web app, Android app and iPhone app

**Out of scope for this version**

- Accounts, login and user profiles
- Syncing results between devices, or a backup feature inside the app
- Payments, subscriptions and advertising
- Editing questions inside the app
- Mock interviews, written answers and coding exercises
- Sharing results or comparing with other users

## 6. Business requirements

**Priority:** Must = needed for release, Should = important but not blocking.

**Status:** Done = built and checked. Built = finished, but checks on a device are incomplete.

### Courses

| ID | Requirement | Priority | Web | Mobile |
|---|---|---|---|---|
| BR-01 | Learners can switch between courses, and the app remembers their choice | Must | Done | Built |
| BR-02 | Each course keeps separate results, history and progress | Must | Done | Built |
| BR-03 | A new course can be added with one content file and no change to the app's code | Must | Done | Built |

### Exams and practice

| ID | Requirement | Priority | Web | Mobile |
|---|---|---|---|---|
| BR-04 | Learners can take a timed exam of random questions, split by topic as the course defines | Must | Done | Built |
| BR-05 | Learners can flag questions, move between them, and leave and resume an exam | Must | Done | Built |
| BR-06 | The app warns about unanswered questions before an exam is submitted | Should | Done | Built |
| BR-07 | Learners can practise without a time limit and see the answer and any explanation after each question | Must | Done | Built |
| BR-08 | Learners can choose the topic, number of questions (10, 20, 40 or 65) and type: mixed, only wrong, or only not attempted | Must | Done | Built |
| BR-09 | Exams and mixed practice favour questions the learner got wrong or has not attempted | Must | Done | Built |

### Results and progress

| ID | Requirement | Priority | Web | Mobile |
|---|---|---|---|---|
| BR-10 | After an exam, learners see their score, pass or fail, time used and score by topic | Must | Done | Built |
| BR-11 | Learners can review all, wrong, not attempted or flagged questions with the correct answers | Must | Done | Built |
| BR-12 | Learners can see past submissions, their average and best scores, score trend and accuracy by topic | Must | Done | Built |
| BR-13 | Learners can search the question bank and filter it by topic and progress | Should | Done | Built |

### Access and content

| ID | Requirement | Priority | Web | Mobile |
|---|---|---|---|---|
| BR-14 | The app can be used without an account | Must | Done | Done |
| BR-15 | Updating the app or its questions keeps the learner's existing results | Must | Done | Built |
| BR-16 | A content file with errors is rejected with a message naming the file and the problem | Must | Done | Done |

## 7. Business rules

| ID | Rule |
|---|---|
| RU-01 | An exam has 65 questions, lasts 90 minutes and needs 70% to pass. A course can set its own values. |
| RU-02 | The exam clock keeps running when the app is closed. The exam is submitted automatically when time runs out. |
| RU-03 | Correct answers are hidden until an exam is submitted. |
| RU-04 | A question with several correct answers counts only if every correct option, and no other, is chosen. |
| RU-05 | An unanswered exam question counts as wrong. |
| RU-06 | Practice has no pass or fail. Only answered questions count towards the practice score. |
| RU-07 | In exams and mixed practice, previously wrong questions fill up to half of the places, then questions not attempted yet. Remaining places go to any other wrong questions, then to ones answered correctly. |
| RU-08 | If a course is removed, it is hidden but its results are kept. |
| RU-09 | If a question's wording or options change, it is treated as a new question. Correcting its answer or explanation keeps past results. |

The 70% pass mark is a guide for the AWS course. The real exam uses a scaled score of 700 out of 1,000.

## 8. Content

| Course | Questions | Topics | Source |
|---|---|---|---|
| AWS Cloud Practitioner (CLF-C02) | 950 | 4 | Two community collections and AWS official sample questions |
| JavaScript | 155 | 4 | One community collection (MIT licence) |

- Each course must credit its sources.
- Content may be published only if its licence allows it.
- Each topic needs at least as many questions as one exam uses. A larger pool is better, to limit repeats.
- Disputed answers must be recorded. The AWS course file already lists them.
- Contributors follow the guide in [questions/README.md](../questions/README.md).

## 9. Quality requirements

| ID | Area | Requirement |
|---|---|---|
| NF-01 | Offline use | The mobile app works fully without internet. The web app runs on the user's own computer. |
| NF-02 | Privacy | The app stores results only on the device and sends them nowhere. No personal details are requested. If the phone's own backup is on, it may copy results to the user's Google or Apple account, and users must be told this. |
| NF-03 | Data safety | An unfinished exam or practice survives closing the app or updating it. |
| NF-04 | Ease of use | Screens suit phones and computers, in light and dark mode. The web app can be used with a keyboard. |
| NF-05 | Readability | Code in questions is shown clearly and does not break the page on a small screen. |

## 10. Measuring success

These measures are **proposals**. Targets must be agreed by the product owner.

| Measure | Goal | Target |
|---|---|---|
| Improvement between a learner's first and fifth exam score | G1, G2 | To confirm |
| Share of wrong questions later answered correctly | G2 | To confirm |
| Learners who pass the real exam or interview | G1 | To confirm |
| Number of courses, and of outside contributions | G4 | To confirm |

The app sends no usage data, so for now these can only come from learners who share their results. Automatic measurement would change the privacy promise in NF-02.

## 11. Assumptions and constraints

**Assumptions**

- Learners use one device, or accept separate results on each.
- Learners understand that this is practice material, not the real exam.

**Constraints**

- The mobile app is built on the owner's computer, without a cloud build service.
- Sharing the iPhone app needs an Apple Developer Program membership (about $99 a year). Google Play needs a one-time fee of about $25. The Android app can also be shared directly as a file.
- The Android signing key must be kept safe, because updates must be signed with the same key.

## 12. Risks

| ID | Risk | Impact | Response |
|---|---|---|---|
| R1 | One AWS source has no stated licence. 4 of the 950 questions come from it alone, and 588 more are also in an MIT-licensed source | High: may prevent publishing or selling the app | Before any public release, replace the 4 questions, and confirm that the other 588 use the MIT-licensed wording |
| R2 | Some community answers may be wrong or out of date | High: learners may study wrong facts | Review disputed answers first, then check content whenever an exam changes |
| R3 | Users may think the app is an official AWS product | Medium | State clearly that it is not affiliated with AWS, and check AWS trademark rules before release |
| R4 | The app has no backup of its own, so deleting it or losing the phone can lose all results. The phone's own backup may restore them, but this has not been tested | Medium | Tell users; add backup and restore by file (F-07 in the feature tracker) |
| R5 | JavaScript questions start repeating after about two exams | Medium | Add more questions |
| R6 | The mobile app has not been tested on a physical phone | Medium | Finish the checks in section 13 before sharing it |

## 13. Current status and release conditions

| Item | Status |
|---|---|
| Web app | Complete and checked in a browser |
| Android app | Built. Main exam flow checked on an emulator; remaining screens still to check |
| iPhone app | Built. The multi-course version has not been run yet |
| App store release | Not started |

**Before a public release:**

1. Resolve the licence question (R1).
2. Finish the Android and iPhone checks, including on a physical phone.
3. Review the disputed AWS answers (R2).
4. Add a "not affiliated with AWS" notice (R3).

Build tasks are tracked in [exam-app-plan.md](exam-app-plan.md), and new features in [feature-tracker.md](feature-tracker.md).

## 14. Decisions needed

| # | Question | Why it matters |
|---|---|---|
| 1 | Is the app for personal use, free to the public, or paid? | Decides how urgent R1 and R3 are, and the budget |
| 2 | The tagline promises interview preparation, but the app offers only multiple-choice practice. Should interview features be added, or the tagline changed? | Sets user expectations and future scope |
| 3 | Which course comes next? | Guides content work |
| 4 | Who reviews contributed questions? | Protects answer quality |
| 5 | Is there a target release date and budget? | None is set today |

## 15. Approval

| Name | Role | Decision | Date |
|---|---|---|---|
| | | | |
