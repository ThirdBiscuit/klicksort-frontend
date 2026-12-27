import { Parade } from "./parade";
import { StartButtons } from "./start-buttons";

export function Welcome() {
  return (
    <section aria-label="KlickSort for weddings">
      {/* On a wide screen the parade reaches up behind these words */}
      <div className="wrap relative z-3 pt-[30px] phone:pt-[18px]">
        <h1 className="text-[min(104px,7.78cqw)] leading-[0.93] font-bold tracking-[-0.024em] phone:text-[13.6cqw] phone:leading-[0.95]">
          Every wedding guest finds their own photos
        </h1>
        <div className="mt-[26px] flex items-start justify-between gap-[30px] tab:flex-wrap phone:mt-[18px] phone:gap-[18px]">
          <p className="max-w-[470px] text-2xl leading-[1.4] text-balance text-soft phone:text-body phone:leading-[1.4]">
            You shoot six functions. Each guest takes one selfie and gets the photos they’re in.
          </p>
          <StartButtons />
        </div>
      </div>
      <Parade />
    </section>
  );
}
