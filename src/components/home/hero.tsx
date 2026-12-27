"use client";

import { ButtonLink } from "@/components/ui/button";
import { commas } from "@/lib/math";
import { routes } from "@/lib/routes";
import { CrowdBubbles, FaceBracket } from "./crowd-overlay";
import { FindRadioCard } from "./find-radio-card";
import { useFindRadio } from "./use-find-radio";

export function Hero() {
  const { floorRef, canvasRef, wordsRef, cardRef, portraitRef, ...game } = useFindRadio();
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
      <div className="wrap relative z-3 pt-[30px] phone:pt-[18px]">
        <h1 className="text-[min(116px,8.05cqw)] leading-[0.92] font-bold tracking-[-0.024em] tab:text-[8.7cqw] phone:text-[15.4cqw] phone:leading-[0.93]">
          Stop sending Drive links
          <br className="phone:hidden" /> to 300 guests
        </h1>
        {/* On a wide screen the words move up, next to the second line of the headline */}
        <div
          ref={wordsRef}
          className="mt-[calc(15px-min(106.7px,7.406cqw))] ml-auto w-[484px] tab:mt-[22px] tab:ml-0 tab:w-auto tab:max-w-[560px]"
        >
          <p className="text-2xl leading-[1.4] text-balance text-soft phone:text-body phone:leading-[1.4]">
            Send one link. Each guest takes a selfie and gets the photos they’re in. From ₹199 an
            event.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 phone:gap-2">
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
        {/* No height on a wide screen: there the card hangs over the crowd */}
        <div className="relative z-4 h-0 tab:mt-[30px] tab:h-[170px] phone:mt-6 phone:h-[122px]">
          <FindRadioCard
            ref={cardRef}
            portraitRef={portraitRef}
            count={game.count}
            seconds={game.seconds}
            found={found}
            open={game.cardOpen}
            aiming={bracket !== null}
            onSelfie={() => game.win("selfie")}
            onPlayAgain={game.playAgain}
          />
        </div>
      </div>

      <div
        ref={floorRef}
        className="relative mt-[max(-34px,200px-18.35cqw)] h-[clamp(444px,round(45cqw,1px)+24px,714px)] cursor-crosshair touch-manipulation tab:mt-0 phone:-mt-2.5 phone:h-[486px]"
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`${commas(game.count)} everyday things with faces, standing in a crowd and looking at you`}
          className={`absolute inset-0 z-1 size-full transition-opacity duration-500 select-none ${game.ready ? "" : "opacity-0"}`}
        />
        <div className="pointer-events-none absolute inset-0 z-5">
          <CrowdBubbles bubbles={game.bubbles} shown={game.bubblesUp} />
          {bracket && <FaceBracket bracket={bracket} found={found !== null} />}
        </div>
      </div>
    </section>
  );
}
