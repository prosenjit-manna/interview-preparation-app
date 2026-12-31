import { Fragment, type ReactNode, type Ref } from "react";

/** Splits text at ``` code blocks. Odd entries are code. */
export const splitCode = (text: string) => text.split(/^```[^\n]*\n([\s\S]*?)\n?^```[ \t]*$/m);

/** Shows `code`. Everything else stays plain text. */
export function withCode(text: string): ReactNode {
  return text.split(/(`[^`]+`)/).map((part, i) =>
    i % 2 ? (
      <code key={i} className="rounded bg-code px-1 py-0.5 font-mono text-[0.9em] wrap-anywhere whitespace-pre-wrap">
        {part.slice(1, -1)}
      </code>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export function CodeBlock({ code }: { code: string }) {
  return (
    // Focusable, so long lines can be scrolled with the keyboard.
    <pre
      tabIndex={0}
      role="region"
      aria-label="Code"
      className="overflow-x-auto rounded-md border border-line bg-code p-4 font-mono text-sm leading-relaxed font-normal"
    >
      <code>{code}</code>
    </pre>
  );
}

/** A question: its first line is the heading, and any code or text below it follows. */
export function QuestionText({
  text,
  as: Heading,
  large = false,
  headingRef,
  id,
}: {
  text: string;
  as: "h1" | "h2" | "h3";
  large?: boolean;
  headingRef?: Ref<HTMLHeadingElement>;
  id?: string;
}) {
  const end = text.indexOf("\n\n");
  const title = end < 0 ? text : text.slice(0, end);
  const body = end < 0 ? "" : text.slice(end + 2);
  return (
    <div className="space-y-3">
      <Heading
        id={id}
        ref={headingRef}
        tabIndex={headingRef ? -1 : undefined}
        className={`leading-relaxed font-medium break-words outline-none ${large ? "text-lg" : ""}`}
      >
        {withCode(title)}
      </Heading>
      {splitCode(body).map((part, i) =>
        i % 2 ? (
          <CodeBlock key={i} code={part} />
        ) : (
          part.trim() && (
            <p key={i} className="leading-relaxed break-words whitespace-pre-line">
              {withCode(part.trim())}
            </p>
          )
        ),
      )}
    </div>
  );
}
