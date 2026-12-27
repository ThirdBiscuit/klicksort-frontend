import { useCallback, useEffect, useRef, useState } from "react";
import { Crowd, type Member } from "@/lib/crowd";

// What the guests keep asking, and where in the crowd they stand, in shares of its size
const QUESTIONS = [
  { text: "Photos kab milenge?", x: 0.5, y: 0.4 },
  { text: "Link khul nahi raha", x: 0.79, y: 0.5 },
  { text: "Which folder am I in?", x: 0.2, y: 0.74 },
];
const PHONE_QUESTIONS = [
  { text: "Photos kab milenge?", x: 0.13, y: 0.1 },
  { text: "Link khul nahi raha", x: 0.88, y: 0.1 },
];

export type Bubble = {
  text: string;
  x: number;
  y: number;
  onRight: boolean; // the asker stands on the right, so the bubble points that way
  anchor: number; // which point of the bubble is at x, in percent
};

type Options = {
  still: boolean;
  onPlace: () => void; // everybody has a new place, and maybe a new name
  onRest: (crowd: Crowd) => void;
};

// The crowd under the headline. It stands on all of the floor, but not behind
// the words or the card
export function useCrowd({ still, onPlace, onRest }: Options) {
  const floorRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wordsRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const crowdRef = useRef<Crowd>(null);
  const [ready, setReady] = useState(false);
  const [count, setCount] = useState(300);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);

  const placeCrowd = useCallback(() => {
    const crowd = crowdRef.current;
    const floor = floorRef.current;
    if (!crowd || !floor || !wordsRef.current || !cardRef.current) return;
    const { offsetWidth: width, offsetHeight: height } = floor;
    const phone = width <= 720;
    const floorTop = floor.getBoundingClientRect().top;
    const wordsBottom = wordsRef.current.getBoundingClientRect().bottom - floorTop;
    const card = cardRef.current.getBoundingClientRect();
    const cardTop = card.top - floorTop;

    // 404 by 170, or 122 high on a phone, is the closed card. The open one may cover guests
    const far = Infinity;
    const clear = phone
      ? [[-far, -far, far, cardTop + 122 + 60]]
      : [
          [-far, -far, far, Math.max(wordsBottom + 12, cardTop + 4)],
          [-far, -far, card.left + 404 + 16, cardTop + 170 + 16],
        ];
    crowd.stand(width, height, clear);
    setCount(crowd.members.length);
    setBubbles(placeBubbles(crowd, width, phone));
    onPlace();
  }, [onPlace]);

  useEffect(() => {
    const floor = floorRef.current;
    const canvas = canvasRef.current;
    if (!floor || !canvas) return;
    const phone = floor.offsetWidth <= 720;
    const crowd = new Crowd(canvas, {
      still,
      small: phone,
      count: phone ? 100 : 300,
      front: phone ? 86 : 118,
      pad: phone ? 40 : 54,
      seed: 11,
      star: phone ? { x: 0.62, y: 0.52 } : { x: 0.655, y: 0.47 },
    });
    crowd.onRest = () => onRest(crowd);
    crowdRef.current = crowd;
    void crowd.load().then(() => {
      if (crowd.ready) setReady(true);
    });

    // Places everybody at the start, and again when the page has settled at another width
    let placedAt = 0;
    let timer: ReturnType<typeof setTimeout>;
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (floor.offsetWidth === placedAt) return;
        placedAt = floor.offsetWidth;
        placeCrowd();
      }, 30);
    });
    observer.observe(floor);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      crowd.destroy();
    };
  }, [still, onRest, placeCrowd]);

  return { crowdRef, floorRef, canvasRef, wordsRef, cardRef, ready, count, bubbles, placeCrowd };
}

// Each question goes above the head of somebody whose face is in view
function placeBubbles(crowd: Crowd, width: number, phone: boolean) {
  const bubbles: Bubble[] = [];
  const asking: Member[] = [];
  for (const { text, x, y } of phone ? PHONE_QUESTIONS : QUESTIONS) {
    const guest = crowd.memberNear(x, y, asking);
    if (!guest) continue;
    asking.push(guest);
    const onRight = guest.x > width * 0.62;
    if (phone) {
      // At the edge of the page, above everybody who stands there
      const bubbleWidth = text.length * 8 + 30;
      const start = onRight ? width - 12 - bubbleWidth : 12;
      const top = highestHead(crowd, start, start + bubbleWidth);
      const edge = onRight ? { x: width - 12, anchor: 100 } : { x: 12, anchor: 0 };
      bubbles.push({ text, onRight, y: top - 8, ...edge });
    } else {
      const top = crowd.outlineOf(guest)[1];
      const x = guest.x + (onRight ? 0.1 : -0.1) * guest.size;
      bubbles.push({ text, onRight, x, y: top - 8, anchor: onRight ? 86 : 14 });
    }
  }
  return bubbles;
}

function highestHead(crowd: Crowd, from: number, to: number) {
  const heads = crowd.members
    .map((member) => crowd.outlineOf(member))
    .filter(([left, , right]) => right > from && left < to);
  return Math.min(...heads.map(([, top]) => top));
}
