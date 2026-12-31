import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { FilterLinks } from "@/components/filter-links";
import { NoCourse } from "@/components/no-course";
import { SubmissionTable } from "@/components/submission-table";
import { activeCourse } from "@/lib/active-course";
import { submissions } from "@/lib/queries";

export const metadata: Metadata = { title: "Submissions" };

export default async function SubmissionsPage({ searchParams }: PageProps<"/submissions">) {
  await connection();
  const { mode: raw } = await searchParams;
  const mode = raw === "exam" || raw === "practice" ? raw : null;
  const course = await activeCourse();
  if (!course) return <NoCourse />;
  const items = submissions(course.id, mode);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Submissions</h1>
        <p className="text-muted">{course.name}</p>
      </div>
      <FilterLinks
        label="Filter by type"
        items={[
          { href: "/submissions", text: "All", active: mode === null },
          { href: "/submissions?mode=exam", text: "Exams", active: mode === "exam" },
          { href: "/submissions?mode=practice", text: "Practice", active: mode === "practice" },
        ]}
      />
      {items.length > 0 ? (
        <SubmissionTable course={course} items={items} />
      ) : (
        <p className="text-muted">
          Nothing submitted yet.{" "}
          <Link href="/" className="link">
            Start an exam or practice session
          </Link>
        </p>
      )}
    </div>
  );
}
