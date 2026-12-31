import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { AttemptRunner } from "@/components/attempt-runner";
import { getAttempt, liveQuestions, remainingMs } from "@/lib/exam";
import { courseOf } from "@/lib/queries";

export const metadata: Metadata = { title: "Questions in progress" };

export default async function AttemptPage({ params }: PageProps<"/attempts/[id]">) {
  await connection();
  const { id } = await params;
  const attempt = /^\d+$/.test(id) ? getAttempt(Number(id)) : undefined;
  if (!attempt) notFound();
  if (attempt.status === "submitted") redirect(`/attempts/${attempt.id}/result`);
  return (
    <AttemptRunner
      key={attempt.id}
      id={attempt.id}
      course={courseOf(attempt)}
      mode={attempt.mode}
      initialQuestions={liveQuestions(attempt)}
      initialRemaining={remainingMs(attempt)}
    />
  );
}
