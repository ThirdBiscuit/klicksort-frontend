import { Corners } from "@/components/ui/corners";
import { Photo } from "@/components/ui/pictures";
import { faceIn, frameAround } from "@/lib/photos";
import { CameraScreen } from "./camera-screen";
import { YOU } from "./sample-event";
import { useOneByOne } from "./use-one-by-one";

const YOUR_FACE = faceIn("booth", YOU)!;
const FAR = frameAround(YOUR_FACE, 0.17, 0.12);
const NEAR = frameAround(YOUR_FACE, 0.05, 0.03);
const FOCUSING = [FAR, NEAR]; // the corners open, and close in on your face

export function SelfieScreen({ onTake, onCancel }: { onTake: () => void; onCancel: () => void }) {
  const frame = useOneByOne(NEAR, FOCUSING, 30, 700);

  return (
    <CameraScreen
      title="Look at the camera"
      text="Good light, no sunglasses. If you’re asked about the camera, choose Allow."
      onCancel={onCancel}
      button={
        <button
          type="button"
          onClick={onTake}
          className="flex cursor-pointer flex-col items-center gap-2.5 text-note leading-none font-semibold outline-offset-8 ring-focus focus-visible:rounded-xl focus-visible:outline-white"
        >
          <span className="size-[78px] rounded-full border-5 border-white bg-[#d63f26] shadow-[inset_0_0_0_4px_var(--bg)]" />
          Take photo
        </button>
      }
    >
      <Photo
        id="booth"
        alt="Your camera. Sample guest: Radio, in front of balloons."
        className="rounded-[36px]"
      />
      <span
        aria-hidden="true"
        style={frame}
        className="absolute transition-[left,top,width,height] duration-620 ease-out"
      >
        <Corners />
      </span>
    </CameraScreen>
  );
}
