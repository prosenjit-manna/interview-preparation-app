import { Linking, View } from "react-native";
import { useColors } from "@/lib/theme";
import { CodeBlock, WithCode, splitCode } from "./rich-text";
import { Txt } from "./ui";

/** Shows `code`, bold text, <url> links and bare links. Everything else stays plain text. */
function Line({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|<https?:[^>\s]+>|https?:[^\s<>]+)/);
  return (
    <Txt>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.length > 4) {
          return (
            <Txt key={i} kind="strong">
              <WithCode text={part.slice(2, -2)} />
            </Txt>
          );
        }
        if (/^<?https?:/.test(part)) {
          const url = part.replace(/^<|>$/g, "");
          return (
            <Txt
              key={i}
              color="accent"
              accessibilityRole="link"
              style={{ textDecorationLine: "underline" }}
              onPress={() => void Linking.openURL(url).catch(() => {})}
            >
              {url}
            </Txt>
          );
        }
        return part.startsWith("`") ? <WithCode key={i} text={part} /> : part.replace(/<br\s*\/?>/g, " ");
      })}
    </Txt>
  );
}

export function Explanation({ notes, explanation }: { notes: string[]; explanation: string }) {
  const colors = useColors();
  if (notes.length === 0 && !explanation) return null;
  return (
    <View style={{ gap: 8 }}>
      {notes.map((note) => (
        <View key={note} style={{ backgroundColor: colors.flagSoft, borderRadius: 8, padding: 12 }}>
          <Line text={note} />
        </View>
      ))}
      {splitCode(explanation).map((part, i) =>
        i % 2 ? <CodeBlock key={i} code={part} /> : <Lines key={i} text={part} />,
      )}
    </View>
  );
}

function Lines({ text }: { text: string }) {
  return (
    <>
      {text
        .split("\n")
        .filter((line) => line.trim())
        .map((line, i) => {
          const bullet = line.match(/^(\s*)[-*] (.*)$/);
          if (!bullet) return <Line key={i} text={line} />;
          return (
            <View key={i} style={{ flexDirection: "row", gap: 8, marginLeft: bullet[1] ? 16 : 0 }}>
              <Txt>•</Txt>
              <View style={{ flex: 1 }}>
                <Line text={bullet[2]} />
              </View>
            </View>
          );
        })}
    </>
  );
}
