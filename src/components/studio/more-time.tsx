import { useState } from "react";
import { Button } from "@/components/ui/button";

const LATE_EVENTS = [
  {
    name: "Kavita turns 50",
    late: "Closes in 6 days.",
    kept: "Kept. Open for 36 more days.",
  },
  {
    name: "College reunion",
    late: "Closed. Guests can save for 4 more days, then it’s deleted.",
    kept: "Kept. Open again for 30 days.",
  },
];

// Keeps an event that is about to close open for longer
export function MoreTime() {
  return (
    <section aria-label="More time" className="mt-[70px]">
      <h2 className="text-step leading-[1.08] font-bold tracking-[-0.016em] text-balance">
        Need more time instead?
      </h2>
      <p className="mt-1.5 mb-[18px] text-note leading-[1.35] text-pretty text-soft">
        Keep an event open for 30 more days. It doesn’t use up one of yours.
      </p>
      {LATE_EVENTS.map((event) => (
        <LateEvent key={event.name} {...event} />
      ))}
    </section>
  );
}

function LateEvent({ name, late, kept }: (typeof LATE_EVENTS)[number]) {
  const [paid, setPaid] = useState(false);

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3.5 border-t border-line py-[18px]">
      <div>
        <b className="font-bold">{name}</b>
        <p role="status" className="mt-[3px] text-note leading-[1.35] text-pretty text-soft">
          {paid ? kept : late}
        </p>
      </div>
      <Button
        variant="outlineSmall"
        disabled={paid}
        onClick={() => setPaid(true)}
        className="disabled:opacity-45"
      >
        {paid ? "Paid" : "Keep it, ₹149"}
      </Button>
    </div>
  );
}
