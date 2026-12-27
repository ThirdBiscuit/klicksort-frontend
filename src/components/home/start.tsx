"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Crowd, type Member } from "@/lib/crowd";
import { isGuest } from "@/lib/guests";
import { useLater, usePageWidth, usePhone, useReducedMotion, useSeen } from "@/lib/hooks";
import { commas } from "@/lib/math";
import { photoSrc, photosOf } from "@/lib/photos";
import { routes } from "@/lib/routes";

// One of the photos this guest is in. Dhol only plays, so he gets the group photo
function photoFor(member: Member) {
  if (!isGuest(member.kind)) return photoSrc("group", true);
  const photos = photosOf(member.kind).slice(0, 5);
  return photoSrc(photos[member.index % photos.length].id, true);
}

export function Start() {
  const phone = usePhone();
  const width = usePageWidth();
  const still = useReducedMotion();
  const later = useLater();
  const canvas = useRef<HTMLCanvasElement>(null);
  const crowd = useRef<Crowd>(null);
  const sentBefore = useRef(false);
  const askedEarly = useRef(false); // the link was asked for before the guests were there
  const [loaded, setLoaded] = useState(false);
  const [status, setStatus] = useState<"waiting" | "sending" | "sorted">("waiting");
  const [placed, setPlaced] = useState({ guests: 0, width: 0 });
  const [withPhotos, setWithPhotos] = useState(0);

  // The guests gather when the section comes into view, and then they notice you
  const section = useSeen<HTMLElement>(0.05, () => {
    if (!canvas.current) return;
    const party = new Crowd(canvas.current, {
      still,
      small: phone,
      count: phone ? 60 : 190,
      front: phone ? 92 : 128,
      pad: phone ? 43 : 60,
      seed: 29,
      headroom: 2.45,
    });
    crowd.current = party;
    placeGuests();
    void party.load().then(() => {
      setLoaded(true);
      later(700, () => party.look("you"));
      later(900, () => {
        if (askedEarly.current) sendLink();
      });
    });
  });
  useEffect(() => () => crowd.current?.destroy(), []);

  // The link goes out once by itself. After that the button is yours
  const floor = useSeen<HTMLDivElement>(0.6, () => {
    later(still ? 0 : 2400, () => {
      if (!sentBefore.current) sendLink();
    });
  });

  function placeGuests() {
    if (!floor.current || !crowd.current) return;
    crowd.current.stand(width, floor.current.offsetHeight);
    setPlaced({ guests: crowd.current.members.length, width });
  }

  function sendLink() {
    const party = crowd.current;
    askedEarly.current = !party?.ready;
    if (!party?.ready) return;
    sentBefore.current = true;
    setStatus("sending");
    setWithPhotos(0);
    party.givePhotos(photoFor, (count) => {
      setWithPhotos(count);
      if (count < party.members.length) return;
      later(still ? 0 : 1300, () => {
        party.look("party");
        setStatus("sorted");
      });
    });
  }

  function waitAgain() {
    setStatus("waiting");
    crowd.current?.takePhotosBack();
    crowd.current?.look("you");
  }

  // Everybody finds a new place once the page has settled on another width
  const moveGuests = useEffectEvent(() => {
    if (!crowd.current || width === placed.width) return;
    placeGuests();
    // Nobody has a photo in their new place, so the link goes out again
    if (status === "sending") sendLink();
  });
  useEffect(() => {
    const timer = setTimeout(() => moveGuests(), 30);
    return () => clearTimeout(timer);
  }, [width]);

  // Once it's sorted everybody has their photos, also after they moved to a new place
  const served = status === "sorted" ? placed.guests : withPhotos;

  return (
    <section ref={section} aria-label="Start" className="pt-[140px] text-center phone:pt-10">
      <div className="wrap">
        <h2
          aria-live="polite"
          className="text-[min(104px,7.2cqw)] leading-[0.94] font-bold tracking-[-0.024em] text-balance phone:text-[12.8cqw]"
        >
          {status === "sorted"
            ? "Sorted. Nobody’s asking you now."
            : "Your guests are waiting for their photos"}
        </h2>
        <p role="status" className="mt-[18px] leading-[1.45] text-pretty text-soft tabular-nums">
          {status === "waiting"
            ? "Go on, send them the link."
            : `${commas(served)} of ${commas(placed.guests)} guests have their photos`}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3 phone:gap-2">
          <ButtonLink variant="primary" href={routes.start}>
            Create an event
          </ButtonLink>
          <Button
            variant="outline"
            disabled={status === "sending"}
            onClick={status === "sorted" ? waitAgain : sendLink}
            className="disabled:opacity-45"
          >
            {status === "sorted" ? (
              <>
                <span className="phone:hidden">Make them wait again</span>
                <span className="hidden phone:inline">Do it again</span>
              </>
            ) : (
              "Send the link"
            )}
          </Button>
        </div>
      </div>
      <div
        ref={floor}
        className="mt-2.5 box-content h-[560px] overflow-hidden border-b border-line phone:mt-1 phone:h-[312px]"
      >
        <canvas
          ref={canvas}
          role="img"
          aria-label="The same guests, waiting"
          className={`block size-full transition-opacity duration-500 select-none ${loaded ? "" : "opacity-0"}`}
        />
      </div>
    </section>
  );
}
