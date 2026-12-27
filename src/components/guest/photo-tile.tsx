import { Corners } from "@/components/ui/corners";
import { EyeBadge } from "@/components/ui/eyes";
import { Photo } from "@/components/ui/pictures";
import type { PhotoTile as Tile } from "@/lib/photo-rows";
import { faceIn, smallFrameAround } from "@/lib/photos";
import { YOU } from "./sample-event";

type Props = {
  photo: Tile;
  number: number;
  framed: boolean; // the corners around your face
  chosen?: boolean; // only when you are choosing
  onClick: () => void;
};

export function PhotoTile({ photo, number, framed, chosen, onClick }: Props) {
  const { id, width, height } = photo;
  const face = faceIn(id, YOU);
  const choosing = chosen !== undefined;

  let label = `Open photo ${number}`;
  if (choosing) label = `${chosen ? "Leave out" : "Choose"} photo ${number}`;

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={chosen}
      onClick={onClick}
      style={{ width, height }}
      className="relative flex-none cursor-pointer rounded-[14px] bg-blank -outline-offset-4 ring-focus focus-visible:z-2 focus-visible:outline-4 phone:rounded-[10px]"
    >
      <Photo id={id} small={width < 260} className="rounded-[14px] phone:rounded-[10px]" />
      {face && (
        <span
          aria-hidden="true"
          style={smallFrameAround(face, width, height, 6, 40)}
          className={`absolute transition-opacity duration-180 ${framed && !choosing ? "" : "opacity-0"}`}
        >
          <Corners small />
        </span>
      )}
      {choosing && (
        <EyeBadge
          open={chosen}
          className="absolute right-2 bottom-2 shadow-[0_0_0_2px_#fff]"
        />
      )}
    </button>
  );
}
