import "server-only";
import { cookies } from "next/headers";
import type { Course } from "./courses.ts";
import { listCourses } from "./queries.ts";

export const COURSE_COOKIE = "course";

/** The chosen course, or the first one if none is chosen yet. Null only before the first seed. */
export async function activeCourse(): Promise<Course | null> {
  const chosen = (await cookies()).get(COURSE_COOKIE)?.value;
  const courses = listCourses();
  return courses.find((c) => c.id === chosen) ?? courses[0] ?? null;
}
