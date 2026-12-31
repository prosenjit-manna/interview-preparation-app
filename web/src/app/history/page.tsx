import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { DomainBars } from "@/components/domain-bars";
import { NoCourse } from "@/components/no-course";
import { ScoreChart } from "@/components/score-chart";
import { SubmissionTable } from "@/components/submission-table";
import { activeCourse } from "@/lib/active-course";
import { isPass, percent } from "@/lib/exam";
import { formatDateTime, formatDay } from "@/lib/format";
import { domainAccuracy, submissions } from "@/lib/queries";

export const metadata: Metadata = { title: "History" };

function Figure({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-2xl font-semibold tabular-nums">{value}</dd>
    </div>
  );
}

export default async function HistoryPage() {
  await connection();
  const course = await activeCourse();
  if (!course) return <NoCourse />;
  const exams = submissions(course.id, "exam");
  const practice = domainAccuracy(course.id, "practice");
  const scores = exams.map((e) => percent(e.score, e.total));

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">History</h1>
        <p className="text-muted">{course.name}</p>
      </div>

      <section aria-labelledby="exams" className="space-y-6">
        <h2 id="exams" className="text-xl font-semibold">
          Exams
        </h2>
        {exams.length === 0 ? (
          <p className="text-muted">
            Your score trend shows here after your first exam.{" "}
            <Link href="/" className="link">
              Start an exam
            </Link>
          </p>
        ) : (
          <>
            <dl className="flex flex-wrap gap-x-12 gap-y-4">
              <Figure label="Taken" value={String(exams.length)} />
              <Figure label="Passed" value={String(exams.filter((e) => isPass(e.score, e.total, course.passPercent)).length)} />
              <Figure label="Average score" value={`${Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)}%`} />
              <Figure label="Best score" value={`${Math.max(...scores)}%`} />
            </dl>
            <div className="card p-4 sm:p-6">
              <h3 className="mb-4 font-semibold">Score over time</h3>
              <ScoreChart
                passPercent={course.passPercent}
                points={exams.toReversed().map((e) => ({
                  id: e.id,
                  percent: percent(e.score, e.total),
                  day: formatDay(e.submitted_at),
                  label: formatDateTime(e.submitted_at),
                }))}
              />
            </div>
            <div className="card p-6">
              <h3 className="mb-4 font-semibold">Accuracy by domain, all exams</h3>
              <DomainBars domains={course.domains} scores={domainAccuracy(course.id, "exam")} />
            </div>
            <SubmissionTable course={course} items={exams} />
          </>
        )}
      </section>

      <section aria-labelledby="practice" className="space-y-6">
        <h2 id="practice" className="text-xl font-semibold">
          Practice
        </h2>
        {practice.length === 0 ? (
          <p className="text-muted">Finish a practice session to see your accuracy by domain.</p>
        ) : (
          <div className="card p-6">
            <h3 className="mb-4 font-semibold">Accuracy by domain, all sessions</h3>
            <DomainBars domains={course.domains} scores={practice} />
          </div>
        )}
      </section>
    </div>
  );
}
