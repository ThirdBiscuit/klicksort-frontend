import Link from "next/link";
import type { ComponentProps } from "react";

const TEXT_LINK =
  "cursor-pointer rounded-md py-1 text-note leading-[1.3] font-semibold text-ink underline decoration-2 underline-offset-5 outline-offset-3 ring-focus hover:text-red phone:-my-[7px] phone:inline-flex phone:min-h-11 phone:items-center";

// Underlined words that do something or go somewhere
export function TextButton({ className = "", ...props }: ComponentProps<"button">) {
  return <button type="button" className={`${TEXT_LINK} ${className}`} {...props} />;
}

// Its padding comes on top of its height, so on phones it is a little higher than a button
export function TextLink({ className = "", ...props }: ComponentProps<typeof Link>) {
  return <Link className={`${TEXT_LINK} box-content ${className}`} {...props} />;
}

const BACK =
  "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg text-note font-medium text-soft outline-offset-3 ring-focus hover:text-ink";

// One step back, with an arrow
export function BackButton({ children, className = "", ...props }: ComponentProps<"button">) {
  return (
    <button type="button" className={`${BACK} ${className}`} {...props}>
      <BackArrow />
      {children}
    </button>
  );
}

export function BackLink({ children, className = "", ...props }: ComponentProps<typeof Link>) {
  return (
    <Link className={`${BACK} ${className}`} {...props}>
      <BackArrow />
      {children}
    </Link>
  );
}

function BackArrow() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-[18px]"
    >
      <path d="M12.5 4 6.5 10l6 6" />
    </svg>
  );
}
