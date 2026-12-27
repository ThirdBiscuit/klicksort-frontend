import type { ReactNode } from "react";
import { Dock } from "./screen-parts";

type Props = { className?: string; children: ReactNode };

// On laptops the words and the buttons stand next to a picture. On smaller screens these
// parts are one column, in the order you put them in. The classNames are for that column
export function Halves({ children }: Props) {
  return (
    <div className="mx-auto grid w-[min(1240px,100%-64px)] flex-1 grid-cols-2 content-center gap-x-[60px] pb-10 tab:flex tab:w-full tab:flex-col tab:pb-0">
      {children}
    </div>
  );
}

export function Words({ className, ...props }: Props & { role?: string }) {
  return (
    <div
      className={`col-start-1 row-start-1 max-w-[560px] self-end tab:max-w-none tab:self-stretch tab:px-5 ${className}`}
      {...props}
    />
  );
}

export function Picture({ className = "tab:flex-1 tab:py-2.5", children }: Props) {
  return (
    <div
      className={`col-start-2 row-span-2 row-start-1 flex items-center justify-center ${className}`}
    >
      {children}
    </div>
  );
}

export function Buttons({ className = "tab:pt-4 tab:pb-[18px]", children }: Props) {
  return (
    <Dock
      className={`col-start-1 row-start-2 w-full max-w-[400px] pt-8 tab:max-w-none ${className}`}
    >
      {children}
    </Dock>
  );
}
