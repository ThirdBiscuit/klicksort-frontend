import type { ReactNode } from "react";

export function Title({ small = false, children }: { small?: boolean; children: ReactNode }) {
  return (
    <h1
      className={`text-[72px] leading-[0.95] font-bold tracking-[-0.024em] text-balance ${small ? "tab:text-[44px]" : "tab:text-[52px]"}`}
    >
      {children}
    </h1>
  );
}
