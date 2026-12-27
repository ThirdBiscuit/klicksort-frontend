"use client";

import Image from "next/image";
import { useState, type ChangeEvent, type CSSProperties } from "react";
import { Corners } from "@/components/ui/corners";
import { Photo } from "@/components/ui/pictures";
import { useStudioName } from "./studio-name";

// Where the name can sit on the photo
const SPOTS = [
  { name: "Bottom right", place: "top-[97.5%] left-[98.5%] -translate-full" },
  { name: "Centre", place: "top-1/2 left-1/2 -translate-1/2" },
  { name: "Bottom left", place: "top-[97.5%] left-[1.5%] -translate-y-full" },
];

export function YourName() {
  const [spot, setSpot] = useState(SPOTS[0]);

  return (
    <section aria-label="Your name on every photo" className="wrap pt-[140px] phone:pt-10">
      <h2 className="max-w-[1200px] text-h2 leading-[0.96] font-bold tracking-[-0.022em] text-balance phone:leading-[0.98]">
        You’re in none of the photos.{" "}
        <span className="block">So your name goes on all of them.</span>
      </h2>
      <div className="mt-11 grid grid-cols-[minmax(0,2.15fr)_minmax(0,1fr)] gap-11 tab:mt-[30px] tab:grid-cols-1 tab:gap-[26px]">
        {/* A size container, so the name can scale with the photo */}
        <div className="@container relative self-start">
          <Photo
            id="group"
            alt="Sample group photo. Sixteen everyday things with faces stand on a stage in front of an orange arch."
            className="rounded-[28px] phone:rounded-[18px]"
          />
          <NameField place={spot.place} />
        </div>

        <div className="flex flex-col items-start tab:grid tab:grid-cols-[minmax(0,1fr)_250px] tab:content-start tab:gap-x-10 phone:grid-cols-[minmax(0,1fr)_132px] phone:gap-x-2.5">
          <p className="text-body leading-[1.45] text-pretty text-soft">
            Every guest who saves or forwards a photo passes your studio’s name along. Type yours on
            this one.
          </p>
          <div
            role="group"
            aria-label="Where your name sits"
            className="mt-[18px] flex flex-wrap items-center gap-2.5 phone:col-span-full phone:gap-1.5"
          >
            {SPOTS.map((option) => (
              <button
                key={option.name}
                type="button"
                aria-pressed={option === spot}
                onClick={() => setSpot(option)}
                className={`min-h-[46px] cursor-pointer rounded-full border-2 px-5 text-note leading-none font-semibold outline-offset-2 ring-focus transition-[border-color] duration-140 hover:border-ink phone:px-[13px] ${option === spot ? "border-ink bg-ink text-bg" : "border-rim"}`}
              >
                {option.name}
              </button>
            ))}
          </div>
          <Image
            unoptimized
            src="/img/c-camera.webp"
            alt="Camera, the only guest who isn’t in any photo"
            width={860}
            height={860}
            className="pointer-events-none relative z-2 mt-auto -mb-[58px] -ml-[86px] w-[440px] max-w-none tab:col-start-2 tab:row-[1/span_2] tab:-mt-[30px] tab:-mb-10 tab:ml-0 tab:w-[250px] phone:row-1 phone:-mt-[26px] phone:mb-0 phone:-ml-3.5 phone:w-44"
          />
        </div>
      </div>
    </section>
  );
}

// How wide a text is in the input's font, as a multiple of the font size. Capitals and
// Hindi need more room than a count of the letters suggests. At least 1, because the
// photo's width is divided by it
function widthOf(text: string, input: HTMLInputElement) {
  const context = document.createElement("canvas").getContext("2d")!;
  context.font = `700 100px ${getComputedStyle(input).fontFamily}`;
  return Math.max(1, context.measureText(text).width / 100);
}

// The studio's name on the photo, ready to type over
function NameField({ place }: { place: string }) {
  const { typed, setName } = useStudioName();
  const [width, setWidth] = useState(5.15); // the width of "Your Studio"

  function change(event: ChangeEvent<HTMLInputElement>) {
    setName(event.target.value);
    setWidth(widthOf(event.target.value, event.target));
  }

  return (
    <label
      style={{ "--name-width": width } as CSSProperties}
      className={`absolute w-max max-w-[96%] cursor-text rounded-[14px] transition-[left,top,background-color] duration-[420ms,420ms,160ms] ease-out focus-within:bg-[rgba(20,18,24,0.62)] motion-reduce:transition-none phone:py-[7px] ${place}`}
    >
      {/* Long names get smaller letters, so they always fit on the photo */}
      <span className="relative inline-grid max-w-full px-5 pt-1.5 pb-[9px] text-[clamp(20px,(96cqw-44px)/var(--name-width),44px)] leading-[1.3] font-bold tracking-[-0.015em] phone:px-3 phone:pb-2 phone:text-[clamp(11px,(96cqw-26px)/var(--name-width),24px)]">
        <Corners />
        {/* An input can't grow with its text, so a hidden copy holds it open */}
        <span
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 min-w-[1.4em] overflow-hidden whitespace-pre"
        >
          {typed || " "}
        </span>
        {/* This photo is pale where the name sits, so the letters are dark */}
        <input
          type="text"
          size={1}
          maxLength={34}
          value={typed}
          onChange={change}
          onFocus={(event) => event.target.select()}
          spellCheck={false}
          autoComplete="off"
          aria-label="Type your studio’s name on the photo"
          className="col-start-1 row-start-1 w-full min-w-0 text-night outline-none text-shadow-[0_1px_12px_rgba(255,255,255,0.45)] focus:text-white focus:text-shadow-none"
        />
      </span>
    </label>
  );
}
