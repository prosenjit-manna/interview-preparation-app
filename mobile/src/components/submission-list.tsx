import { useRouter } from "expo-router";
import { Pressable, View } from "react-native";
import { confirmDelete } from "@/lib/confirm-delete";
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

export function SubmissionRow({
  course,
  item,
  onDeleted,
}: {
  course: Course;
  item: Submitted;
  onDeleted: () => void;
}) {
  const router = useRouter();
  const colors = useColors();
  const when = formatDateTime(item.submitted_at);
  return (
    // Two buttons side by side, because a screen reader cannot reach a button inside another one.
    <View
      style={{
        flexDirection: "row",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.line,
        backgroundColor: colors.card,
      }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityHint="Opens the result"
        onPress={() => router.push(`/attempts/${item.id}/result`)}
        style={({ pressed }) => ({ flex: 1, padding: 16, gap: 2, opacity: pressed ? 0.7 : 1 })}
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
          {when}, {formatDuration(item.submitted_at - item.started_at)} used
        </Txt>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Delete ${attemptName(item, course.domains)}, ${when}`}
        onPress={() => confirmDelete(item, onDeleted)}
        style={({ pressed }) => ({ justifyContent: "center", paddingHorizontal: 16, opacity: pressed ? 0.7 : 1 })}
      >
        <Txt kind="small" color="bad" style={{ fontWeight: "600" }}>
          Delete
        </Txt>
      </Pressable>
    </View>
  );
}
