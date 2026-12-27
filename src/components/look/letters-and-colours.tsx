import type { ReactNode } from "react";

export function LettersAndColours() {
  return (
    <div className="grid grid-cols-[1fr_1fr] items-end gap-16 px-[72px] pt-[90px] pb-[84px] max-[960px]:grid-cols-1 phone:gap-11 phone:px-[18px] phone:pt-[60px] phone:pb-[60px]">
      <div>
        <p className="text-[min(104px,20cqw)] leading-[0.92] font-bold tracking-[-0.024em]">
          Gabarito, bold and round
        </p>
        <p className="mt-6 max-w-[46ch] leading-[1.45]">
          Gabarito at normal weight for everything you read, Mukta for <span lang="hi">हिन्दी</span>.
          Numbers line up: 3,840 photos, ₹1,299, 212 guests.
        </p>
      </div>

      <div>
        <ColourBar>
          <span className="flex-5 bg-white" />
          <span className="flex-[2.4] bg-night" />
          <span className="flex-1 bg-[#d63f26]" />
        </ColourBar>
        <ColourBar className="mt-3.5">
          <div data-theme="dark" className="flex w-full">
            <span className="flex-5 bg-bg" />
            <span className="flex-[2.4] bg-ink" />
            <span className="flex-1 bg-red" />
          </div>
        </ColourBar>
        <p className="mt-[18px] leading-[1.4] text-pretty text-soft">
          Light and dark: one page colour, one text colour, one red. All the other colour comes from
          the guests and their photos.
        </p>
      </div>
    </div>
  );
}

// The page, the text and the red, about as much of each as on a real page
function ColourBar({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={`flex h-24 overflow-hidden rounded-[20px] shadow-[0_0_0_1px_var(--line)] ${className}`}
    >
      {children}
    </div>
  );
}
