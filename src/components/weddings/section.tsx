import type { ComponentProps } from "react";

// The building blocks of the sections on this page

export function Section({ className = "", ...props }: ComponentProps<"section">) {
  return (
    <section
      className={`wrap pt-[140px] phone:scroll-mt-10 phone:pt-[54px] ${className}`}
      {...props}
    />
  );
}

export function SectionTitle({ className = "", ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={`text-h2 leading-[0.96] font-bold tracking-[-0.022em] text-balance phone:leading-[0.98] ${className}`}
      {...props}
    />
  );
}

// For two parts next to each other
export function SmallTitle(props: ComponentProps<"h2">) {
  return (
    <h2
      className="text-[44px] leading-none font-bold tracking-[-0.02em] text-balance phone:text-[36px]"
      {...props}
    />
  );
}

export function Paragraph({ className = "", ...props }: ComponentProps<"p">) {
  return <p className={`leading-[1.45] text-pretty text-soft ${className}`} {...props} />;
}
