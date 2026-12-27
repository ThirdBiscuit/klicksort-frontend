import { Button } from "@/components/ui/button";
import { EyeBadge } from "@/components/ui/eyes";
import { Photo } from "@/components/ui/pictures";
import { BackButton } from "@/components/ui/text-link";
import { usePageWidth, usePhone, useTab } from "@/lib/hooks";
import { commas } from "@/lib/math";
import { photoRows, type PhotoTile } from "@/lib/photo-rows";
import { photoAlt, type PhotoId } from "@/lib/photos";
import { EVENT, type HostFolder } from "./host-event";
import { Title } from "./title";

type Props = {
  folder: HostFolder;
  onHide: (hidden: PhotoId[]) => void; // all the photos nobody can see from now on
  onBack: () => void;
};

// The photos in one folder. The host taps the ones nobody should see
export function OpenFolder({ folder, onHide, onBack }: Props) {
  const { name, count, photos, hidden } = folder;
  const rows = useRows(photos);

  let status = "Tap a photo to hide it from every guest.";
  if (hidden.length === 1) status = "1 photo hidden from every guest.";
  if (hidden.length > 1) status = `${hidden.length} photos hidden from every guest.`;

  function toggle(id: PhotoId) {
    onHide(hidden.includes(id) ? hidden.filter((other) => other !== id) : [...hidden, id]);
  }

  return (
    <>
      <BackButton onClick={onBack} className="-mt-2 mb-1 leading-[normal]">
        {EVENT.name}
      </BackButton>
      <Title small>{name}</Title>
      <p role="status" className="mt-2.5 mb-5 text-note leading-[1.35] text-pretty text-soft">
        {status}
      </p>
      <div className="grid gap-2">
        {rows.map((row) => (
          <div key={row[0].id} className="flex gap-2">
            {row.map((photo) => (
              <PhotoButton
                key={photo.id}
                photo={photo}
                hidden={hidden.includes(photo.id)}
                onClick={() => toggle(photo.id)}
              />
            ))}
          </div>
        ))}
      </div>
      <Button variant="outline" className="mt-5 w-full">
        Show the other {commas(count - photos.length)}
      </Button>
    </>
  );
}

// The same sums as in the classes of the page's column
function useRows(photos: PhotoId[]) {
  const page = usePageWidth();
  const tab = useTab();
  const phone = usePhone();
  if (!tab) return photoRows(photos, Math.min(1160, page - 64), 270, 8);
  return photoRows(photos, Math.min(620, page - 40), phone ? 170 : 220, 8);
}

type PhotoButtonProps = { photo: PhotoTile; hidden: boolean; onClick: () => void };

function PhotoButton({ photo, hidden, onClick }: PhotoButtonProps) {
  const { id, width, height } = photo;
  return (
    <button
      type="button"
      aria-pressed={hidden}
      aria-label={`${hidden ? "Show again" : "Hide"}: ${photoAlt(id)}`}
      onClick={onClick}
      style={{ width, height }}
      className="relative flex-none cursor-pointer rounded-xl outline-offset-2 ring-focus focus-visible:z-2 focus-visible:outline-4!"
    >
      <Photo
        id={id}
        small={width < 260}
        className={`rounded-xl transition-opacity duration-200 ${hidden ? "opacity-22" : ""}`}
      />
      <EyeBadge open={!hidden} className="absolute right-2 bottom-2 ring-2 ring-white" />
    </button>
  );
}
