"use client";

import { useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { ButtonLink } from "@/components/ui/button";
import type { Crowd } from "@/lib/crowd";
import { useLater } from "@/lib/hooks";
import { clamp } from "@/lib/math";
import { useParty } from "@/lib/party";
import { priceOf, rupees, type EventSize } from "@/lib/prices";
import { routes } from "@/lib/routes";
import { cakeTiers, MOST_CAKES } from "./cake-tiers";
import { EventPicker } from "./event-picker";
import { MoreTime } from "./more-time";
import { StudioHeader } from "./studio-header";

const EVENTS_LEFT = 5; // before you buy more

// One cake for each event you buy
export function BuyEvents({ alreadyPaid }: { alreadyPaid: boolean }) {
  const later = useLater();
  const [events, setEvents] = useState(3);
  const [size, setSize] = useState<EventSize>("pro");
  const [paid, setPaid] = useState(alreadyPaid);

  const arrange = useMemo(() => cakeTiers(events), [events]);
  const { canvas, crowd } = useParty({ arrange, kinds: ["cake"], view: 900, onReady: greet });

  function greet(cakes: Crowd) {
    cakes.look(paid ? "party" : "you", true);
    if (!paid) cakes.hopAll(2.2, 0.6);
  }

  // Changes the page at once and puts the cakes in their new places. The page can get a
  // little higher or lower, and moving stops the hopping, so this comes before any hop
  function show(change: () => void) {
    flushSync(change);
    crowd.current?.stand(canvas.current!.clientWidth, canvas.current!.clientHeight);
  }

  function changeEvents(wanted: number) {
    const count = clamp(wanted, 1, MOST_CAKES);
    if (count === events) return;
    show(() => setEvents(count));
    if (count < events) return;
    // The new cakes hop, from the front row to the back. If there are many, all of them do
    const cakes = crowd.current?.members.toSorted((a, b) => b.y - a.y) ?? [];
    cakes.forEach((cake, i) => {
      if (i >= events || count - events > 3) crowd.current?.hop(cake, 2.6, i * 24);
    });
  }

  function pay() {
    show(() => setPaid(true));
    window.scrollTo(0, 0);
    crowd.current?.hopAll(3, 0.7);
    later(700, () => crowd.current?.look("party"));
  }

  return (
    <>
      <StudioHeader eventsLeft={paid ? EVENTS_LEFT + events : EVENTS_LEFT} />
      <main className="wrap pt-11 pb-[90px] phone:pt-7 phone:pb-[70px]">
        <div className="grid min-h-[610px] grid-cols-[minmax(0,500px)_minmax(0,1fr)] gap-10 tab:grid-cols-1 tab:gap-0">
          {paid ? (
            <Paid total={EVENTS_LEFT + events} cost={priceOf(events, size).cost} />
          ) : (
            <EventPicker
              events={events}
              onEventsChange={changeEvents}
              size={size}
              onSizeChange={setSize}
              onPay={pay}
            />
          )}
          {/* It runs on to the edge of the page */}
          <div className="relative mr-[min(-32px,(1240px-100cqw)/2)] min-h-80 tab:-mx-8 tab:row-start-1 tab:mb-2.5 tab:h-[300px] tab:min-h-0 phone:-mx-[18px] phone:mb-1.5 phone:h-[230px]">
            <canvas
              ref={canvas}
              role="img"
              aria-label={events > 1 ? `${events} cakes, one for each event` : "1 cake, for one event"}
              className="absolute inset-0 block size-full"
            />
          </div>
        </div>
        <MoreTime />
      </main>
    </>
  );
}

function Paid({ total, cost }: { total: number; cost: number }) {
  return (
    <section aria-label="Paid" role="status" className="self-center">
      <h1 className="text-[72px] leading-[0.96] font-bold tracking-[-0.024em] text-balance phone:text-[44px]">
        You have {total} events
      </h1>
      <p className="mt-[18px] mb-[26px] leading-[1.45] text-pretty text-soft">
        {rupees(cost)} paid. Use them this week or next year, they don’t expire.
      </p>
      <div className="flex flex-wrap gap-2.5">
        <ButtonLink variant="primary" href={routes.newEvent}>
          Create an event
        </ButtonLink>
        <ButtonLink variant="outline" href={routes.studio}>
          Your events
        </ButtonLink>
      </div>
    </section>
  );
}
