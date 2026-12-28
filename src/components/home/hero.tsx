"use client";

import { ButtonLink } from "@/components/ui/button";
import { routes } from "@/lib/routes";
import { FaceBracket } from "./face-bracket";
import { FindRadioCard } from "./find-radio-card";
import { useFindRadio } from "./use-find-radio";

export function Hero() {
  const { floorRef, canvasRef, cardRef, portraitRef, ...game } = useFindRadio();
  const { bracket, found } = game;

  return (
    <section
      aria-label="KlickSort"
      className="relative"
      // A finger that moves is scrolling, so only a tap counts
      onPointerMove={(event) => {
        if (event.pointerType !== "touch") game.point(event, false);
      }}
      onPointerDown={(event) => {
        const inCrowd = floorRef.current?.contains(event.target as Node);
        if (event.pointerType === "touch" || inCrowd) game.point(event, true);
      }}
      onPointerLeave={game.leave}
    >
      <div className="wrap relative z-3 pt-[76px] phone:pt-11">
        <h1 className="text-[min(100px,6.95cqw)] leading-[0.94] font-bold tracking-[-0.024em] tab:text-[7.8cqw] phone:text-[14.36cqw] phone:leading-[0.95]">
          Stop sending Drive links
          <br className="phone:hidden" /> to 300 guests
        </h1>
        <div className="mt-10 flex items-start justify-between tab:mt-7 tab:block phone:mt-[22px]">
          <div className="max-w-[520px]">
            <p className="text-[22px] leading-[1.45] text-pretty text-soft phone:text-body phone:leading-[1.4] phone:text-balance">
              Send one link. Each guest takes a selfie and gets the photos they’re in. From ₹199 an
              event.
            </p>
            <div className="mt-[30px] flex flex-wrap gap-3 phone:mt-7 phone:gap-2">
              <ButtonLink
                variant="primary"
                href={routes.start}
                onMouseEnter={game.cheer}
                onFocus={game.cheer}
              >
                Create an event
              </ButtonLink>
              <ButtonLink variant="outline" href={routes.guest}>
                Try it as a guest
              </ButtonLink>
            </div>
          </div>
          {/* As big as the closed card. The open one hangs over the crowd */}
          <div className="relative z-4 h-[170px] w-[404px] flex-none tab:mt-10 tab:w-auto phone:mt-9 phone:h-[122px]">
            <FindRadioCard
              ref={cardRef}
              portraitRef={portraitRef}
              seconds={game.seconds}
              found={found}
              open={game.cardOpen}
              aiming={bracket !== null}
              onSelfie={() => game.win("selfie")}
              onPlayAgain={game.playAgain}
            />
          </div>
        </div>
      </div>

      <div
        ref={floorRef}
        className="relative mt-[66px] h-[450px] cursor-crosshair touch-manipulation tab:mt-10 phone:mt-11 phone:h-[376px]"
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Everyday things with faces, standing in a loose crowd and looking at you"
          className={`absolute inset-0 z-1 size-full transition-opacity duration-500 select-none ${game.ready ? "" : "opacity-0"}`}
        />
        {bracket && (
          <div className="pointer-events-none absolute inset-0 z-5">
            <FaceBracket bracket={bracket} found={found !== null} />
          </div>
        )}
      </div>
    </section>
  );
}
