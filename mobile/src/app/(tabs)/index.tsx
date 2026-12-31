import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, View } from "react-native";
import { SubmissionRow } from "@/components/submission-list";
import { Button, Card, Choices, TabScreen, Txt } from "@/components/ui";
import { PRACTICE_COUNTS, attemptName, examTotal, type Progress } from "@/lib/courses";
import { confirmDelete } from "@/lib/confirm-delete";
import { ExamError, questionProgress, remainingMs, startExam, startPractice } from "@/lib/exam";
import { formatDateTime, formatDuration } from "@/lib/format";
import { activeCourse, chooseCourse, courseOf, listCourses, openAttempts, submissions } from "@/lib/queries";
import { useFocusData } from "@/lib/use-focus-data";

function read() {
  const course = activeCourse();
  const progress = questionProgress(course.id, null);
  return {
    course,
    courses: listCourses(),
    wrong: progress.filter((q) => q.progress === "wrong").length,
    unseen: progress.filter((q) => q.progress === "new").length,
    open: openAttempts().map((a) => ({ ...a, own: courseOf(a), left: remainingMs(a) })),
    latest: submissions(course.id, null, 5),
  };
}

export default function Home() {
  const router = useRouter();
  const [{ course, courses, wrong, unseen, open, latest }, refresh] = useFocusData(read);
  const [domain, setDomain] = useState<number | null>(null);
  const [count, setCount] = useState(PRACTICE_COUNTS[0]);
  const [only, setOnly] = useState<Progress | null>(null);

  function switchCourse(id: string) {
    chooseCourse(id);
    setDomain(null); // domains differ between courses
    refresh();
  }

  function start(create: () => number) {
    try {
      router.push(`/attempts/${create()}`);
    } catch (error) {
      if (!(error instanceof ExamError)) throw error;
      Alert.alert("Nothing to practise", error.message);
    }
  }

  return (
    <TabScreen title="BeReady App">
      {courses.length > 1 ? (
        <Choices
          label="Course"
          value={course.id}
          onChange={switchCourse}
          items={courses.map((c) => ({ value: c.id, text: c.name }))}
        />
      ) : (
        <Txt color="muted">{course.name}</Txt>
      )}

      {wrong + unseen > 0 ? (
        <View style={{ gap: 8 }}>
          <Txt>New sessions favour questions you last got wrong or have not attempted.</Txt>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            <Button
              label={`Wrong (${wrong})`}
              onPress={() => router.navigate({ pathname: "/questions", params: { progress: "wrong" } })}
            />
            <Button
              label={`Not attempted (${unseen})`}
              onPress={() => router.navigate({ pathname: "/questions", params: { progress: "new" } })}
            />
          </View>
        </View>
      ) : (
        <Txt>Your latest answer to every question is right, so new sessions pick from all of them.</Txt>
      )}

      {open.length > 0 && (
        <View style={{ gap: 12 }}>
          <Txt kind="heading">In progress</Txt>
          {open.map((a) => (
            <Card key={a.id}>
              <View>
                <Txt kind="strong">
                  {a.own.name}: {attemptName(a, a.own.domains)}
                </Txt>
                <Txt kind="small" color="muted">
                  Started {formatDateTime(a.started_at)}, {a.answered} of {a.total} answered
                  {a.left !== null && `, ${formatDuration(a.left)} left`}
                </Txt>
              </View>
              <View style={{ flexDirection: "row", gap: 8 }}>
                <Button label="Discard" color="bad" onPress={() => confirmDelete(a, refresh)} style={{ flex: 1 }} />
                <Button label="Resume" onPress={() => router.push(`/attempts/${a.id}`)} style={{ flex: 1 }} />
              </View>
            </Card>
          ))}
        </View>
      )}

      <Card>
        <Txt kind="heading">Exam</Txt>
        <Txt>
          {examTotal(course)} random questions in {course.minutes} minutes. You see the answers after you submit. The clock keeps
          running if you leave the app.
        </Txt>
        <View>
          {course.domains.map((d) => (
            <View key={d.id} style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}>
              <Txt kind="small" color="muted" style={{ flex: 1 }}>
                {d.name}
              </Txt>
              <Txt kind="small" color="muted">
                {d.examCount}
              </Txt>
            </View>
          ))}
        </View>
        <Button primary label="Start exam" onPress={() => start(() => startExam(course))} />
      </Card>

      <Card style={{ gap: 16 }}>
        <Txt kind="heading">Practice</Txt>
        <Txt>No time limit. You see the answer, and an explanation if there is one, after each question.</Txt>
        <Choices
          label="Domain"
          value={domain}
          onChange={setDomain}
          items={[{ value: null, text: "All domains" }, ...course.domains.map((d) => ({ value: d.id, text: d.name }))]}
        />
        <Choices
          label="Number of questions"
          value={count}
          onChange={setCount}
          items={PRACTICE_COUNTS.map((n) => ({ value: n, text: String(n) }))}
        />
        <Choices
          label="Question type"
          value={only}
          onChange={setOnly}
          items={[
            { value: null, text: "Mixed, wrong and not attempted first" },
            { value: "wrong", text: "Only wrong" },
            { value: "new", text: "Only not attempted" },
          ]}
        />
        <Button label="Start practice" onPress={() => start(() => startPractice(course, domain, count, only))} />
      </Card>

      <View style={{ gap: 12 }}>
        <Txt kind="heading">Latest results</Txt>
        {latest.length === 0 && (
          <Txt color="muted">Your scores will show here once you submit an exam or finish a practice session.</Txt>
        )}
        {latest.map((item) => (
          <SubmissionRow key={item.id} course={course} item={item} onDeleted={refresh} />
        ))}
        <Txt kind="small" color="muted">
          The pass mark here is {course.passPercent}% correct. {course.passNote}
        </Txt>
      </View>
    </TabScreen>
  );
}
