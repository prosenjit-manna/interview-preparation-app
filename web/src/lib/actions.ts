"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { RedirectType, redirect } from "next/navigation";
import { COURSE_COOKIE } from "./active-course.ts";
import { PRACTICE_COUNTS, toProgress } from "./courses.ts";
import * as exam from "./exam.ts";
import type { ActionResult, Reveal } from "./exam.ts";
import { listCourses } from "./queries.ts";

/** Turns expected problems into messages the page can show. */
function attempt<T extends object>(work: () => T): ActionResult<T> {
  try {
    return { ok: true, ...work() };
  } catch (error) {
    if (error instanceof exam.ExamError) {
      return { ok: false, error: error.message, closed: error instanceof exam.ClosedError };
    }
    throw error;
  }
}

export type StartState = { error: string } | null;

/** The course comes from the form, so a start always matches the page it was pressed on. */
const chosenCourse = (form: FormData) => listCourses().find((c) => c.id === form.get("course"));
const NO_COURSE = "This course is no longer available. Reload the page and choose another.";

/** Switches course and opens a page for it. Only the main pages make sense in another course. */
export async function chooseCourse(id: string, from: string) {
  if (listCourses().some((c) => c.id === id)) {
    (await cookies()).set(COURSE_COOKIE, id, { maxAge: 60 * 60 * 24 * 365, httpOnly: true, sameSite: "lax" });
  }
  redirect(["/submissions", "/history", "/questions"].includes(from) ? from : "/");
}

export async function startExam(_previous: StartState, form: FormData): Promise<StartState> {
  const course = chosenCourse(form);
  if (!course) return { error: NO_COURSE };
  const result = attempt(() => ({ id: exam.startExam(course) }));
  if (!result.ok) return { error: result.error };
  redirect(`/attempts/${result.id}`);
}

export async function startPractice(_previous: StartState, form: FormData): Promise<StartState> {
  const course = chosenCourse(form);
  if (!course) return { error: NO_COURSE };
  const domain = Number(form.get("domain"));
  const count = Number(form.get("count"));
  if ((domain !== 0 && !course.domains.some((d) => d.id === domain)) || !PRACTICE_COUNTS.includes(count)) {
    return { error: "Choose a domain and a number of questions." };
  }
  const result = attempt(() => ({
    id: exam.startPractice(course, domain || null, count, toProgress(form.get("only"))),
  }));
  if (!result.ok) return { error: result.error };
  redirect(`/attempts/${result.id}`);
}

export async function saveAnswer(id: number, position: number, selected: string): Promise<ActionResult> {
  return attempt(() => {
    exam.saveAnswer(Number(id), Number(position), String(selected));
    return {};
  });
}

export async function checkAnswer(
  id: number,
  position: number,
  selected: string,
): Promise<ActionResult<{ reveal: Reveal }>> {
  return attempt(() => ({ reveal: exam.checkAnswer(Number(id), Number(position), String(selected)) }));
}

export async function setFlag(id: number, position: number, flagged: boolean): Promise<ActionResult> {
  return attempt(() => {
    exam.setFlag(Number(id), Number(position), flagged === true);
    return {};
  });
}

export async function submitAttempt(id: number): Promise<ActionResult> {
  return attempt(() => {
    exam.submitAttempt(Number(id));
    return {};
  });
}

export async function deleteAttempt(_previous: StartState, form: FormData): Promise<StartState> {
  const id = Number(form.get("id"));
  if (!Number.isSafeInteger(id) || id < 1) return { error: "This attempt could not be found. Reload the page." };
  exam.deleteAttempt(id);
  // Scores and progress show on most pages, so none of them may be reused.
  revalidatePath("/", "layout");
  const leaveTo = form.get("leaveTo");
  // Replaces the page of the deleted attempt, so Back does not lead to it.
  if (leaveTo === "/" || leaveTo === "/submissions") redirect(leaveTo, RedirectType.replace);
  return null;
}
