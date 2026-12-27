"use client";

import { useEffect, useRef, useState } from "react";
import sprites from "@/data/sprites.json";
import { clamp } from "@/lib/math";

export type CharacterName = keyof typeof sprites.characters;

// One big character that stands on the page and turns. It is a strip of pictures,
// and `frame` says which one to turn to: 0 is all the way left. Padlock and Trunk
// open instead of turning, from 0 (shut) to 6 (open)
export function Character({
  name,
  frame,
  label,
  className = "",
}: {
  name: CharacterName;
  frame: number;
  label: string;
  className?: string;
}) {
  const { frames, ratio } = sprites.characters[name];
  const last = frames - 1;
  const picture = useRef<HTMLDivElement>(null);
  const now = useRef({ frame, speed: 0 });
  const [first] = useState(frame);

  // A spring turns it to the new frame
  useEffect(() => {
    const target = clamp(frame, 0, last);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let request = 0;
    let before = 0;
    const tick = (time: number) => {
      const seconds = Math.min(34, before ? time - before : 16) / 1000;
      before = time;
      const state = now.current;
      state.speed += ((target - state.frame) * 95 - state.speed * 14.5) * seconds;
      state.frame += state.speed * seconds;
      const done = Math.abs(target - state.frame) < 0.03 && Math.abs(state.speed) < 0.1;
      if (still || done) now.current = { frame: target, speed: 0 };
      if (picture.current) {
        picture.current.style.backgroundPosition = placeOf(now.current.frame, last);
      }
      if (!still && !done) request = requestAnimationFrame(tick);
    };
    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);
  }, [frame, last]);

  return (
    <div
      ref={picture}
      role="img"
      aria-label={label}
      className={`bg-no-repeat ${className}`}
      style={{
        aspectRatio: ratio,
        backgroundImage: `url(/img/look-${name}.webp)`,
        backgroundSize: `${frames * 100}% 100%`,
        backgroundPosition: placeOf(first, last),
      }}
    />
  );
}

const placeOf = (frame: number, last: number) =>
  last ? `${(Math.round(clamp(frame, 0, last)) / last) * 100}% 0` : "0 0";

// The frame that looks at a point x pixels to the right of the character.
// `distance` is how far in front of it the point is
export function frameTowards(x: number, distance = 380) {
  return clamp(5 + (Math.atan2(x, distance) * 180) / Math.PI / 9, 0, 10);
}
