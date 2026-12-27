import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import type { Crowd, Member } from "@/lib/crowd";
import { useLater, useReducedMotion } from "@/lib/hooks";
import { mix, seededRandom } from "@/lib/math";
import { useCrowd } from "./use-crowd";

export type Bracket = { member: Member; left: number; top: number; width: number; height: number };

type Timer = ReturnType<typeof setTimeout>;

// The game in the crowd: find Radio by eye, or let a selfie do it
export function useFindRadio() {
  const later = useLater();
  const still = useReducedMotion();

  const [intro, setIntro] = useState(true); // until the visitor starts looking
  const [asked, setAsked] = useState(0); // how many bubbles are up
  const [seconds, setSeconds] = useState<number | null>(null); // since they started looking
  const [bracket, setBracket] = useState<Bracket | null>(null);
  const [found, setFound] = useState<"eye" | "selfie" | null>(null);
  const [cardOpen, setCardOpen] = useState(false); // a moment after that

  const portraitRef = useRef<HTMLSpanElement>(null); // the bracket on the card's picture
  const startedAt = useRef<number>(null); // when they started looking
  const aimedAt = useRef<Member>(null); // who the bracket is on
  const pointedAt = useRef<Member>(null); // who the pointer is on
  const celebrating = useRef(false); // everybody looks at Radio, not at the pointer
  const dwellTimer = useRef<Timer>(undefined);
  const lookBackTimer = useRef<Timer>(undefined);
  const lastCheer = useRef(-Infinity);

  const dropBracket = useCallback(() => {
    aimedAt.current = null;
    pointedAt.current = null;
    setBracket(null);
  }, []);

  // Also when everybody has come to rest, because a face moves when its owner turns
  const moveBracket = useCallback((crowd: Crowd) => {
    const member = aimedAt.current;
    if (member) setBracket({ member, ...boxAround(crowd, member) });
  }, []);

  const { crowdRef, floorRef, canvasRef, wordsRef, cardRef, ready, count, bubbles, placeCrowd } =
    useCrowd({ still, onPlace: dropBracket, onRest: moveBracket });

  // They are busy with their party. Then they notice you, and start asking
  useEffect(() => {
    if (!ready || !intro) return;
    const delays = still ? [0, 0, 0] : [2300, 3150, 4000];
    const timers = delays.map((ms, i) => setTimeout(() => setAsked(i + 1), ms));
    timers.push(setTimeout(() => crowdRef.current?.look("you"), 1100));
    return () => timers.forEach(clearTimeout);
  }, [ready, intro, still, crowdRef]);

  const counting = seconds !== null && !found;
  useEffect(() => {
    if (!counting) return;
    const timer = setInterval(() => setSeconds((now) => (now ?? 0) + 1), 1000);
    return () => clearInterval(timer);
  }, [counting]);

  function aimAt(crowd: Crowd, member: Member) {
    const first = !aimedAt.current;
    aimedAt.current = member;
    if (!first || still || !portraitRef.current || !floorRef.current) {
      moveBracket(crowd);
      return;
    }
    // The first time, the bracket leaves the picture on the card and flies into the crowd
    const floorTop = floorRef.current.getBoundingClientRect().top;
    const { left, top, width, height } = portraitRef.current.getBoundingClientRect();
    setBracket({ member, left, top: top - floorTop, width, height });
    later(30, () => moveBracket(crowd));
  }

  // The pointer moved over the crowd, or pressed on somebody
  function point(event: PointerEvent, pressed: boolean) {
    const crowd = crowdRef.current;
    const floor = floorRef.current;
    if (!crowd?.ready || !floor) return;
    const x = event.clientX;
    const y = event.clientY - floor.getBoundingClientRect().top;
    if (!celebrating.current) {
      clearTimeout(lookBackTimer.current);
      crowd.look({ x, y });
      if (pressed) lookBackTimer.current = later(2600, () => crowd.look("you"));
    }

    if (found || y < 0 || cardRef.current?.contains(event.target as Node)) return;
    const member = crowd.memberAt(x, y, pressed ? 60 : 30);
    if (!member) return;
    setIntro(false);
    if (startedAt.current === null) {
      startedAt.current = performance.now();
      setSeconds(0);
    }
    if (member !== aimedAt.current) aimAt(crowd, member);
    if (member !== pointedAt.current) {
      pointedAt.current = member;
      clearTimeout(dwellTimer.current);
      if (member.star) dwellTimer.current = later(380, () => win("eye"));
    }
    if (member.star && pressed) win("eye");
  }

  function leave() {
    clearTimeout(dwellTimer.current);
    pointedAt.current = null;
    if (celebrating.current) return;
    clearTimeout(lookBackTimer.current);
    lookBackTimer.current = later(700, () => crowdRef.current?.look("you"));
  }

  function win(how: "eye" | "selfie") {
    const crowd = crowdRef.current;
    const radio = crowd?.members.find((member) => member.star);
    if (found || !crowd || !radio) return;
    setIntro(false);
    // A selfie can also find Radio before anybody started looking
    if (startedAt.current !== null) {
      setSeconds(Math.max(1, Math.round((performance.now() - startedAt.current) / 1000)));
    }
    setFound(how);
    aimAt(crowd, radio);
    const flight = how === "eye" ? 260 : 680;
    later(still ? 0 : flight, () => setCardOpen(true));

    // Everybody turns to the one who was found
    celebrating.current = true;
    later(how === "eye" ? 0 : 300, () => {
      crowd.look({ member: radio });
      crowd.hop(radio, 2.6, 760);
    });
    clearTimeout(dwellTimer.current);
    clearTimeout(lookBackTimer.current);
    lookBackTimer.current = later(3600, () => {
      celebrating.current = false;
      crowd.look("you");
    });
  }

  function playAgain() {
    const crowd = crowdRef.current;
    if (!crowd) return;
    clearTimeout(lookBackTimer.current);
    celebrating.current = false;
    dropBracket();
    setFound(null);
    setCardOpen(false);
    startedAt.current = null;
    setSeconds(null);

    // A new crowd with Radio somewhere else, once the card has closed
    crowd.seed += 7;
    const random = seededRandom(crowd.seed);
    crowd.star = { x: mix(0.3, 0.9, random()), y: mix(0.4, 0.66, random()) };
    later(still ? 0 : 620, () => {
      placeCrowd();
      crowd.look("you", true);
      crowd.hopAll(2.2, 0.25);
    });
  }

  // A wave of hops that starts under the red button, but not too often
  function cheer() {
    const crowd = crowdRef.current;
    const now = performance.now();
    if (!crowd?.ready || !floorRef.current || now - lastCheer.current < 2200) return;
    lastCheer.current = now;
    crowd.hopAll(2.5, 0.42, floorRef.current.offsetWidth * 0.72);
  }

  return {
    floorRef,
    canvasRef,
    wordsRef,
    cardRef,
    portraitRef,
    ready,
    count,
    bubbles,
    bubblesUp: intro ? asked : 0,
    bracket,
    seconds,
    found,
    cardOpen,
    point,
    leave,
    win,
    playAgain,
    cheer,
  };
}

// Room for the bracket's own corners round a small face
function boxAround(crowd: Crowd, member: Member) {
  const [left, top, right, bottom] = crowd.faceOf(member);
  const pad = Math.max(5, member.size * 0.1);
  const width = Math.max(40, right - left + pad * 2);
  const height = Math.max(40, bottom - top + pad * 2);
  return { left: (left + right - width) / 2, top: (top + bottom - height) / 2, width, height };
}
