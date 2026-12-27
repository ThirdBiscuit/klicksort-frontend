"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Character, frameTowards } from "@/components/ui/character";
import { routes } from "@/lib/routes";

// Before the first event. Chair waits, and looks where you point
export function EmptyStudio() {
  const chair = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState(5);

  function follow(event: PointerEvent) {
    const { left, width } = chair.current!.getBoundingClientRect();
    setFrame(frameTowards(event.clientX - left - width * 0.42));
  }

  return (
    <main
      onPointerMove={follow}
      className="wrap grid min-h-[640px] grid-cols-2 items-center gap-10 tab:min-h-0 tab:grid-cols-1 tab:gap-2.5 tab:pt-[30px] phone:pt-3.5"
    >
      <div>
        <h1 className="text-h2 leading-[0.96] font-bold tracking-[-0.022em] text-balance phone:leading-[0.98]">
          Nobody’s here yet
        </h1>
        <p className="mt-5 mb-7 max-w-[440px] leading-[1.45] text-pretty text-soft">
          Create an event, put in the photos and send one link. Then watch this place fill up.
        </p>
        <ButtonLink variant="primary" href={routes.newEvent}>
          Create your first event
        </ButtonLink>
      </div>
      <div
        ref={chair}
        className="w-[606px] max-w-full justify-self-center tab:w-[420px] tab:justify-self-start phone:-ml-3.5 phone:w-[340px]"
      >
        <Character name="chair" frame={frame} label="Chair, waiting for the first guests" />
      </div>
    </main>
  );
}
