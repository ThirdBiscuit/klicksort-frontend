import type { ReactNode } from "react";

export function PartTitle({ children }: { children: ReactNode }) {
  return <h2 className="leading-[1.25] font-semibold">{children}</h2>;
}

// `live` is for texts that change while you look
export function PartHelp({ children, live = false }: { children: ReactNode; live?: boolean }) {
  return (
    <p
      role={live ? "status" : undefined}
      className="mt-1 mb-[1em] text-note leading-[1.38] wrap-anywhere text-pretty text-soft"
    >
      {children}
    </p>
  );
}
