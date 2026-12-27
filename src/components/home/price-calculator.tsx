"use client";

import { useState, type ReactNode } from "react";
import { clamp } from "@/lib/math";
import { priceOf, rupees, type EventSize } from "@/lib/prices";

const SIZES: { id: EventSize; photos: string }[] = [
  { id: "mini", photos: "1,000" },
  { id: "pro", photos: "4,000" },
];

// "I shoot 6 events a year, up to 1,000 photos each", and what that costs
export function PriceCalculator() {
  const [events, setEvents] = useState(6);
  const [size, setSize] = useState<EventSize>("mini");
  const { cost, each, buy, spare } = priceOf(events, size);

  const addEvents = (change: number) => setEvents((now) => clamp(now + change, 1, 30));

  return (
    <div>
      <div className="text-[36px] leading-[1.75] font-semibold tracking-[-0.016em] phone:text-[26px] phone:leading-[2.05]">
        I shoot{" "}
        <Controls label="Events a year">
          <StepButton label="One event fewer" icon="M4 10h12" onClick={() => addEvents(-1)} />
          <span
            aria-live="polite"
            className="min-w-[1.7em] text-center tabular-nums phone:min-w-[1.5em]"
          >
            {events}
          </span>
          <StepButton label="One event more" icon="M4 10h12M10 4v12" onClick={() => addEvents(1)} />
        </Controls>{" "}
        {events === 1 ? "event" : "events"} a year, up to{" "}
        <Controls label="Photos in each event">
          {SIZES.map(({ id, photos }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === size}
              onClick={() => setSize(id)}
              className={`min-h-11 cursor-pointer rounded-full px-4 text-title leading-none font-semibold tracking-[-0.01em] tabular-nums outline-offset-1 ring-focus transition-colors duration-160 phone:px-3 ${id === size ? "bg-ink text-bg" : "text-soft"}`}
            >
              {photos}
            </button>
          ))}
        </Controls>{" "}
        photos each
      </div>
      <span
        role="status"
        className="mt-[22px] block text-[118px] leading-[0.92] font-bold tracking-[-0.035em] tabular-nums phone:mt-3.5 phone:text-[82px]"
      >
        {rupees(cost)}
      </span>
      <p className="mt-2.5 min-h-[58px] text-body leading-[1.4] text-soft phone:min-h-[54px]">
        Buy {buy}. That’s {rupees(each)} an event.
        {spare > 0 && ` That leaves ${spare} to use whenever you like.`}
      </p>
    </div>
  );
}

// A pill of buttons in the middle of the sentence
function Controls({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span
      role="group"
      aria-label={label}
      className="relative -top-0.5 mx-1 inline-flex h-[52px] items-center gap-1 rounded-full bg-card p-1 align-middle phone:mx-0.5 phone:h-[50px] phone:p-[3px]"
    >
      {children}
    </span>
  );
}

type StepButtonProps = { label: string; icon: string; onClick: () => void };

function StepButton({ label, icon, onClick }: StepButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-quiet outline-offset-1 ring-focus transition-colors duration-140 hover:bg-line"
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        aria-hidden="true"
        className="size-5"
      >
        <path d={icon} />
      </svg>
    </button>
  );
}
