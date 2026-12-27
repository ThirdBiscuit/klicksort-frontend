import Image from "next/image";
import { GUEST_IDS, GUESTS } from "@/lib/guests";

// Camera isn't a guest, but it belongs in the picture
const CAST: { id: string; name: string }[] = GUEST_IDS.map((id) => ({
  id,
  name: GUESTS[id].name,
}));
CAST.splice(6, 0, { id: "camera", name: "Camera" });

export function Cast() {
  return (
    <>
      <div className="mt-[66px] grid grid-cols-12 gap-y-4 max-[960px]:grid-cols-6 phone:mt-11 phone:grid-cols-4">
        {CAST.map(({ id, name }) => (
          <div key={id} className="text-center text-note font-semibold">
            <Image
              unoptimized
              src={`/img/f-${id}.webp`}
              alt={name}
              width={480}
              height={600}
              className="mb-3 block w-full"
            />
            {name}
          </div>
        ))}
      </div>
      <p className="max-w-[calc(74ch+144px)] px-[72px] pt-[22px] leading-[1.4] text-pretty text-soft phone:px-[18px]">
        The guests are everyday things with a face, never people. Camera is the studio. It takes the
        photos, so it isn’t in any of them.
      </p>
    </>
  );
}
