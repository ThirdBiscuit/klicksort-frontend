"use client";

import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { Button } from "@/components/ui/button";
import type { Crowd, Member } from "@/lib/crowd";
import { useLater, usePageWidth, usePhone } from "@/lib/hooks";
import { pointOn, useParty } from "@/lib/party";
import {
  countPhotos,
  nextPhoto,
  PARADE_KINDS,
  phoneLine,
  towardsCouple,
  wideLine,
} from "./parade-guests";

// The groom arrives with his side, and then every guest holds up a photo of themselves
export function Parade() {
  const phone = usePhone();
  const width = usePageWidth();
  const later = useLater();
  const photosUp = useRef(false);
  const [pointedAt, setPointedAt] = useState<Member | null>(null);
  const [status, setStatus] = useState("Tap a guest for another of their photos.");
  const { canvas, crowd } = useParty({
    arrange: phone ? phoneLine : wideLine,
    kinds: PARADE_KINDS,
    onReady: arrive,
  });

  function arrive(party: Crowd) {
    party.look(towardsCouple(party), true);
    const groomsSide = party.members.filter(({ x }) => x < party.width / 2);
    party.walkIn(groomsSide, party.width * -0.62, party.width * 0.36, {
      onAllHere: () => {
        party.look(towardsCouple(party));
        later(party.still ? 0 : 420, () => showPhotos(party));
      },
    });
  }

  // A photo for everyone who has none yet
  function showPhotos(party: Crowd) {
    photosUp.current = true;
    const only = party.members.filter(({ kind, card }) => kind !== "dhol" && !card);
    party.givePhotos(nextPhoto, undefined, { slowness: 0.9, only, stay: true });
  }

  // On another width they get new places, and whoever was still walking or waiting
  // for a photo stops. Turn a phone and there are even other guests
  const carryOn = useEffectEvent(() => {
    const party = crowd.current;
    setPointedAt(null);
    if (party?.ready && !party.members.some(({ walk }) => walk)) showPhotos(party);
  });
  useEffect(() => {
    const timer = setTimeout(() => carryOn(), 100);
    return () => clearTimeout(timer);
  }, [width]);

  function memberAt(event: MouseEvent) {
    const { x, y } = pointOn(event);
    return (photosUp.current && crowd.current?.memberAt(x, y, 24)) || null;
  }

  function pointAt(member: Member | null) {
    if (!crowd.current) return;
    setPointedAt(member);
    crowd.current.look(towardsCouple(crowd.current, member));
  }

  function followPointer(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    const member = memberAt(event);
    if (member !== pointedAt) pointAt(member);
  }

  function stopPointing() {
    if (pointedAt) pointAt(null);
  }

  function tap(event: MouseEvent) {
    const member = memberAt(event);
    if (!member) return;
    if (member.kind === "dhol") return playDhol();
    crowd.current?.givePhotos(nextPhoto, undefined, { slowness: 0, only: [member], stay: true });
    setStatus(countPhotos(member));
    pointAt(member); // also the same guest again: lifting the finger just took the name away
  }

  // Everybody hops, the ones next to the dhol first
  function playDhol() {
    const party = crowd.current;
    if (!party?.ready) return;
    party.hopAll(2.9, 0.42, party.members.find(({ kind }) => kind === "dhol")?.x);
    setStatus("The dhol players are in 96 photos. They didn’t stop all night.");
  }

  return (
    <>
      <div
        onPointerMove={followPointer}
        onPointerLeave={stopPointing}
        onClick={tap}
        className="relative -mt-[62px] h-[round(clamp(78px,9.05cqw,178px)*4.42,1px)] cursor-pointer touch-manipulation tab:mt-[18px] phone:mt-1 phone:h-[round(clamp(72px,22.6cqw,140px)*4.4,1px)]"
      >
        <canvas
          ref={canvas}
          role="img"
          aria-label="A baraat of everyday things with faces. Radio, the groom, arrives on a scooter, Cassette, the bride, is waiting, and every guest holds up a photo of themselves"
          className="block size-full"
        />
        {pointedAt && <NameTag guest={pointedAt} />}
      </div>
      <div className="wrap mt-3 flex flex-wrap items-center gap-x-[18px] gap-y-2.5">
        <Button variant="quiet" onClick={playDhol}>
          Play the dhol
        </Button>
        <p role="status" className="text-note leading-[1.35] text-pretty text-soft">
          {status}
        </p>
      </div>
    </>
  );
}

// Under the guest you point at, but never over the edge of the parade
function NameTag({ guest: { name, x, y, size } }: { guest: Member }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inline-flex h-[34px] -translate-x-1/2 items-center rounded-full bg-night px-3.5 text-note leading-none font-semibold whitespace-nowrap text-white transition-opacity duration-140 starting:opacity-0"
      style={{
        left: `clamp(96px, ${x}px, 100% - 96px)`,
        top: `min(${y + size * 0.1}px, 100% - 38px)`,
      }}
    >
      {name}
    </span>
  );
}
