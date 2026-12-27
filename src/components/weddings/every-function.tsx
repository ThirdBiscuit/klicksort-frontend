"use client";

import { useRef, useState } from "react";
import { Corners } from "@/components/ui/corners";
import { Photo } from "@/components/ui/pictures";
import { useLater, usePageWidth, usePhone, useReducedMotion, useSeen } from "@/lib/hooks";
import { commas } from "@/lib/math";
import { faceIn, frameAround, smallFrameAround, type PhotoId } from "@/lib/photos";
import { Paragraph, Section, SectionTitle } from "./section";

// One sample wedding. Handbag is in 57 of its photos
const FUNCTIONS: {
  photo: PhotoId;
  name: string;
  count: number;
  withHandbag: number;
  alt: string;
}[] = [
  {
    photo: "haldi",
    name: "Haldi",
    count: 640,
    withHandbag: 9,
    alt: "The haldi, with Radio in the middle",
  },
  {
    photo: "sangeet",
    name: "Sangeet",
    count: 820,
    withHandbag: 14,
    alt: "Guests dancing at the sangeet",
  },
  {
    photo: "baraat",
    name: "Baraat",
    count: 460,
    withHandbag: 8,
    alt: "Radio arriving on a scooter with the baraat",
  },
  {
    photo: "varmala",
    name: "Varmala",
    count: 310,
    withHandbag: 5,
    alt: "The couple with their garlands on",
  },
  {
    photo: "mandap",
    name: "Pheras",
    count: 540,
    withHandbag: 7,
    alt: "The couple in the mandap",
  },
  {
    photo: "reception",
    name: "Reception",
    count: 1040,
    withHandbag: 14,
    alt: "The couple on the sofa at the reception",
  },
];

export function EveryFunction() {
  const still = useReducedMotion();
  const later = useLater();
  const chosen = useRef(false); // you picked one yourself
  const [current, setCurrent] = useState(0);

  // They come by one after the other, until you pick one
  function show(index: number) {
    if (chosen.current || index === FUNCTIONS.length) return;
    setCurrent(index);
    later(1150, () => show(index + 1));
  }
  const section = useSeen<HTMLElement>(0.35, () => {
    if (!still) later(700, () => show(1));
  });

  function choose(index: number) {
    chosen.current = true;
    setCurrent(index);
  }

  return (
    <Section ref={section} id="how" aria-label="Every function">
      <SectionTitle>One selfie, all six functions</SectionTitle>
      <Paragraph className="mt-[18px] max-w-[660px]">
        Make a folder for each one. Handbag took a single selfie and got 57 photos, from the haldi
        to the reception.
      </Paragraph>
      <div className="mt-[46px] grid grid-cols-[minmax(0,390px)_minmax(0,1fr)] items-center gap-16 tab:grid-cols-1 tab:gap-[26px] phone:mt-[26px]">
        <div role="group" aria-label="Functions">
          {FUNCTIONS.map(({ name, count, withHandbag }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === current}
              onClick={() => choose(i)}
              className={`flex min-h-[76px] w-full cursor-pointer items-baseline justify-between gap-4 py-2 text-left text-[44px] leading-[1.1] font-bold tracking-[-0.02em] outline-offset-2 transition-colors duration-160 ring-focus hover:text-ink focus-visible:rounded-[10px] phone:min-h-[54px] phone:py-[5px] phone:text-[36px] ${i === current ? "text-ink" : "text-faint"}`}
            >
              {name}
              <span className="text-note font-medium tracking-normal whitespace-nowrap text-soft">
                {i === current ? `Handbag is in ${withHandbag}` : `${commas(count)} photos`}
              </span>
            </button>
          ))}
        </div>
        <FunctionPhotos current={current} />
      </div>
    </Section>
  );
}

// The photo of one function, with a frame around Handbag
function FunctionPhotos({ current }: { current: number }) {
  const phone = usePhone();
  const width = usePageWidth() - 36; // the photo's own width on phones
  const face = faceIn(FUNCTIONS[current].photo, "handbag")!;
  const frame = phone
    ? smallFrameAround(face, width, width / 1.5, 5, 46)
    : frameAround(face, 0.012, 0.02);

  return (
    <div className="relative aspect-3/2 tab:order-first">
      {FUNCTIONS.map(({ photo, alt }, i) => (
        <div
          key={photo}
          aria-hidden={i !== current}
          className={`absolute inset-0 transition-opacity duration-260 ${i === current ? "" : "opacity-0"}`}
        >
          <Photo
            id={photo}
            alt={`Sample photo. ${alt}`}
            className="rounded-[26px] phone:rounded-2xl"
          />
        </div>
      ))}
      <span
        aria-hidden="true"
        className="absolute transition-[left,top,width,height] duration-420 ease-out motion-reduce:transition-none"
        style={frame}
      >
        <Corners small={phone} />
      </span>
    </div>
  );
}
