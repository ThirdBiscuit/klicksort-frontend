import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Corners } from "@/components/ui/corners";
import { EyeSwitch } from "@/components/ui/eyes";
import { Photo } from "@/components/ui/pictures";
import { QrCode } from "@/components/ui/qr-code";
import { faceIn, frameAround } from "@/lib/photos";

const RADIO = frameAround(faceIn("cake", "radio")!, 0.018, 0.026);

export function Pieces() {
  return (
    <div className="grid grid-cols-[1fr_1fr_1fr] items-start gap-16 px-[72px] pt-[90px] max-[960px]:grid-cols-2 phone:grid-cols-1 phone:gap-11 phone:px-[18px] phone:pt-[60px]">
      <Piece
        title="One bracket, one face"
        text="It marks the face you asked for, never a whole crowd at once."
      >
        <div className="relative aspect-3/2">
          <Photo
            id="cake"
            alt="Sample photo with the focus bracket round Radio"
            className="rounded-[20px]"
          />
          <div aria-hidden="true" className="absolute" style={RADIO}>
            <Corners small />
            <span className="absolute bottom-full left-1/2 mb-2 inline-flex h-[34px] -translate-x-1/2 items-center rounded-full bg-[#d63f26] px-3.5 text-note leading-none font-semibold whitespace-nowrap text-white">
              Radio
            </span>
          </div>
        </div>
      </Piece>

      <Piece
        title="Eyes open is on"
        text="Eyes shut is off. It’s the same for switches, choices and the photos a guest picks."
      >
        <div className="flex h-[261px] flex-col justify-center gap-[26px] phone:h-[170px]">
          <div className="flex gap-[58px] pl-4 *:scale-150">
            <EyeSwitch on />
            <EyeSwitch on={false} />
          </div>
          <div className="flex gap-2.5 max-[960px]:flex-wrap">
            <Button variant="primary">Find my photos</Button>
            <Button variant="outline">Copy link</Button>
          </div>
        </div>
      </Piece>

      <Piece
        title="Even the QR code has eyes"
        text="Its three corners look back at you. Test it on a few phones before you print."
      >
        <div className="flex h-[261px] items-center phone:h-auto">
          <QrCode className="size-[236px]" />
        </div>
      </Piece>
    </div>
  );
}

type PieceProps = { title: string; text: string; children: ReactNode };

function Piece({ title, text, children }: PieceProps) {
  return (
    <div>
      {children}
      <h2 className="mt-[22px] text-step leading-[1.08] font-bold tracking-[-0.016em] text-balance">
        {title}
      </h2>
      <p className="mt-2 leading-[1.4] text-pretty text-soft">{text}</p>
    </div>
  );
}
