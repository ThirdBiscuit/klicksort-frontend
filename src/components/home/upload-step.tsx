import Image from "next/image";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/pictures";
import { usePhone, useSeen } from "@/lib/hooks";
import { clamp, commas } from "@/lib/math";
import type { PhotoId } from "@/lib/photos";
import { Cable } from "./cable";
import { ALL_PHOTOS } from "./how-story";

type Folder = {
  name: string;
  count: number;
  before: number; // how many photos are in the folders above it
  photos: PhotoId[];
};

const FOLDERS: Folder[] = [
  { name: "Arrivals", count: 412, before: 0, photos: ["gate", "arch", "gate2"] },
  { name: "On stage", count: 960, before: 412, photos: ["award", "speech", "audience"] },
  { name: "Dinner", count: 655, before: 1372, photos: ["dinner", "cake", "lawn"] },
  { name: "Dance floor", count: 1813, before: 2027, photos: ["dance", "jump", "dj"] },
];

type Props = { uploaded: number; wifi: boolean; onFlipWifi: () => void; onSeen: () => void };

export function UploadStep({ uploaded, wifi, onFlipWifi, onSeen }: Props) {
  const count = useSeen<HTMLDivElement>(1, onSeen);
  const card = useRef<HTMLDivElement>(null);
  const plugboard = useRef<HTMLDivElement>(null);
  const done = uploaded === ALL_PHOTOS;

  return (
    <div className="relative flex flex-1 flex-col">
      <Cable from={plugboard} to={card} on={wifi} busy={wifi && !done} />

      <div
        ref={card}
        className="relative z-2 rounded-[28px] bg-card px-6 pt-[22px] pb-2.5 shadow-[0_0_0_1px_var(--line),0_30px_70px_-40px_var(--shade)] phone:rounded-3xl phone:px-4 phone:pt-[18px] phone:pb-1.5"
      >
        <div ref={count} className="flex items-end gap-3">
          <span className="text-[56px] leading-[0.9] font-bold tracking-[-0.03em] tabular-nums phone:text-[44px]">
            {commas(uploaded)}
          </span>
          <span className="pb-px text-soft">of {commas(ALL_PHOTOS)} photos in</span>
        </div>
        <div className="relative mt-[18px] mb-3 h-3 overflow-hidden rounded-md bg-quiet">
          <span
            className={`absolute inset-0 origin-left rounded-md [transition:transform_240ms_linear,background-color_200ms] ${done ? "bg-ok" : wifi ? "bg-ink" : "bg-edge"}`}
            style={{ transform: `scaleX(${uploaded / ALL_PHOTOS})` }}
          />
        </div>
        {FOLDERS.map((folder) => (
          <FolderRow
            key={folder.name}
            {...folder}
            arrived={clamp(uploaded - folder.before, 0, folder.count)}
          />
        ))}
      </div>

      <div className="relative z-3 mt-auto flex h-[222px] items-end phone:h-44">
        <div
          ref={plugboard}
          className="relative mb-[-22px] ml-[-58px] size-[268px] flex-none phone:mb-[-20px] phone:ml-[-54px] phone:size-[212px]"
        >
          <Image
            unoptimized
            src="/img/c-plugboard.webp"
            alt="Plugboard, an extension board whose sockets look like a surprised face"
            width={860}
            height={860}
            className="block size-full"
          />
          {/* Covers the red light while the Wi-Fi is off */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-[69.5%] left-[64.9%] size-[2.1%] rounded-full bg-[#a8a297] transition-opacity duration-120 ${wifi ? "opacity-0" : ""}`}
          />
          <button
            type="button"
            role="switch"
            aria-checked={wifi}
            aria-label="Wi-Fi"
            onClick={onFlipWifi}
            className="absolute top-[62%] left-[46%] h-[22%] w-[15%] cursor-pointer rounded-lg ring-focus outline-offset-5"
          />
        </div>
        <div className="relative mt-1.5 mr-11 mb-[26px] ml-[-34px] min-w-0 flex-1 self-center phone:mt-0 phone:mr-8 phone:mb-[22px] phone:ml-[-28px]">
          <p role="status" className="mb-3 text-note leading-[1.32] text-pretty">
            {statusOf(uploaded, wifi)}
          </p>
          <Button variant="quiet" onClick={onFlipWifi}>
            {!wifi ? "Bring it back" : done ? "Cut the Wi-Fi halfway" : "Cut the Wi-Fi"}
          </Button>
        </div>
      </div>
    </div>
  );
}

function statusOf(uploaded: number, wifi: boolean) {
  if (!wifi) {
    return `Your ${commas(uploaded)} photos are safe. Choose the folders again and only the other ${commas(ALL_PHOTOS - uploaded)} go up.`;
  }
  const current = FOLDERS.find(({ before, count }) => uploaded < before + count);
  return current ? `Uploading ${current.name}` : "Venue Wi-Fi gave up? You won’t start again.";
}

function FolderRow({ name, count, photos, arrived }: Folder & { arrived: number }) {
  const full = arrived === count;
  const shown = usePhone() ? 2 : 3; // how many of the photos there is room for

  return (
    <div className="flex min-h-[57px] items-center gap-3 border-t border-line text-note phone:min-h-[51px] phone:gap-[9px]">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
        className="size-5 flex-none"
      >
        <path d="M3.5 6.5A1.5 1.5 0 0 1 5 5h4l2 2.2h8a1.5 1.5 0 0 1 1.5 1.5v8.8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5Z" />
      </svg>
      <span className="font-semibold whitespace-nowrap">{name}</span>
      <span aria-hidden="true" className="ml-auto flex gap-[5px] phone:gap-1">
        {photos.map((id, i) => (
          <span
            key={id}
            className="block h-9 w-[54px] flex-none overflow-hidden rounded-md bg-quiet phone:h-[26px] phone:w-[39px] phone:nth-3:hidden"
          >
            <Photo
              id={id}
              small
              alt=""
              className={`transition-opacity duration-260 ${arrived / count > (i + 0.4) / shown ? "" : "opacity-0"}`}
            />
          </span>
        ))}
      </span>
      <span className="inline-flex min-w-[104px] items-center justify-end gap-2 whitespace-nowrap text-soft tabular-nums phone:min-w-[92px]">
        {full ? commas(count) : arrived ? `${commas(arrived)} of ${commas(count)}` : "Waiting"}
        {full && (
          <svg
            viewBox="0 0 20 20"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-[18px] flex-none text-ok"
          >
            <path d="M4 10.6 8.2 15 16 5.8" />
          </svg>
        )}
      </span>
    </div>
  );
}
