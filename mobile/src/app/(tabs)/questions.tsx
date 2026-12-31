import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { memo, useCallback, useState } from "react";
import { FlatList, Pressable, TextInput, View } from "react-native";
import { AnswerOptions } from "@/components/answer-options";
import { Explanation } from "@/components/explanation";
import { QuestionText, WithCode } from "@/components/rich-text";
import { Card, Choices, TabTitle, Txt, useTabStyles } from "@/components/ui";
import { PROGRESS, domainName, toProgress, type Course, type Progress } from "@/lib/courses";
import { activeCourse, countQuestions, listQuestions, type BankQuestion } from "@/lib/queries";
import { useColors } from "@/lib/theme";
import { useFocusData } from "@/lib/use-focus-data";

const STATUS = {
  wrong: { text: "✗ Last answer wrong", color: "bad" },
  right: { text: "✓ Last answer right", color: "good" },
  new: { text: "Not attempted", color: "muted" },
} as const;

const QuestionCard = memo(function QuestionCard({
  question: q,
  course,
  open,
  onToggle,
}: {
  question: BankQuestion;
  course: Course;
  open: boolean;
  onToggle: (id: number) => void;
}) {
  return (
    <Card>
      <View>
        <Txt kind="small" color="muted">
          No. {q.number}, {domainName(course.domains, q.domain)}
        </Txt>
        <Txt kind="small" color={STATUS[q.progress].color}>
          {STATUS[q.progress].text}
        </Txt>
      </View>
      <QuestionText text={q.text} />
      {open ? (
        <AnswerOptions options={q.options} correct={q.correct} />
      ) : (
        <View style={{ gap: 6 }}>
          {q.options.map((o) => (
            <View key={o.letter} style={{ flexDirection: "row", gap: 12 }}>
              <Txt kind="strong">{o.letter}</Txt>
              <Txt style={{ flex: 1 }}>
                <WithCode text={o.text} />
              </Txt>
            </View>
          ))}
        </View>
      )}
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={() => onToggle(q.id)}
        style={{ minHeight: 44, justifyContent: "center", alignSelf: "flex-start" }}
      >
        <Txt kind="strong" color="accent">
          {open ? "Hide answer" : "Show answer"}
        </Txt>
      </Pressable>
      {open && (
        <>
          <Explanation notes={q.notes} explanation={q.explanation} />
          <Txt kind="small" color="muted">
            Source: {q.sources}
          </Txt>
        </>
      )}
    </Card>
  );
});

export default function Questions() {
  const [course] = useFocusData(activeCourse);
  // The key clears the search and domain when the course changes.
  return <QuestionList key={course.id} course={course} />;
}

function QuestionList({ course }: { course: Course }) {
  const colors = useColors();
  const styles = useTabStyles();
  const router = useRouter();
  const params = useLocalSearchParams<{ progress?: string }>();
  const [search, setSearch] = useState("");
  const [domain, setDomain] = useState<number | null>(null);
  const progress = toProgress(params.progress);
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set());
  const [result, setResult] = useState<{ total: number; items: BankQuestion[] }>({ total: 0, items: [] });

  // Runs when a filter changes and when the tab is opened again after answering questions.
  useFocusEffect(
    useCallback(() => {
      const filters = { course: course.id, search, domain, progress };
      setResult({ total: countQuestions(filters), items: listQuestions(filters) });
    }, [course.id, search, domain, progress]),
  );

  const loadMore = () => {
    if (result.items.length === 0 || result.items.length >= result.total) return;
    const more = listQuestions(
      { course: course.id, search, domain, progress },
      result.items[result.items.length - 1].number,
    );
    setResult({ total: result.total, items: [...result.items, ...more] });
  };

  const toggle = useCallback((id: number) => {
    setOpen((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }, []);

  return (
    <FlatList
      style={styles.list}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[styles.content, { gap: 12 }]}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      data={result.items}
      extraData={open}
      keyExtractor={(q) => String(q.id)}
      renderItem={({ item }) => (
        <QuestionCard question={item} course={course} open={open.has(item.id)} onToggle={toggle} />
      )}
      onEndReached={loadMore}
      onEndReachedThreshold={1}
      ListHeaderComponent={
        <View style={{ gap: 16, marginBottom: 4 }}>
          <TabTitle title="Questions" subtitle={course.name} />
          <TextInput
            accessibilityLabel="Search questions and options"
            placeholder="Search questions and options"
            placeholderTextColor={colors.muted}
            value={search}
            onChangeText={setSearch}
            autoCorrect={false}
            autoCapitalize="none"
            clearButtonMode="while-editing"
            returnKeyType="search"
            style={{
              minHeight: 48,
              paddingHorizontal: 12,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: colors.line,
              backgroundColor: colors.card,
              color: colors.ink,
              fontSize: 16,
            }}
          />
          <Choices
            label="Domain"
            value={domain}
            onChange={setDomain}
            items={[{ value: null, text: "All" }, ...course.domains.map((d) => ({ value: d.id, text: d.name }))]}
          />
          <Choices<Progress | null>
            label="Your answer"
            value={progress}
            onChange={(next) => router.setParams({ progress: next ?? undefined })}
            items={[{ value: null, text: "Any" }, ...PROGRESS.map((p) => ({ value: p.id, text: p.name }))]}
          />
          <Txt color="muted" accessibilityLiveRegion="polite">
            {result.total === 0
              ? "No questions match. Try a shorter search or change the filters."
              : `${result.total} ${result.total === 1 ? "question" : "questions"}`}
          </Txt>
        </View>
      }
    />
  );
}
