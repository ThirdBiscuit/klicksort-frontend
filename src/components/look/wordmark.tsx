import { Logo } from "@/components/ui/logo";

export function Wordmark() {
  return (
    <div className="flex flex-wrap items-start justify-between gap-x-[60px] gap-y-10 px-[72px] pt-[72px] phone:px-[18px] phone:pt-10 phone:gap-y-8">
      <div>
        <h1>
          <span role="img" aria-label="KlickSort">
            <Logo className="text-[min(172px,20cqw)] leading-[0.9]! tracking-[-0.03em]!" />
          </span>
        </h1>
        <p className="mt-[30px] max-w-[48ch] leading-[1.4] text-pretty text-soft phone:mt-5">
          The o is the face you pull when you spot yourself in a photo. Plugboard has worn it for
          years.
        </p>
      </div>
      <div className="flex items-end gap-[22px] pt-1.5">
        <FaceIcon
          label="App icon"
          className="size-[172px] rounded-[40px] phone:size-[140px] phone:rounded-[33px]"
        />
        <FaceIcon label="Small icon" className="size-16 rounded-full" />
        <FaceIcon label="Browser tab icon" className="size-7 rounded-full" />
      </div>
    </div>
  );
}

// The o on its own. Its red stays the same in the dark
function FaceIcon({ label, className }: { label: string; className: string }) {
  return (
    <svg
      viewBox="0 0 30 30"
      role="img"
      aria-label={label}
      className={`bg-[#d63f26] text-white ${className}`}
    >
      <rect x="7.7" y="8" width="4.8" height="5.9" rx="2.4" fill="currentColor" />
      <rect x="17.5" y="8" width="4.8" height="5.9" rx="2.4" fill="currentColor" />
      <circle cx="15" cy="20.6" r="3.4" fill="currentColor" />
    </svg>
  );
}
