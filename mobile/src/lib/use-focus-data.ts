import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

/** Reads from the database now, each time the screen comes back into view, and when `refresh` is called. */
export function useFocusData<T>(read: () => T): [data: T, refresh: () => void] {
  const [data, setData] = useState(read);
  const refresh = useCallback(() => setData(read()), [read]);
  useFocusEffect(refresh);
  return [data, refresh];
}
