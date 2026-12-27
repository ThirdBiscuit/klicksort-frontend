import type { ReactNode } from "react";
import { EyeBadge } from "./eyes";

type Props = { name: string; help: ReactNode; chosen: boolean; onChoose: () => void };

// One of a few to pick from. Put them in an element with role="radiogroup"
export function ChoiceCard({ name, help, chosen, onChoose }: Props) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={chosen}
      onClick={onChoose}
      className={`flex w-full cursor-pointer items-start gap-3.5 rounded-[20px] border-2 px-[18px] pt-[17px] pb-[18px] text-left text-body leading-[1.2] font-semibold outline-offset-3 transition-[border-color] duration-140 ring-focus hover:border-rim ${chosen ? "border-ink" : "border-line"}`}
    >
      <EyeBadge open={chosen} />
      <span className="flex-1">
        {name}
        <span className="mt-1 block text-note leading-[1.38] font-normal text-pretty text-soft">
          {help}
        </span>
      </span>
    </button>
  );
}
