"use client";

import { usePathname } from "next/navigation";
import { useTransition } from "react";
import { chooseCourse } from "@/lib/actions";

/** Hidden inside an attempt, which always belongs to its own course. */
export function CourseSwitcher({ courses, active }: { courses: { id: string; name: string }[]; active: string }) {
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  if (courses.length < 2 || pathname.startsWith("/attempts/")) return null;
  return (
    <label className="flex items-center gap-2">
      <span className="text-sm text-muted">Course</span>
      <select
        key={active}
        className="field w-auto max-w-60"
        defaultValue={active}
        disabled={pending}
        onChange={(event) => {
          const id = event.target.value;
          startTransition(() => chooseCourse(id, pathname));
        }}
      >
        {courses.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
    </label>
  );
}
