import type { ReactNode } from "react";

export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="text-[56px] leading-none font-bold tracking-[-0.024em] text-balance phone:text-[44px]">
      {children}
    </h1>
  );
}
