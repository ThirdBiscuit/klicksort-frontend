import { useEffect, useEffectEvent, useRef, useState, type CSSProperties } from "react";
import { Corners } from "@/components/ui/corners";
import { Photo } from "@/components/ui/pictures";
import { useLater } from "@/lib/hooks";
import { commas } from "@/lib/math";
import { faceIn, frameAround, ratioOf } from "@/lib/photos";
import { YOU, type Tab } from "./sample-event";
import { BarButton, NameOnPhoto, Screen, WhiteButton } from "./screen-parts";

const SWIPE = 46; // pixels

type Props = {
  tab: Tab;
  index: number;
  onIndexChange: (index: number) => void;
  framed: boolean;
  onFramedChange: (framed: boolean) => void;
  onBack: () => void;
};

// One photo, as big as it can be
export function PhotoScreen({
  tab,
  index,
  onIndexChange,
  framed,
  onFramedChange,
  onBack,
}: Props) {
  const later = useLater();
  const swipeStart = useRef<number | null>(null);
  const [saved, setSaved] = useState(false);
  const { photos, count } = tab;
  const id = photos[index];
  const face = tab.id === "you" && faceIn(id, YOU);

  function step(by: number) {
    onIndexChange((index + by + photos.length) % photos.length);
    setSaved(false);
  }

  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "Escape") onBack();
  });
  useEffect(() => {
    const listen = (event: KeyboardEvent) => onKey(event);
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, []);

  function endSwipe(x: number) {
    if (swipeStart.current === null) return;
    const moved = x - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(moved) > SWIPE) step(moved < 0 ? 1 : -1);
  }

  function save() {
    setSaved(true);
    later(2000, () => setSaved(false));
  }

  return (
    <Screen dark>
      <header className="mx-8 flex h-[84px] flex-none items-center justify-between gap-3.5 tab:mx-5 tab:h-[62px]">
        <BarButton onClick={onBack}>Back</BarButton>
        <span className="font-semibold tabular-nums">
          {index + 1} of {commas(count)}
        </span>
        <BarButton aria-pressed={framed} onClick={() => onFramedChange(!framed)}>
          {framed ? "Hide frame" : "Point me out"}
        </BarButton>
      </header>

      {/* The arrows are next to the photo, or below it on smaller screens. Reading-flow lets
          the Tab key follow them there */}
      <div className="grid flex-1 [reading-flow:grid-rows] grid-cols-[56px_minmax(0,1fr)_56px] grid-rows-[minmax(300px,1fr)_auto] items-center gap-y-3.5 px-8 pb-[34px] tab:gap-x-2.5 tab:px-5 tab:pb-6">
        <div
          onPointerDown={(event) => (swipeStart.current = event.clientX)}
          onPointerUp={(event) => endSwipe(event.clientX)}
          className="col-start-2 row-start-1 flex size-full touch-pan-y items-center justify-center tab:col-span-3 tab:col-start-1"
        >
          <div
            style={{ "--ratio": ratioOf(id) } as CSSProperties}
            className="@container relative aspect-(--ratio) w-[min(100cqw-240px,660px*var(--ratio))] flex-none tab:w-[min(100cqw,620px*var(--ratio))] phone:w-[min(100cqw,600px*var(--ratio))]"
          >
            <Photo id={id} />
            {face && (
              <span
                aria-hidden="true"
                style={frameAround(face, 0.012, 0.02)}
                className={`absolute transition-opacity duration-180 ${framed ? "" : "opacity-0"}`}
              >
                <Corners />
              </span>
            )}
            <NameOnPhoto photo={id} className="text-[clamp(14px,round(3.6cqw,1px),26px)]" />
          </div>
        </div>
        <ArrowButton
          label="Previous photo"
          icon="M14.5 5 7.5 12l7 7"
          onClick={() => step(-1)}
          className="col-start-1"
        />
        <WhiteButton
          onClick={save}
          className="col-span-3 col-start-1 row-start-2 w-60 justify-self-center tab:col-span-1 tab:col-start-2 tab:w-full"
        >
          {saved ? "Saved" : "Save photo"}
        </WhiteButton>
        <ArrowButton
          label="Next photo"
          icon="M9.5 5l7 7-7 7"
          onClick={() => step(1)}
          className="col-start-3"
        />
      </div>
    </Screen>
  );
}

function ArrowButton({
  label,
  icon,
  onClick,
  className,
}: {
  label: string;
  icon: string;
  onClick: () => void;
  className: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`row-start-1 inline-flex size-14 cursor-pointer items-center justify-center rounded-full bg-white/14 outline-offset-2 ring-focus hover:bg-white/28 focus-visible:outline-white tab:row-start-2 tab:bg-line tab:outline-offset-3 tab:transition-[background-color] tab:duration-140 tab:hover:bg-[#45424e] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-6"
      >
        <path d={icon} />
      </svg>
    </button>
  );
}
