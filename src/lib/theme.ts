import { useSyncExternalStore } from "react";

const CHANGED = "themechange";

const isDark = () => document.documentElement.dataset.theme === "dark";

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  return () => window.removeEventListener(CHANGED, onChange);
}

export function useTheme() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  const toggle = () => {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Private mode: the choice just isn't remembered
    }
    window.dispatchEvent(new Event(CHANGED));
  };
  return { dark, toggle, label: dark ? "Switch to light" : "Switch to dark" };
}
