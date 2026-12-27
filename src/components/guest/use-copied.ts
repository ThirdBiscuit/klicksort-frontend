import { useState } from "react";
import { useLater } from "@/lib/hooks";

// For a button that says "Link copied" for a moment
export function useCopied() {
  const later = useLater();
  const [copied, setCopied] = useState(false);

  function copyLink() {
    setCopied(true);
    later(2600, () => setCopied(false));
  }

  return { copied, copyLink };
}
