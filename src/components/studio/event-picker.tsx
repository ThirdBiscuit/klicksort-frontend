import { Button } from "@/components/ui/button";
import { ChoiceCard } from "@/components/ui/choice-card";
import { PageTitle } from "@/components/ui/page-title";
import { priceOf, rupees, type EventSize } from "@/lib/prices";

const QUICK = [1, 3, 10];

const SIZES: { id: EventSize; photos: string; storage: string }[] = [
  { id: "pro", photos: "4,000", storage: "Pro, 20 GB" },
  { id: "mini", photos: "1,000", storage: "Mini, 5 GB" },
];

type Props = {
  events: number;
  onEventsChange: (events: number) => void;
  size: EventSize;
  onSizeChange: (size: EventSize) => void;
  onPay: () => void;
};

// How many events, how big, and what that costs
export function EventPicker({ events, onEventsChange, size, onSizeChange, onPay }: Props) {
  const { cost, each, buy, spare } = priceOf(events, size);

  return (
    <section aria-label="Buy events">
      <PageTitle>How many parties?</PageTitle>
      <p className="mt-3 text-note leading-[1.35] text-pretty text-soft">
        One event for each. Events you buy never expire.
      </p>
      <div
        role="group"
        aria-label="How many events"
        className="mt-3.5 flex flex-wrap items-center gap-3.5"
      >
        <StepButton label="One fewer" icon="M4 10h12" onClick={() => onEventsChange(events - 1)} />
        <span
          aria-live="polite"
          className="min-w-[92px] text-center text-[72px] leading-[0.9] font-bold tracking-[-0.03em] tabular-nums"
        >
          {events}
        </span>
        <StepButton
          label="One more"
          icon="M4 10h12M10 4v12"
          onClick={() => onEventsChange(events + 1)}
        />
        <span className="ml-1 flex gap-1.5">
          {QUICK.map((count) => (
            <button
              key={count}
              type="button"
              aria-pressed={count === events}
              aria-label={count > 1 ? `${count} events` : "1 event"}
              onClick={() => onEventsChange(count)}
              className={`min-h-[46px] cursor-pointer rounded-full px-[17px] text-note leading-none font-semibold outline-offset-2 ring-focus ${count === events ? "bg-ink text-bg" : "bg-quiet"}`}
            >
              {count}
            </button>
          ))}
        </span>
      </div>

      <h2 className="mt-[30px] leading-[1.25] font-semibold">Photos in each, up to</h2>
      <p className="mt-1 mb-3 text-note leading-[1.38] text-pretty text-soft">
        Or until the storage is full, whichever comes first.
      </p>
      {/* Two next to each other, so the cards have a little less room inside */}
      <div
        role="radiogroup"
        aria-label="Photos in each event, up to"
        className="grid grid-cols-2 gap-2.5 *:gap-[11px] *:px-3.5 *:pt-[15px] *:pb-4"
      >
        {SIZES.map(({ id, photos, storage }) => (
          <ChoiceCard
            key={id}
            name={photos}
            help={storage}
            chosen={id === size}
            onChoose={() => onSizeChange(id)}
          />
        ))}
      </div>

      <div role="status" className="mt-[30px] border-t-2 border-ink pt-[26px]">
        <div className="text-[56px] leading-[0.9] font-bold tracking-[-0.03em] tabular-nums phone:text-[44px]">
          {rupees(cost)}
        </div>
        <p className="mt-2.5 text-note leading-[1.35] text-pretty text-soft">
          {events > 1 && `That’s ${rupees(each)} an event. `}
          {buy[0].toUpperCase() + buy.slice(1)}.
          {spare > 0 && ` That leaves ${spare} to use whenever you like.`}
        </p>
      </div>
      <Button variant="primary" onClick={onPay} className="mt-[18px] w-full">
        Pay {rupees(cost)}
      </Button>
      <p className="mt-3.5 mb-[1em] text-note leading-[1.38] text-pretty text-soft">
        Razorpay opens to take the payment.
      </p>
    </section>
  );
}

type StepButtonProps = { label: string; icon: string; onClick: () => void };

function StepButton({ label, icon, onClick }: StepButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="inline-flex size-[58px] cursor-pointer items-center justify-center rounded-full border-2 border-ink outline-offset-3 transition-[background-color,color] duration-140 ring-focus hover:bg-ink hover:text-bg"
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        aria-hidden="true"
        className="size-[22px]"
      >
        <path d={icon} />
      </svg>
    </button>
  );
}
