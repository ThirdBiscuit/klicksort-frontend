import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

function useMedia(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}

// The same breakpoints as in globals.css. Use the CSS variants where you can:
// these are false until the page has loaded
export const useLap = () => useMedia("(width <= 1280px)");
export const useTab = () => useMedia("(width <= 1080px)");
export const usePhone = () => useMedia("(width <= 720px)");
export const useReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)");

function onResize(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

// The page's width in pixels, without the scrollbar. The breakpoints count the scrollbar,
// so ask useTab or usePhone which layout it is, not this
export const usePageWidth = () =>
  useSyncExternalStore(onResize, () => document.documentElement.clientWidth, () => 1440);

// Runs `onSeen` once, when at least `threshold` of the element is on screen
export function useSeen<T extends Element>(threshold: number, onSeen: () => void) {
  const ref = useRef<T>(null);
  const run = useRef(onSeen);
  useEffect(() => {
    run.current = onSeen;
  });
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        run.current();
      },
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);
  return ref;
}

// setTimeout that is cleared when the component goes away
export function useLater() {
  const [timers] = useState(() => new Set<ReturnType<typeof setTimeout>>());
  useEffect(() => () => timers.forEach(clearTimeout), [timers]);
  return useCallback(
    (ms: number, run: () => void) => {
      const timer = setTimeout(() => {
        timers.delete(timer);
        run();
      }, ms);
      timers.add(timer);
      return timer;
    },
    [timers],
  );
}
