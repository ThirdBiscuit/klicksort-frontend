import { usePageWidth, usePhone, useTab } from "@/lib/hooks";

// How wide the column with the photos is. The same sums as in the classes of
// `wrap` and of the two columns
export function useColumnWidth() {
  const page = usePageWidth();
  const tab = useTab();
  const phone = usePhone();
  if (phone) return page - 36;
  if (tab) return page - 64;
  return Math.min(1240, page - 64) - 336 - 56;
}
