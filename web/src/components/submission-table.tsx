import Link from "next/link";
import { DeleteAttempt } from "@/components/delete-attempt";
import { attemptName, type Course } from "@/lib/courses";
import { isPass, percent } from "@/lib/exam";
import { formatDateTime, formatDuration } from "@/lib/format";
import type { Submitted } from "@/lib/queries";

export function PassLabel({ correct, total, passPercent }: { correct: number; total: number; passPercent: number }) {
  return isPass(correct, total, passPercent) ? (
    <span className="font-medium text-good">✓ Pass</span>
  ) : (
    <span className="font-medium text-bad">✗ Fail</span>
  );
}

/** Attempts of one course. */
export function SubmissionTable({ course, items }: { course: Course; items: Submitted[] }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-left whitespace-nowrap">
        <thead className="border-b border-line text-sm text-muted">
          <tr>
            <th className="px-4 py-3 font-medium">Submitted</th>
            <th className="px-4 py-3 font-medium">Type</th>
            <th className="px-4 py-3 font-medium">Score</th>
            <th className="px-4 py-3 font-medium">Result</th>
            <th className="px-4 py-3 font-medium">Time used</th>
            {/* Keeps the hidden label inside the scrolling table, or it widens the page on a phone. */}
            <th className="relative px-4 py-3">
              <span className="sr-only">Delete</span>
            </th>
          </tr>
        </thead>
        <tbody className="tabular-nums">
          {items.map((a) => (
            <tr key={a.id} className="border-b border-line last:border-0">
              <td className="px-4 py-3">
                <Link href={`/attempts/${a.id}/result`} className="link">
                  {formatDateTime(a.submitted_at)}
                </Link>
              </td>
              <td className="px-4 py-3">{attemptName(a, course.domains)}</td>
              <td className="px-4 py-3">
                {percent(a.score, a.total)}% <span className="text-muted">({a.score} of {a.total})</span>
              </td>
              <td className="px-4 py-3">
                {a.mode === "exam" ? (
                  <PassLabel correct={a.score} total={a.total} passPercent={course.passPercent} />
                ) : (
                  <span className="text-muted">Not graded</span>
                )}
              </td>
              <td className="px-4 py-3">{formatDuration(a.submitted_at - a.started_at)}</td>
              <td className="px-2 text-right">
                <DeleteAttempt
                  id={a.id}
                  mode={a.mode}
                  submitted
                  plain
                  label={`${attemptName(a, course.domains)}, ${formatDateTime(a.submitted_at)}`}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
