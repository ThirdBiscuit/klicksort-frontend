"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { Corners } from "@/components/ui/corners";
import { Photo } from "@/components/ui/pictures";
import { GUEST_IDS, GUESTS, type Guest } from "@/lib/guests";
import { useLater, useReducedMotion, useSeen } from "@/lib/hooks";
import { photosOf, type GuestPhoto } from "@/lib/photos";

// The reel starts on the second photo, so there is one on either side of it
const FIRST = 1;

export function GuestPhotos() {
  const [guest, setGuest] = useState<Guest>("cooler");
  const [current, setCurrent] = useState(FIRST);
  const [sliding, setSliding] = useState(false);
  const reel = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const reduced = useReducedMotion();
  const later = useLater();

  const photos = photosOf(guest);
  const { name, photos: total } = GUESTS[guest];
  const middles = photos.map(({ face }) => (face.top + face.bottom) / 2);
  const lowest = Math.max(...middles);
  const spread = lowest - Math.min(...middles);

  useLayoutEffect(() => {
    if (reel.current) slideTo(reel.current, FIRST, "instant");
  }, [guest]);

  function goTo(index: number) {
    if (reel.current) slideTo(reel.current, index, reduced ? "instant" : "smooth");
  }

  function step(by: number) {
    touched.current = true;
    goTo((current + by + photos.length) % photos.length);
  }

  function pick(id: Guest) {
    touched.current = true;
    setGuest(id);
    setCurrent(FIRST);
  }

  function onScroll() {
    if (!reel.current) return;
    const distances = distancesToMiddle(reel.current).map(Math.abs);
    const nearest = Math.min(...distances);
    setCurrent(distances.indexOf(nearest));
    setSliding(nearest >= 26);
  }

  // It shows a few photos by itself, until you take over
  const box = useSeen<HTMLDivElement>(0.5, () => {
    if (reduced) return;
    [2, 3, 4].forEach((index, i) =>
      later(900 + i * 1350, () => {
        if (!touched.current) goTo(index);
      }),
    );
  });

  return (
    <section aria-label="What a guest gets" className="pt-[140px] phone:pt-10">
      <div className="wrap">
        <div className="flex items-end justify-between gap-12 tab:flex-wrap tab:gap-5 phone:gap-[18px]">
          <h2 className="max-w-[740px] text-h2 leading-[0.96] font-bold tracking-[-0.022em] text-balance phone:leading-[0.98]">
            Pick a guest, get their photos
          </h2>
          <p className="max-w-[400px] leading-[1.45] text-pretty text-soft">
            One selfie does this for every guest at your event. No app, no sign-up, no scrolling
            through 3,840 photos.
          </p>
        </div>
        <div
          role="group"
          aria-label="Pick a guest"
          className="no-scrollbar mt-11 grid grid-cols-11 gap-3 tab:-mx-[18px] tab:flex tab:gap-2.5 tab:overflow-x-auto tab:px-[18px] tab:pt-2 tab:pb-1.5 phone:mt-[18px]"
        >
          {GUEST_IDS.map((id) => (
            <GuestButton key={id} guest={id} picked={id === guest} onClick={() => pick(id)} />
          ))}
        </div>
      </div>

      {/* The faces are all on one line, so the photos hang at different heights */}
      <div
        ref={box}
        className="relative mt-[34px] [--photo-h:410px] tab:[--photo-h:330px] phone:mt-1.5 phone:[--photo-h:236px]"
        style={{ marginBottom: ofHeight(-0.55 * spread) }}
      >
        <div
          ref={reel}
          onScroll={onScroll}
          onPointerDown={() => (touched.current = true)}
          tabIndex={0}
          role="group"
          aria-label={`Photos of ${name}. Photo ${current + 1} of ${total}`}
          className="no-scrollbar relative flex snap-x snap-mandatory items-start gap-4 overflow-x-auto overflow-y-hidden px-[50%] ring-focus -outline-offset-3"
          style={{ height: ofHeight(1 + spread) }}
        >
          {photos.map(({ id, ratio, face }, i) => (
            <figure
              key={id}
              onClick={() => goTo(i)}
              className="relative h-(--photo-h) flex-none rounded-2xl bg-blank"
              style={{ width: ofHeight(ratio), marginTop: ofHeight(lowest - middles[i]) }}
            >
              <Photo id={id} className="rounded-2xl" />
              <span
                data-face
                className="absolute top-0 size-px snap-center"
                style={{ left: `${50 * (face.left + face.right)}%` }}
              />
            </figure>
          ))}
        </div>
        <Bracket
          photo={photos[current]}
          top={ofHeight(lowest)}
          sliding={sliding}
          label={`${name}, ${current + 1} of ${total}`}
        />
        <StepButton
          label="Previous photo"
          arrow="M14.5 5 7.5 12l7 7"
          onClick={() => step(-1)}
          className="left-8 phone:left-3"
          top={ofHeight(lowest)}
        />
        <StepButton
          label="Next photo"
          arrow="M9.5 5l7 7-7 7"
          onClick={() => step(1)}
          className="right-8 phone:right-3"
          top={ofHeight(lowest)}
        />
      </div>
    </section>
  );
}

