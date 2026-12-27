import type { ComponentProps } from "react";

// A text field. The space above it is up to the page
export function Field({ className = "", ...props }: ComponentProps<"input">) {
  return (
    <input
      type="text"
      className={`block min-h-[58px] w-full rounded-2xl border-2 border-rim bg-bg px-[18px] text-body leading-[1.3] font-medium text-ink outline-offset-2 transition-[border-color] duration-140 ring-focus placeholder:text-faint placeholder:opacity-100 hover:border-ink ${className}`}
      {...props}
    />
  );
}
