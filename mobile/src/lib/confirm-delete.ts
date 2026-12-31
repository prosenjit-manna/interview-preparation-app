import { Alert } from "react-native";
import { deleteAttempt, type Attempt } from "./exam";

/** Asks first, then deletes the attempt for good and calls `onDeleted`. */
export function confirmDelete({ id, mode, status }: Pick<Attempt, "id" | "mode" | "status">, onDeleted: () => void) {
  const what = mode === "exam" ? "exam" : "practice session";
  const submitted = status === "submitted";
  const verb = submitted ? "Delete" : "Discard";
  Alert.alert(
    `${verb} this ${what}?`,
    `${
      submitted
        ? "Its score and answers will be removed from your submissions and history."
        : "Your answers so far will be deleted, and it will not appear in your results."
    } Its questions go back to how you answered them before, or to not attempted. You cannot undo this.`,
    [
      { text: "Keep it", style: "cancel" },
      {
        text: verb,
        style: "destructive",
        onPress: () => {
          deleteAttempt(id);
          onDeleted();
        },
      },
    ],
  );
}
