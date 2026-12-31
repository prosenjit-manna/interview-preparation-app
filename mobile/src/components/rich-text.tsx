import { Platform, ScrollView, Text, View } from "react-native";
import { useColors } from "@/lib/theme";
import { Txt } from "./ui";

const MONO = Platform.select({ ios: "Menlo", default: "monospace" });

/** Splits text at ``` code blocks. Odd entries are code. */
export const splitCode = (text: string) => text.split(/^```[^\n]*\n([\s\S]*?)\n?^```[ \t]*$/m);

/** The words without code marks, for screen readers. */
export const spoken = (text: string) => text.replaceAll("`", "");

/** Shows `code`. Everything else stays plain text. Use inside Txt. */
export function WithCode({ text }: { text: string }) {
  const colors = useColors();
  return text.split(/(`[^`]+`)/).map((part, i) =>
    i % 2 ? (
      <Text key={i} style={{ fontFamily: MONO, fontSize: 14, backgroundColor: colors.code }}>
        {part.slice(1, -1)}
      </Text>
    ) : (
      part
    ),
  );
}

export function CodeBlock({ code }: { code: string }) {
  const colors = useColors();
  return (
    <ScrollView
      horizontal
      style={{ flexGrow: 0, borderRadius: 8, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.code }}
      contentContainerStyle={{ padding: 12 }}
    >
      <Text style={{ fontFamily: MONO, fontSize: 13, lineHeight: 20, color: colors.ink }}>{code}</Text>
    </ScrollView>
  );
}

/** A question: its first line is the heading, and any code or text below it follows. */
export function QuestionText({ text, large = false }: { text: string; large?: boolean }) {
  const end = text.indexOf("\n\n");
  const title = end < 0 ? text : text.slice(0, end);
  const body = end < 0 ? "" : text.slice(end + 2);
  return (
    <View style={{ gap: 12 }}>
      <Txt
        kind="strong"
        accessibilityRole={large ? "header" : undefined}
        style={large && { fontSize: 18, lineHeight: 27 }}
      >
        <WithCode text={title} />
      </Txt>
      {splitCode(body).map((part, i) => {
        if (i % 2) return <CodeBlock key={i} code={part} />;
        if (!part.trim()) return null;
        return (
          <Txt key={i}>
            <WithCode text={part.trim()} />
          </Txt>
        );
      })}
    </View>
  );
}
