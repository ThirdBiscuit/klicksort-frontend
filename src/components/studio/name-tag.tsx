import Image from "next/image";
import { useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { clamp } from "@/lib/math";
import { nameColor, ratioOf, type PhotoId } from "@/lib/photos";
import { SPOTS, type NameSpot } from "./name-spots";

// What goes on the photos, and how
export type NameStyle = {
  kind: "words" | "logo";
  name: string;
  size: number; // in percent
  strength: number; // in percent
};

type Props = {
  photo: PhotoId;
  look: NameStyle;
  spot: NameSpot;
  onSpotChange: (spot: NameSpot) => void;
};

// All in pixels, from the photo's top left corner
type Drag = {
  x: number;
  y: number;
  width: number;
  height: number;
  roomX: number; // how far it can go
  roomY: number;
  zeroX: number; // where the pointer would be if x were 0
  zeroY: number;
};

const ARROWS: Record<string, { across?: number; down?: number }> = {
  ArrowLeft: { across: 0 },
  ArrowRight: { across: 1 },
  ArrowUp: { down: 0 },
  ArrowDown: { down: 1 },
};

// The name or logo on a photo. You can drag it, and it goes to the nearest spot.
// The photo around it has to be a size container
export function NameTag({ photo, look, spot, onSpotChange }: Props) {
  const [drag, setDrag] = useState<Drag | null>(null);
  const nearest = drag ? nearestSpot(drag) : spot;

  function grab(event: PointerEvent<HTMLButtonElement>) {
    const tag = event.currentTarget;
    tag.setPointerCapture(event.pointerId);
    const { left, top, width, height } = tag.getBoundingClientRect();
    const around = tag.parentElement!.getBoundingClientRect();
    const x = left - around.left;
    const y = top - around.top;
    setDrag({
      x,
      y,
      width,
      height,
      roomX: around.width - width,
      roomY: around.height - height,
      zeroX: event.clientX - x,
      zeroY: event.clientY - y,
    });
  }

  function move(event: PointerEvent) {
    if (!drag) return;
    const x = clamp(event.clientX - drag.zeroX, 0, drag.roomX);
    const y = clamp(event.clientY - drag.zeroY, 0, drag.roomY);
    setDrag({ ...drag, x, y });
  }

  function drop() {
    onSpotChange(nearest);
    setDrag(null);
  }

  function nudge(event: KeyboardEvent) {
    const arrow = ARROWS[event.key];
    if (!arrow) return;
    event.preventDefault();
    // From the middle it goes to the bottom or to the right, if the arrow doesn't say
    const from = spot.id === "mid" ? { across: 1, down: 1 } : spot;
    const to = { across: from.across, down: from.down, ...arrow };
    onSpotChange(SPOTS.find(({ across, down }) => across === to.across && down === to.down)!);
  }

  // The letters grow with the photo
  const fontSize = `round(clamp(11px, ${(0.047 * look.size) / Math.sqrt(ratioOf(photo))}cqw, 90px), 1px)`;

  return (
    <div className="absolute inset-0 [--end:0px] [--side:max(8px,1.6cqw)] @min-[700px]:[--end:var(--side)]">
      {drag &&
        SPOTS.map((goal) => (
          <span
            key={goal.id}
            aria-hidden="true"
            style={{ ...placeOf(goal), width: drag.width, height: drag.height }}
            className={`absolute rounded-[14px] border-2 border-dashed border-current transition-opacity duration-160 ${goal === nearest ? "" : "opacity-50"} ${nameColor(photo, goal.id)}`}
          />
        ))}
      <button
        type="button"
        aria-label={`Your name, ${spot.name}. Move it with the arrow keys`}
        onPointerDown={grab}
        onPointerMove={move}
        onPointerUp={drop}
        onPointerCancel={drop}
        onKeyDown={nudge}
        style={{
          ...(drag ? { left: drag.x, top: drag.y } : placeOf(spot)),
          fontSize,
          opacity: look.strength / 100,
        }}
        className={`absolute flex cursor-grab touch-none items-center justify-center rounded-xl px-2.5 py-1.5 leading-none font-bold tracking-[-0.014em] whitespace-nowrap outline-offset-2 ring-focus focus-visible:outline-white phone:min-h-11 phone:min-w-11 ${drag ? "" : "transition-[left,top,translate] duration-320 ease-out motion-reduce:transition-none"} ${nameColor(photo, nearest.id)}`}
      >
        {look.kind === "words" ? (
          look.name.trim() || "Your Studio"
        ) : (
          <Image
            unoptimized
            src="/img/c-camera.webp"
            alt=""
            width={860}
            height={860}
            className="pointer-events-none h-[round(2.7em,1px)] w-auto max-w-none"
          />
        )}
      </button>
    </div>
  );
}

function nearestSpot({ x, y, roomX, roomY }: Drag) {
  const far = ({ across, down }: NameSpot) => Math.hypot(across * roomX - x, down * roomY - y);
  return SPOTS.reduce((best, spot) => (far(spot) < far(best) ? spot : best));
}

// --side and --end are the room it keeps to the edges of the photo
const placeOf = ({ across, down }: NameSpot): CSSProperties => ({
  left: `calc(var(--side) + ${across} * (100% - 2 * var(--side)))`,
  top: `calc(var(--end) + ${down} * (100% - 2 * var(--end)))`,
  translate: `${across * -100}% ${down * -100}%`,
});
