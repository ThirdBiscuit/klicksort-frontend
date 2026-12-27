import Image from "next/image";
import type { Guest } from "@/lib/guests";
import { photoAlt, photoSrc, ratioOf, type PhotoId } from "@/lib/photos";

// The pictures are WebP files saved in the sizes we need, so Next.js doesn't have to resize them

type PhotoProps = {
  id: PhotoId;
  small?: boolean; // for photos shown less than 260px wide
  alt?: string;
  className?: string;
};

// One of the event's photos. It fills its parent
export function Photo({ id, small, alt = photoAlt(id), className = "" }: PhotoProps) {
  return (
    <Image
      unoptimized
      src={photoSrc(id, small)}
      alt={alt}
      width={Math.round(720 * ratioOf(id))}
      height={720}
      className={`block size-full ${className}`}
    />
  );
}

// A guest's face in a circle
export function Avatar({ guest, className = "size-[34px]" }: { guest: Guest; className?: string }) {
  return (
    <span aria-hidden="true" className={`block flex-none overflow-hidden rounded-full ${className}`}>
      <Image
        unoptimized
        src={`/img/f-${guest}-s.webp`}
        alt=""
        width={160}
        height={200}
        className="block size-full origin-[50%_64%] scale-135 object-cover"
      />
    </span>
  );
}

// The round picture of somebody who signed in. Camera stands for your studio
export function AccountPicture({
  who,
  className = "size-10",
}: {
  who: Guest | "camera";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`block flex-none overflow-hidden rounded-full bg-[#ded7c9] ${className}`}
    >
      <Image
        unoptimized
        src={`/img/f-${who}-s.webp`}
        alt=""
        width={160}
        height={200}
        className="block size-full origin-[50%_62%] scale-130 object-cover"
      />
    </span>
  );
}
