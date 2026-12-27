"use client";

import { useParty } from "@/lib/party";
import { smallTalk } from "@/lib/small-talk";

const HEADING =
  "text-[44px] leading-none font-bold tracking-[-0.022em] text-balance phone:text-[34px]";

const arrange = smallTalk({
  size: 102,
  rows: 2,
  seed: 38,
  lift: 6.2,
  pitch: 3.3,
  threes: 0,
  inside: true,
});

// The same guests twice, side by side
export function Parties() {
  return (
    <div className="mt-[90px] grid grid-cols-2 gap-16 phone:mt-[60px] phone:grid-cols-1 phone:gap-10">
      <div>
        <h2 className={`pl-[72px] phone:px-[18px] ${HEADING}`}>
          They look at you when something needs you
        </h2>
        <Party
          lookAt="you"
          label="A small crowd, everyone looking at you"
          className="-mr-16 phone:mr-0"
        />
      </div>
      <div>
        <h2 className={`pr-[72px] phone:px-[18px] ${HEADING}`}>
          Once it’s sorted, they turn to each other
        </h2>
        <Party
          lookAt="party"
          label="The same crowd, looking at one another"
          className="-ml-16 phone:ml-0"
        />
      </div>
    </div>
  );
}

type PartyProps = { lookAt: "you" | "party"; label: string; className: string };

function Party({ lookAt, label, className }: PartyProps) {
  const { canvas } = useParty({
    arrange,
    view: 620,
    onReady: (party) => party.look(lookAt, true),
  });
  return (
    <div className={`h-[330px] ${className}`}>
      <canvas ref={canvas} role="img" aria-label={label} className="block size-full" />
    </div>
  );
}
