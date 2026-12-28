"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import type { Crowd } from "@/lib/crowd";
import { PARTY_SIZE } from "@/lib/guests";
import { useLater, usePageWidth, usePhone, useSeen } from "@/lib/hooks";
import { useParty } from "@/lib/party";
import { routes } from "@/lib/routes";
import { aroundTheWords, atTheEdges, EDGE_KINDS, photoFor } from "./start-guests";

// Always three lines, so nothing jumps when the words change
const WAITING = ["Your guests are", "waiting for", "their photos"];
const SORTED = ["Sorted.", "Nobody’s asking", "you now."];

export function Start() {
  const phone = usePhone();
  const width = usePageWidth();
  const later = useLater();
  const sentBefore = useRef(false);
  const askedEarly = useRef(false); // the link was asked for before the guests were there
  const [gathered, setGathered] = useState(false);
  const [status, setStatus] = useState<"waiting" | "sending" | "sorted">("waiting");
  const [served, setServed] = useState(0); // how many guests have their photos
  const { canvas, crowd } = useParty({
    arrange: phone ? aroundTheWords : atTheEdges,
    kinds: EDGE_KINDS,
    view: 4000,
    lightOnPhones: true,
    onReady: gather,
  });

  function gather(party: Crowd) {
    setGathered(true);
    if (askedEarly.current) sendLink();
    else party.look("party", true);
  }

  // They notice you when the section comes into view. Then the link goes out once by
  // itself, and after that the button is yours
  const section = useSeen<HTMLElement>(0.35, () => {
    later(700, () => crowd.current?.look("you"));
    later(crowd.current?.still ? 0 : 2400, () => {
      if (!sentBefore.current) sendLink();
    });
  });

  function sendLink() {
    const party = crowd.current;
    askedEarly.current = !party?.ready;
    if (!party?.ready) return;
    sentBefore.current = true;
    setStatus("sending");
    setServed(0);
    const countPhotos = (count: number) => {
      const all = party.members.length;
      setServed(Math.round((count / all) * PARTY_SIZE));
      if (count < all) return;
      later(party.still ? 0 : 1300, () => {
        party.look("party");
        setStatus("sorted");
      });
    };
    party.givePhotos(photoFor, countPhotos, { stay: true });
  }

  function waitAgain() {
    setStatus("waiting");
    crowd.current?.takePhotosBack();
    crowd.current?.look("you");
  }

  // On another width they get new places, and whoever has no photo there gets it again
  const carryOn = useEffectEvent(() => {
    if (status !== "waiting" && crowd.current?.members.some(({ card }) => !card)) sendLink();
  });
  useEffect(() => {
    const timer = setTimeout(() => carryOn(), 100);
    return () => clearTimeout(timer);
  }, [width]);

  return (
    <section
      ref={section}
      aria-label="Start"
      className="relative mt-20 min-h-[900px] border-b border-line pt-[250px] text-center phone:mt-0 phone:min-h-0 phone:pt-[272px] phone:pb-[344px]"
    >
      <canvas
        ref={canvas}
        role="img"
        aria-label={
          status === "sorted"
            ? "The same guests, each with a photo of themselves"
            : "The same guests, waiting"
        }
        className={`absolute inset-0 size-full transition-opacity duration-500 select-none ${gathered ? "" : "opacity-0"}`}
      />
      <div className="wrap relative">
        <h2
          aria-live="polite"
          className="text-[clamp(44px,5.9cqw,84px)] leading-[0.96] font-bold tracking-[-0.024em] phone:text-[12.6cqw] phone:leading-[0.97]"
        >
          {(status === "sorted" ? SORTED : WAITING).map((line) => (
            <span key={line} className="block">
              {line}{" "}
            </span>
          ))}
        </h2>
        <p
          role="status"
          className="mt-6 leading-[1.45] text-pretty text-soft tabular-nums phone:mt-[18px]"
        >
          {status === "waiting"
            ? "Go on, send them the link."
            : `${served} of ${PARTY_SIZE} guests have their photos`}
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3 phone:mt-[26px] phone:gap-2">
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
    </section>
  );
}
