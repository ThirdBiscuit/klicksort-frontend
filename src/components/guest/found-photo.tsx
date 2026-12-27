import { Corners } from "@/components/ui/corners";
import { Photo } from "@/components/ui/pictures";
import { faceIn, frameAround, ratioOf } from "@/lib/photos";
import { TABS, YOU } from "./sample-event";
import { NameOnPhoto } from "./screen-parts";

const BEST = TABS[0].photos[0];
const YOUR_FACE = faceIn(BEST, YOU)!;

// Your face in the selfie. The selfie stands in the middle and is as high as the photo,
// so this is where the face is on the photo
const SELFIE_SHARE = ratioOf("booth") / ratioOf(BEST);
const selfieFace = faceIn("booth", YOU)!;
const onPhoto = (x: number) => 0.5 + (x - 0.5) * SELFIE_SHARE;
const SELFIE_FACE = {
  ...selfieFace,
  left: onPhoto(selfieFace.left),
  right: onPhoto(selfieFace.right),
};

// Your selfie, and then the best photo of you. The corners fly from one face to the other
export function FoundPhoto({ found, onOpen }: { found: boolean; onOpen: () => void }) {
  return (
    <div className="@container relative mx-auto mt-1.5 aspect-3/2 w-[min(720px,100cqw-524px)] flex-none tab:mt-[18px] tab:w-[min(600px,100cqw-40px)]">
      <div
        className={`absolute inset-y-0 left-1/2 -translate-x-1/2 transition-opacity duration-240 ease-[ease] ${found ? "opacity-0" : ""}`}
        style={{ aspectRatio: ratioOf("booth") }}
      >
        <Photo
          id="booth"
          alt="Your selfie. Sample guest: Radio, in front of balloons."
          className="rounded-[28px] tab:rounded-[22px]"
        />
      </div>
      <button
        type="button"
        disabled={!found}
        aria-label="Open this photo of you"
        onClick={onOpen}
        className={`absolute inset-0 cursor-pointer rounded-[28px] shadow-[0_26px_50px_-30px_var(--shade)] outline-offset-5 transition-[opacity,scale] duration-[260ms,560ms] ease-[ease,var(--ease-out)] ring-focus motion-reduce:transition-none tab:rounded-[22px] ${found ? "" : "scale-90 opacity-0 motion-reduce:scale-100"}`}
      >
        <Photo id={BEST} className="rounded-[28px] tab:rounded-[22px]" />
        <NameOnPhoto photo={BEST} className="text-[clamp(13px,round(3.6cqw,1px),24px)]" />
      </button>
      <span
        aria-hidden="true"
        style={frameAround(found ? YOUR_FACE : SELFIE_FACE, 0, 0)}
        className="pointer-events-none absolute transition-[left,top,width,height] duration-680 ease-out motion-reduce:transition-none"
      >
        {/* Some room around the face, that grows with it */}
        <span className="absolute inset-0 m-[min(-7px,-9%)]">
          <Corners tone="red" />
        </span>
      </span>
    </div>
  );
}
