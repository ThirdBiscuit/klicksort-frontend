"use client";

import { useTheme } from "@/lib/theme";

export const ICON_BUTTON =
  "size-[46px] flex-none cursor-pointer items-center justify-center rounded-full outline-offset-1 transition-[background-color] duration-140 ring-focus hover:bg-panel";

export function ThemeButton({ className = "flex" }: { className?: string }) {
  const theme = useTheme();
  return (
    <button
      type="button"
      aria-label={theme.label}
      onClick={theme.toggle}
      className={`${ICON_BUTTON} ${className}`}
    >
      <SunIcon />
      <MoonIcon />
    </button>
  );
}

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
      className="hidden size-5 dark:block"
    >
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5 dark:hidden"
    >
      <path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z" />
    </svg>
  );
}
