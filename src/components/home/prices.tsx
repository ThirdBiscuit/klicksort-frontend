import { PriceCalculator } from "./price-calculator";

const PRICES = [
  { price: "₹199", name: "Mini event", note: "1,000 photos or 5 GB" },
  { price: "₹499", name: "Pro event", note: "4,000 photos or 20 GB" },
  { price: "₹1,299", name: "3 Pro events", note: "₹433 each" },
  { price: "₹3,499", name: "10 Pro events", note: "₹350 each" },
  { price: "₹149", name: "30 more days", note: "For any event" },
];

export function Prices() {
  return (
    <section
      id="prices"
      aria-label="Prices"
      className="wrap -scroll-mt-[60px] pt-[200px] phone:scroll-mt-4 phone:pt-16"
    >
      <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-16 rounded-[40px] bg-panel px-16 pt-[60px] pb-14 tab:grid-cols-1 tab:gap-[34px] tab:p-11 phone:gap-5 phone:rounded-[28px] phone:px-5 phone:pt-7 phone:pb-5">
        <div>
          <h2 className="text-h2 leading-[0.96] font-bold tracking-[-0.022em] text-balance phone:leading-[0.98]">
            Priced by the event, not the month
          </h2>
          <p className="mt-5 text-body leading-[1.45] text-pretty text-soft">
            Events you buy never expire, so a quiet month costs nothing.
          </p>
        </div>
        <PriceCalculator />
      </div>

      {/* Five columns. On phones a list, with the prices on the right */}
      <ul className="mt-[34px] grid grid-cols-5 gap-7 px-16 tab:grid-cols-3 tab:px-11 phone:mt-3.5 phone:grid-cols-1 phone:gap-0 phone:px-5">
        {PRICES.map(({ price, name, note }) => (
          <li
            key={name}
            className="phone:flex phone:min-h-[51px] phone:flex-row-reverse phone:items-center phone:justify-between phone:border-b phone:border-line"
          >
            <span className="block text-step leading-[1.1] font-bold tracking-[-0.02em] tabular-nums phone:text-title">
              {price}
            </span>
            <span>
              <span className="mt-1 block font-semibold phone:inline">{name}</span>
              <span className="block text-note text-soft phone:ml-2 phone:inline">{note}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-[26px] px-16 text-note text-soft tab:px-11 phone:mt-4 phone:px-5">
        Whichever comes first, photos or storage. Razorpay takes the payment.
      </p>
    </section>
  );
}
