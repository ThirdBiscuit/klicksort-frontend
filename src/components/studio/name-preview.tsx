import { useState } from "react";
import { Photo } from "@/components/ui/pictures";
import { photoAlt, ratioOf, type PhotoId } from "@/lib/photos";
import type { NameSpot } from "./name-spots";
import { NameTag, type NameStyle } from "./name-tag";

const PHOTOS: PhotoId[] = ["group", "dance", "lawn", "booth"];
const MOST_HEIGHT = 560;

type Props = { look: NameStyle; spot: NameSpot; onSpotChange: (spot: NameSpot) => void };

// How the name looks on a few photos, pale ones and dark ones
export function NamePreview(props: Props) {
  const [photo, setPhoto] = useState(PHOTOS[0]);
  const ratio = ratioOf(photo);

  return (
    <div>
      <div
        className="@container relative mx-auto select-none"
        style={{ aspectRatio: ratio, maxWidth: MOST_HEIGHT * ratio }}
      >
        <Photo id={photo} className="pointer-events-none rounded-[22px] phone:rounded-[14px]" />
        <NameTag photo={photo} {...props} />
      </div>
      <div
        role="group"
        aria-label="Try it on another photo"
        className="mt-3.5 flex gap-2.5 phone:gap-2"
      >
        {PHOTOS.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === photo}
            aria-label={`Try it on: ${photoAlt(id).replace("Sample photo. ", "")}`}
            onClick={() => setPhoto(id)}
            style={{ aspectRatio: ratioOf(id) }}
            className={`h-[74px] flex-none cursor-pointer rounded-xl outline-offset-6 ring-focus phone:h-[52px] ${id === photo ? "ring-3 ring-ink ring-offset-3 ring-offset-bg" : ""}`}
          >
            <Photo id={id} small alt="" className="rounded-xl phone:rounded-[9px]" />
          </button>
        ))}
      </div>
      <p className="mt-3 mb-[1em] text-note leading-[1.38] text-pretty text-soft">
        {props.look.kind === "logo"
          ? "Drag your logo to a corner or the middle. Check it on a dark photo too."
          : "Drag your name to a corner or the middle. It turns black on pale photos."}
      </p>
    </div>
  );
}
