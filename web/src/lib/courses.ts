/** A course as described by the header of its file in `questions/`. */
export type Course = {
  id: string;
  name: string;
  minutes: number;
  passPercent: number;
  /** Shown after the pass mark. Empty when there is nothing to add. */
  passNote: string;
  domains: Domain[];
};
export type Domain = { id: number; name: string; examCount: number };

export const PRACTICE_COUNTS = [10, 20, 40, 65];

/** Where a question stands, judged by its most recent answer. */
export type Progress = "wrong" | "new" | "right";

export const PROGRESS: { id: Progress; name: string }[] = [
  { id: "wrong", name: "Wrong" },
  { id: "new", name: "Not attempted" },
  { id: "right", name: "Right" },
];

export function toProgress(value: unknown): Progress | null {
  return PROGRESS.find((p) => p.id === value)?.id ?? null;
}

export function domainName(domains: Domain[], id: number): string {
  return domains.find((d) => d.id === id)?.name ?? "Other";
}

export function examTotal(course: Course): number {
  return course.domains.reduce((sum, d) => sum + d.examCount, 0);
}

export function attemptName(attempt: { mode: "exam" | "practice"; domain: number | null }, domains: Domain[]): string {
  if (attempt.mode === "exam") return "Exam";
  return `Practice, ${attempt.domain ? domainName(domains, attempt.domain) : "all domains"}`;
}
