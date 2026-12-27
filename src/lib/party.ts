import { useEffect, useEffectEvent, useRef } from "react";
import { Crowd, type Arrange, type Kind } from "./crowd";

type Options = {
  arrange: Arrange; // where everybody stands. Give it another function to move them
  kinds?: Kind[]; // who is coming
  view?: number; // how far back you stand
  sharp?: boolean; // bigger pictures where there are any
  lightOnPhones?: boolean; // smaller pictures on phones
  onReady: (crowd: Crowd) => void; // the pictures are there
};

const asks = (query: string) => window.matchMedia(query).matches;

// A few guests with places of their own. Put `canvas` on a canvas that has a size,
// and talk to the guests through `crowd`
export function useParty({ arrange, onReady, lightOnPhones = false, ...options }: Options) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const crowd = useRef<Crowd>(null);

  const gather = useEffectEvent((box: HTMLCanvasElement) => {
    const party = new Crowd(box, {
      ...options,
      arrange,
      still: asks("(prefers-reduced-motion: reduce)"),
      small: lightOnPhones && asks("(width <= 720px)"),
    });
    party.stand(box.clientWidth, box.clientHeight);
    void party.load().then(() => {
      if (party.ready) onReady(party);
    });
    return party;
  });

  useEffect(() => {
    const box = canvas.current;
    if (!box) return;
    const party = gather(box);
    crowd.current = party;
    const observer = new ResizeObserver(() => {
      const { clientWidth: width, clientHeight: height } = box;
      if (width && (width !== party.width || height !== party.height)) party.stand(width, height);
    });
    observer.observe(box);
    return () => {
      observer.disconnect();
      party.destroy();
      crowd.current = null;
    };
  }, []);

  useEffect(() => {
    const party = crowd.current;
    if (!party || party.arrange === arrange) return;
    party.arrange = arrange;
    party.stand(party.width, party.height);
  }, [arrange]);

  return { canvas, crowd };
}

// Where the pointer is on an element, in pixels from its top left corner
export function pointOn(event: { clientX: number; clientY: number; currentTarget: Element }) {
  const { left, top } = event.currentTarget.getBoundingClientRect();
  return { x: event.clientX - left, y: event.clientY - top };
}
