import { useSyncExternalStore } from "react";
import { usePhone, useTab } from "@/lib/hooks";
import { photoRows } from "@/lib/photo-rows";
import type { PhotoId } from "@/lib/photos";

function onResize(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

// The page's width without the scrollbar. The save sheet hides the scrollbar, and only
// the body keeps its width then, so the photos behind the sheet don't move
const useBodyWidth = () =>
  useSyncExternalStore(onResize, () => document.body.clientWidth, () => 1440);

// The rows of the list. On smaller screens the first photo has a row of its own
export function useRows(photos: PhotoId[]) {
  const page = useBodyWidth();
  const tab = useTab();
  const phone = usePhone();
  if (!tab) return photoRows(photos, Math.min(1240, page - 64), 330, 10);

  const width = page - 16;
  const [gap, goal] = phone ? [6, 190] : [10, 270];
  return [
    ...photoRows(photos.slice(0, 1), width, Infinity, gap),
    ...photoRows(photos.slice(1), width, goal, gap),
  ];
}
