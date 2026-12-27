import type { ReactNode } from "react";
import { Avatar, Photo } from "@/components/ui/pictures";
import { GUESTS, type Guest } from "@/lib/guests";
import { useSeen } from "@/lib/hooks";

type Props = { studio: string; linkSent: boolean; replied: boolean; onSeen: () => void };

const APPEAR = "[transition:opacity_260ms,translate_420ms_var(--ease-out)]";
const HIDDEN = "translate-y-2.5 opacity-0";

export function SendStep({ studio, linkSent, replied, onSeen }: Props) {
  const chat = useSeen<HTMLDivElement>(0.55, onSeen);

  return (
    <div
      ref={chat}
      role="group"
      aria-label="The family group"
      className="flex flex-1 flex-col gap-2.5 rounded-[28px] bg-panel px-4 pt-[18px] pb-4 phone:rounded-3xl"
    >
      <div className="flex items-center gap-3 px-0.5 pb-2 font-bold">
        <span className="flex flex-none">
          <Avatar guest="padlock" />
          <Avatar guest="cooler" className="-ml-2.5 size-[34px] ring-3 ring-panel" />
        </span>
        Jubilee family
      </div>
      <Message from="speaker">Photos aa gaye kya?</Message>
      <Message from="chair">Which folder am I in?</Message>
      <div className="relative w-[250px] self-end phone:w-[292px]">
        <div
          className={`rounded-[20px] rounded-br-md bg-card p-1.5 pb-3 ring-1 ring-line phone:flex phone:items-center phone:gap-1 phone:p-1.5 ${APPEAR} ${linkSent ? "" : HIDDEN}`}
        >
          <div className="aspect-3/2 phone:w-[108px] phone:flex-none">
            <Photo id="gate" className="rounded-[15px]" />
          </div>
          <div className="px-[9px] pt-[9px] text-note leading-[1.3] phone:px-1.5 phone:pt-0">
            <b>Silver jubilee</b>
            <br />
            <span className="text-soft">Photos by {studio}. Take a selfie to find yours.</span>
          </div>
        </div>
        {!linkSent && <TypingDots />}
      </div>
      <Message from="thali" className={`${APPEAR} ${replied ? "" : HIDDEN}`}>
        Got all 44!
      </Message>
      <div
        aria-hidden="true"
        className="mt-auto flex h-11 items-center rounded-full bg-card px-4 text-note text-faint phone:hidden"
      >
        Message
      </div>
    </div>
  );
}

type MessageProps = { from: Guest; className?: string; children: ReactNode };

function Message({ from, className = "", children }: MessageProps) {
  return (
    <div className={`flex items-end gap-2 ${className}`}>
      <Avatar guest={from} />
      <div className="rounded-[18px] rounded-bl-md bg-card px-3.5 pt-[9px] pb-2.5 text-note leading-[1.3]">
        <span className="block font-semibold text-soft">{GUESTS[from].name}</span>
        {children}
      </div>
    </div>
  );
}

function TypingDots() {
  return (
    <div
      aria-hidden="true"
      className="absolute top-0 right-0 flex gap-1.5 rounded-[18px] rounded-br-md bg-card px-4 py-[15px]"
    >
      <span className="size-2 animate-dots rounded-full bg-faint" />
      <span className="size-2 animate-dots rounded-full bg-faint [animation-delay:160ms]" />
      <span className="size-2 animate-dots rounded-full bg-faint [animation-delay:320ms]" />
    </div>
  );
}
