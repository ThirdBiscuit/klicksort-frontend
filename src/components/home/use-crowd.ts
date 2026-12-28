import { useCallback, useEffect, useRef, useState } from "react";
import { Crowd, type Floor } from "@/lib/crowd";

// Room between the guests, so every face is easy to see
const WIDE_FLOOR: Floor = { rows: 4, front: 122, foot: 45, lift: 4.6, gap: 2.32, depth: 2.3 };
const PHONE_FLOOR: Floor = { rows: 4, front: 82, foot: 26, lift: 7.8, gap: 2.1, depth: 2.1 };

type Options = {
  still: boolean;
  onPlace: () => void; // everybody has a new place, and maybe a new name
  onRest: (crowd: Crowd) => void;
};

// The crowd under the headline
export function useCrowd({ still, onPlace, onRest }: Options) {
  const floorRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const crowdRef = useRef<Crowd>(null);
  const [ready, setReady] = useState(false);

  const placeCrowd = useCallback(() => {
    const crowd = crowdRef.current;
    const floor = floorRef.current;
    if (!crowd || !floor) return;
    crowd.floor = floor.offsetWidth <= 720 ? PHONE_FLOOR : WIDE_FLOOR;
    crowd.stand(floor.offsetWidth, floor.offsetHeight);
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
      seed: 11,
      star: phone ? { x: 0.62, y: 0.7 } : { x: 0.655, y: 0.6 },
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

  return { crowdRef, floorRef, canvasRef, ready, placeCrowd };
}