// A share of the photos' height in whole pixels. The height itself depends on the screen
const ofHeight = (share: number) => `round(${share} * var(--photo-h), 1px)`;

// How far each photo's face is from the middle of the reel, in pixels
function distancesToMiddle(reel: HTMLElement) {
  const { left, width } = reel.getBoundingClientRect();
  return [...reel.querySelectorAll("[data-face]")].map(
    (face) => face.getBoundingClientRect().left - left - width / 2,
  );
}

function slideTo(reel: HTMLElement, index: number, behavior: ScrollBehavior) {
  reel.scrollTo({ left: reel.scrollLeft + distancesToMiddle(reel)[index], behavior });
}

type GuestButtonProps = { guest: Guest; picked: boolean; onClick: () => void };

function GuestButton({ guest, picked, onClick }: GuestButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={picked}
      onClick={onClick}
      className={`group relative cursor-pointer rounded-[18px] text-center text-note leading-[1.2] font-semibold ring-focus outline-offset-4 tab:flex-[0_0_92px] phone:flex-[0_0_78px] ${picked ? "text-ink" : "text-soft"}`}
    >
      <span className="relative block transition-[translate] duration-220 ease-out group-hover:-translate-y-1">
        <span className="block aspect-4/5 overflow-hidden rounded-[18px]">
          <Image
            unoptimized
            src={`/img/f-${guest}.webp`}
            alt=""
            width={400}
            height={500}
            className="block size-full origin-[50%_60%] scale-130"
          />
        </span>
        {picked && (
          <span className="absolute -inset-[7px]">
            <Corners tone="red" />
          </span>
        )}
      </span>
      <span className="mt-2.5 block">{GUESTS[guest].name}</span>
    </button>
  );
}

type BracketProps = { photo: GuestPhoto; top: string; sliding: boolean; label: string };

// It stays in the middle and takes the size of the face behind it. It opens up while photos slide by
function Bracket({ photo: { face, ratio }, top, sliding, label }: BracketProps) {
  // Even sizes, because half of it goes to either side of the middle
  const size = (share: number) =>
    `round(max(34px, ${share} * var(--photo-h) + 22px) * ${sliding ? 1.5 : 1}, 2px)`;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 z-2 -translate-1/2 transition-[width,height] duration-320 ease-out motion-reduce:transition-none"
      style={{
        top,
        width: size(1.12 * (face.right - face.left) * ratio),
        height: size(1.1 * (face.bottom - face.top)),
      }}
    >
      <Corners />
      <span className="absolute top-full left-1/2 mt-2.5 inline-flex h-[34px] -translate-x-1/2 items-center rounded-full bg-night px-3.5 text-note leading-none font-semibold whitespace-nowrap text-white tabular-nums">
        {label}
      </span>
    </div>
  );
}

type StepButtonProps = {
  label: string;
  arrow: string;
  onClick: () => void;
  className: string;
  top: string;
};

function StepButton({ label, arrow, onClick, className, top }: StepButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`absolute z-3 inline-flex size-[58px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-bg text-ink ring-focus outline-offset-3 transition-[background-color,color] duration-160 hover:bg-ink hover:text-bg phone:size-12 ${className}`}
      style={{ top }}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-6"
      >
        <path d={arrow} />
      </svg>
    </button>
  );
}
