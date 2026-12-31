import { useRouter } from "expo-router";
import { Pressable } from "react-native";
import { attemptName, type Course } from "@/lib/courses";
import { isPass, percent } from "@/lib/exam";
import { formatDateTime, formatDuration } from "@/lib/format";
import type { Submitted } from "@/lib/queries";
import { useColors } from "@/lib/theme";
import { Txt } from "./ui";

export function PassLabel({ correct, total, passPercent }: { correct: number; total: number; passPercent: number }) {
  const pass = isPass(correct, total, passPercent);
  return (
    <Txt kind="strong" color={pass ? "good" : "bad"}>
      {pass ? "✓ Pass" : "✗ Fail"}
    </Txt>
  );
}

export function SubmissionRow({ course, item }: { course: Course; item: Submitted }) {
  const router = useRouter();
  const colors = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityHint="Opens the result"
      onPress={() => router.push(`/attempts/${item.id}/result`)}
      style={({ pressed }) => ({
        padding: 16,
        gap: 2,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.line,
        backgroundColor: colors.card,
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <Txt kind="strong">{attemptName(item, course.domains)}</Txt>
      <Txt>
        {percent(item.score, item.total)}% ({item.score} of {item.total})
        {item.mode === "exam" && (
          <>
            {"  "}
            <PassLabel correct={item.score} total={item.total} passPercent={course.passPercent} />
          </>
        )}
      </Txt>
      <Txt kind="small" color="muted">
        {formatDateTime(item.submitted_at)}, {formatDuration(item.submitted_at - item.started_at)} used
      </Txt>
    </Pressable>
  );
}
