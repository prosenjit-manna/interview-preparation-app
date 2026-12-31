"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CourseSwitcher } from "./course-switcher";

const LINKS = [
  { href: "/submissions", label: "Submissions" },
  { href: "/history", label: "History" },
  { href: "/questions", label: "Questions" },
];

export function Nav({ courses, active: course }: { courses: { id: string; name: string }[]; active: string }) {
  const pathname = usePathname();
  return (
    <header className="border-b border-line bg-card">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-3"
      >
        <Link href="/" className="py-1 font-semibold">
          Exam practice
        </Link>
        <div className="mr-auto">
          <CourseSwitcher courses={courses} active={course} />
        </div>
        {LINKS.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`py-1 ${active ? "font-medium underline decoration-2 underline-offset-8" : "text-muted hover:text-ink"}`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
