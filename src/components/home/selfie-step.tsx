import { Corners } from "@/components/ui/corners";
import { Photo } from "@/components/ui/pictures";
import { useSeen } from "@/lib/hooks";
import { photosOf } from "@/lib/photos";
import type { Selfie } from "./how-story";

// One big photo and three rows of two. On phones just one row
const PHOTOS = photosOf("thali")
  .filter(({ ratio }) => ratio > 1)
  .slice(0, 7);

type Props = { studio: string; selfie: Selfie; onSeen: () => void };

export function SelfieStep({ studio, selfie, onSeen }: Props) {
  const phone = useSeen<HTMLDivElement>(0.4, onSeen);
  const found = selfie === "found";

  return (
    <div
      ref={phone}
      role="group"
      aria-label="Thali’s phone"
      className={`relative flex flex-1 flex-col overflow-hidden rounded-[48px] border-9 border-night px-2.5 pt-4 pb-3.5 shadow-[0_0_0_1px_var(--edge),0_34px_60px_-30px_var(--shade)] phone:rounded-3xl phone:border-0 phone:px-3.5 phone:pt-[18px] phone:shadow-[0_0_0_1px_var(--line),0_30px_60px_-34px_var(--shade)] ${found ? "bg-bg" : "bg-night"}`}
    >
      <div className="flex justify-between gap-2.5 px-1.5 text-note text-soft">
        <span className="truncate font-bold text-ink">{studio}</span>
        <span className="flex-none">Silver jubilee</span>
      </div>
      <div className="px-1.5 pt-4 pb-3 text-title leading-none font-bold tracking-[-0.02em]">
        You’re in 44 photos
      </div>
      {/* On the widest phones two photos would get too tall, so there they keep one size */}
      <div className="mb-1 grid grid-cols-2 gap-1 phone:min-[519px]:grid-cols-[180px_180px_1fr]">
        {PHOTOS.map(({ id }, i) => (
          <span
            key={id}
            className="block aspect-3/2 overflow-hidden rounded-[7px] bg-quiet first:col-span-full phone:nth-[n+4]:hidden"
          >
            <span
              className={`block transition-opacity duration-240 ${found ? "" : "opacity-0"}`}
              style={{ transitionDelay: found ? `${380 + i * 80}ms` : "0ms" }}
            >
              <Photo id={id} small />
            </span>
          </span>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="mx-1 mt-auto flex min-h-12 items-center justify-center rounded-full bg-red text-note font-semibold text-redink phone:mx-0 phone:mt-2.5"
      >
        Save all 44
      </div>
      <Camera className={found ? "opacity-0 delay-90" : ""} />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-white ${selfie === "flash" ? "" : "opacity-0 transition-opacity duration-480"}`}
      />
    </div>
  );
}

function Camera({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-2 flex flex-col items-center justify-between bg-night px-[18px] pt-[26px] pb-6 transition-opacity duration-260 ${className}`}
    >
      <span className="text-title leading-[1.05] font-bold tracking-[-0.015em] text-white">
        Look at the camera
      </span>
      <span className="relative block aspect-4/5 w-[88%] max-w-[250px] overflow-hidden rounded-[28px]">
        <Photo id="booth3" alt="" />
        <span className="absolute top-[45%] left-[30%] h-[28%] w-[40%]">
          <Corners />
        </span>
      </span>
      <span className="block size-[66px] rounded-full border-4 border-white bg-[#d63f26] inset-ring-4 inset-ring-night" />
    </div>
  );
}
