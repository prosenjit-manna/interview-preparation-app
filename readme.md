# BeReady App

Make perfect yourself and be ready for interview.

Practice exams for several courses, with a web app and a mobile app that have the same features. I started it to prepare for the AWS Certified Cloud Practitioner exam (CLF-C02).

| Course | Questions |
|---|---|
| [AWS Cloud Practitioner](questions/aws-clf-c02.md) | 950 |
| [JavaScript](questions/javascript.md) | 155 |
| [JavaScript Interview](questions/javascript-interview.md) | 83 |

There are also [522 open JavaScript interview questions](questions/interview/javascript.md) with answers to read. The apps don't show these yet.

## Add questions or a course

Each course is one Markdown file in [questions/](questions/), and both apps read every file there. To add a question, edit a file. To add a course, add a file. No code changes are needed: see [the guide](questions/README.md).

## Web app

Needs Node.js 24.

```bash
cd web
npm install
npm run seed
npm run dev
```

Open <http://localhost:3000>. `npm run seed` imports every course into SQLite; run it again after changing a question file. Past results are kept.

- **Courses:** switch course at the top of the page. Each has its own results, history and progress.
- **Exam:** 65 random questions in 90 minutes (40 in 55 minutes for JavaScript Interview), split across the domains of the course. Submits itself when time runs out.
- **Practice:** choose a domain, number of questions and type (mixed, only wrong or only not attempted), and see the answer after each one.
- **Focus on weak spots:** both modes favour questions you last got wrong or have not attempted yet.
- **Results:** score by domain and a review of every question.
- **Submissions and history:** past attempts, score trend and accuracy by domain.
- **Skip an exam:** discard one you have no time to finish, or delete a submitted result so it no longer counts.
- **Questions:** search all questions of a course, and filter by domain or by wrong, not attempted and right.

Built with Next.js and SQLite. There is no login, and results stay on this computer in `web/data/`, which is not committed.

## Mobile app

A React Native (Expo) app for iOS and Android. It works offline and keeps its own results on the phone, separate from the web app.

```bash
cd mobile
npm install
npm start
```

Press `i` for the iOS simulator or `a` for the Android emulator, or scan the QR code with Expo Go. After changing a question file, run `npm run questions`. To build or share the app, see [mobile/README.md](mobile/README.md).

## What is in this repo

| Path | Content |
|---|---|
| [questions/](questions/) | One file per course, and a guide for contributors |
| [docs/exam-app-plan.md](docs/exam-app-plan.md) | Task tracker and setup for both apps |
| [web/](web/) | The web app |
| [mobile/](mobile/) | The mobile app |

Most questions are community-written, so some answers may be wrong or out of date. The AWS file lists the disputed ones in Appendix B.

## Udemy video

I have watched this course: <https://ibm-learning.udemy.com/course/aws-certified-cloud-practitioner-new/learn/lecture/19891628#overview>

## Ref

- <https://github.com/lydiahallie/javascript-questions> (JavaScript, MIT licence)
- <https://github.com/sudheerj/javascript-interview-questions> by Sudheer Jonna (JavaScript Interview and the open interview questions). It states no licence, so ask the author before publishing or selling these questions.
- <https://github.com/kananinirav/AWS-Certified-Cloud-Practitioner-Notes/blob/master/practice-exam/exams.md>
- <https://github.com/Ditectrev/Amazon-Web-Services-AWS-Certified-Cloud-Practitioner-CLF-C02-Practice-Tests-Exams-Questions-Answers>
- [AWS official sample questions (PDF, 2020, for the earlier CLF-C01 exam)](https://d1.awsstatic.com/training-and-certification/docs-cloud-practitioner/AWS-Certified-Cloud-Practitioner_Sample-Questions.pdf)
