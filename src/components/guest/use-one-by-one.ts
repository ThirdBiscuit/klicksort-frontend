import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/hooks";

// Shows the values one by one and stays on the last. The first comes after `delay`
// milliseconds, the others every `gap`. Keep the list outside the component
export function useOneByOne<T>(start: T, values: T[], delay: number, gap: number) {
  const [value, setValue] = useState(start);
  const still = useReducedMotion();

  useEffect(() => {
    if (still) return;
    const timers = values.map((next, i) => setTimeout(() => setValue(next), delay + i * gap));
    return () => timers.forEach(clearTimeout);
  }, [still, values, delay, gap]);

  return value;
}
