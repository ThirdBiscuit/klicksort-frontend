import Link from "next/link";
import type { ComponentProps } from "react";

const BASE =
  "inline-flex items-center justify-center rounded-full leading-none font-semibold whitespace-nowrap cursor-pointer ring-focus";

const STYLES = {
  primary:
    "min-h-[58px] gap-3 bg-red px-7 text-body text-redink outline-offset-3 transition-[background-color,translate] duration-160 hover:bg-redhot focus-visible:outline-ink active:translate-y-px phone:min-h-[54px] phone:gap-[9px] phone:px-[18px]",
  primarySmall:
    "min-h-[46px] gap-2.5 bg-red px-5 text-note text-redink outline-offset-3 transition-[background-color,translate] duration-160 hover:bg-redhot focus-visible:outline-ink active:translate-y-px phone:min-h-11 phone:gap-[9px] phone:px-[18px]",
  outline:
    "min-h-[58px] gap-2.5 border-2 border-ink px-[26px] text-body text-ink outline-offset-3 transition-[background-color,color] duration-160 hover:bg-ink hover:text-bg phone:min-h-[54px] phone:px-3.5",
  outlineSmall:
    "min-h-[46px] gap-2.5 border-2 border-ink px-5 text-note text-ink outline-offset-3 transition-[background-color,color] duration-160 hover:bg-ink hover:text-bg phone:min-h-11 phone:px-3.5",
  quiet:
    "min-h-[46px] bg-quiet px-[18px] text-note text-ink outline-offset-2 transition-[background-color] duration-140 hover:bg-line",
};

type Props = { variant: keyof typeof STYLES };

export function Button({ variant, className = "", ...props }: Props & ComponentProps<"button">) {
  return <button type="button" className={`${BASE} ${STYLES[variant]} ${className}`} {...props} />;
}

export function ButtonLink({ variant, className = "", ...props }: Props & ComponentProps<typeof Link>) {
  return <Link className={`${BASE} ${STYLES[variant]} ${className}`} {...props} />;
}
