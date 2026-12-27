import Image from "next/image";
import type { Ref } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Corners } from "@/components/ui/corners";
import { Photo } from "@/components/ui/pictures";
import { GUESTS } from "@/lib/guests";
import { usePageWidth, usePhone, useTab } from "@/lib/hooks";
import { commas } from "@/lib/math";
import { photosOf } from "@/lib/photos";

type Props = {
  ref: Ref<HTMLDivElement>;
  portraitRef: Ref<HTMLSpanElement>;
  count: number; // guests in the crowd
  seconds: number | null; // null until they start looking
  found: "eye" | "selfie" | null;
  open: boolean;
  aiming: boolean; // the bracket has left the picture and is in the crowd
  onSelfie: () => void;
  onPlayAgain: () => void;
};

// The card on the crowd. When Radio is found it opens to the full width and shows the photos
export function FindRadioCard({
  ref,
  portraitRef,
  count,
  seconds,
  found,
  open,
  aiming,
  onSelfie,
  onPlayAgain,
}: Props) {
  const time = `${seconds} ${seconds === 1 ? "second" : "seconds"}`;
  const how = found === "eye" ? `Found in ${time}.` : "One selfie, no searching.";
  const hint = seconds === null ? "Somewhere in this crowd" : `${time} and counting`;

  return (
    <div
      ref={ref}
      role="group"
      aria-label="Find this guest"
      className={`absolute top-[22px] left-0 grid gap-x-[18px] overflow-hidden rounded-[28px] bg-card p-3 shadow-[0_0_0_1px_var(--line),0_18px_44px_-14px_var(--shade)] transition-[width] duration-560 ease-out motion-reduce:transition-none tab:top-0 tab:grid-cols-[118px_minmax(0,1fr)] phone:w-full phone:grid-cols-[78px_minmax(0,1fr)] phone:gap-x-3.5 phone:rounded-3xl ${open ? "w-full grid-cols-[118px_322px_minmax(0,1fr)]" : "w-[404px] grid-cols-[118px_minmax(0,1fr)]"}`}
    >
      <div
        className={`relative col-start-1 row-span-2 row-start-1 h-[146px] overflow-hidden rounded-[18px] phone:h-[98px] phone:rounded-[14px] ${open ? "phone:row-span-1" : ""}`}
      >
        <Image
          unoptimized
          loading="eager"
          src="/img/f-radio.webp"
          alt="Radio, a small green radio whose two knobs look like eyes"
          width={480}
          height={600}
          className="block size-full origin-[52%_62%] scale-142 object-cover"
        />
        <span
          ref={portraitRef}
          aria-hidden="true"
          className={`absolute top-[40%] left-[13%] h-[44%] w-[74%] ${aiming && !open ? "opacity-0" : ""}`}
        >
          <Corners small />
        </span>
      </div>

      <div aria-live="polite" className="col-start-2 row-start-1 min-w-0">
        <div className="pt-1 text-title leading-[1.05] font-bold tracking-[-0.015em] whitespace-nowrap phone:pt-0.5">
          {open ? `Radio is in ${GUESTS.radio.photos} photos` : "Can you find Radio?"}
        </div>
        <div className="mt-1.5 text-note leading-[1.3] text-pretty text-soft phone:mt-[3px]">
          {open ? `${how} That leaves ${commas(count - 1)} guests.` : hint}
        </div>
      </div>

      <div
        className={`col-start-2 row-start-2 flex items-center gap-2 self-end ${open ? "phone:col-span-full phone:row-start-3 phone:mt-3" : ""}`}
      >
        {open && (
          <ButtonLink variant="primarySmall" href="#how">
            Send guests one link
          </ButtonLink>
        )}
        {open ? (
          <Button variant="quiet" onClick={onPlayAgain}>
            Play again
          </Button>
        ) : (
          <Button variant="quiet" onClick={onSelfie}>
            Use a selfie<span className="whitespace-pre phone:hidden"> instead</span>
          </Button>
        )}
      </div>

      {open && <RadioPhotos />}
    </div>
  );
}

// Beside the words, or under them on smaller screens. The photos are as big as
// the open card has room for, so they keep their size while it opens
function RadioPhotos() {
  const tab = useTab();
  const phone = usePhone();
  const cardWidth = Math.min(1240, usePageWidth() - (phone ? 36 : 64));
  // What is left for the photos: without the padding and, on a wide screen, the portrait and words
  const room = cardWidth - (tab ? 24 : 500);
  const photos = photosOf("radio").slice(0, room < 640 ? 3 : 4);
  const ratios = photos.reduce((sum, { ratio }) => sum + ratio, 0);
  const fitting = Math.floor((room - 8 * (photos.length - 1)) / ratios);
  const height = Math.min(tab ? 150 : 146, fitting);
  return (
    <div className="col-start-3 row-span-2 row-start-1 flex min-w-0 items-center gap-2 [transition:translate_620ms_var(--ease-out),opacity_300ms_120ms] motion-reduce:transition-none tab:col-span-full tab:row-span-1 tab:row-start-3 tab:mt-3 phone:row-start-2 starting:translate-x-[30px] starting:opacity-0">
      {photos.map(({ id, ratio }) => (
        <div key={id} className="flex-none" style={{ width: Math.floor(ratio * height), height }}>
          <Photo id={id} small className="rounded-xl" />
        </div>
      ))}
    </div>
  );
}
