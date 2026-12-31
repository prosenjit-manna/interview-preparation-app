"use client";

import { useActionState, useId, useRef } from "react";
import { deleteAttempt } from "@/lib/actions";
import type { Mode } from "@/lib/exam";

/** A button that deletes an attempt for good, after a confirmation. `leaveTo` is for pages that show the attempt itself. */
export function DeleteAttempt({
  id,
  mode,
  submitted,
  label,
  leaveTo,
  plain = false,
}: {
  id: number;
  mode: Mode;
  submitted: boolean;
  /** Tells screen readers which attempt a button in a list belongs to. */
  label?: string;
  leaveTo?: "/" | "/submissions";
  /** Shows the button as a text link, for tables. */
  plain?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  const [state, action, pending] = useActionState(deleteAttempt, null);
  const what = mode === "exam" ? "exam" : "practice session";
  const verb = submitted ? "Delete" : "Discard";

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={label && `${verb} ${label}`}
        className={plain ? "min-h-11 px-2 text-bad underline underline-offset-2" : "btn text-bad"}
      >
        {verb}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={title}
        className="card m-auto w-[min(26rem,calc(100vw-2rem))] p-6 text-left whitespace-normal text-ink backdrop:bg-black/50"
      >
        <h2 id={title} className="text-xl font-semibold">
          {verb} this {what}?
        </h2>
        <p className="mt-3">
          {submitted
            ? "Its score and answers will be removed from your submissions and history."
            : "Your answers so far will be deleted, and it will not appear in your results."}{" "}
          Its questions go back to how you answered them before, or to not attempted. You cannot undo this.
        </p>
        <form action={action} className="mt-6 flex flex-wrap items-center justify-end gap-3">
          {state?.error && (
            <p role="alert" className="w-full text-bad">
              {state.error}
            </p>
          )}
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="leaveTo" value={leaveTo ?? ""} />
          <button type="button" className="btn" onClick={() => dialog.current?.close()} disabled={pending}>
            Keep it
          </button>
          <button className="btn border-bad font-semibold text-bad" disabled={pending}>
            {pending ? "Deleting…" : `${verb} ${what}`}
          </button>
        </form>
      </dialog>
    </>
  );
}
