import type { Ref } from "react";
import { Photo } from "@/components/ui/pictures";
import { usePhone } from "@/lib/hooks";
import { clamp } from "@/lib/math";
import { nameColor } from "@/lib/photos";
import { textWidth } from "@/lib/text";

// A long name goes on two lines and gets smaller, so it stays on the floor of the photo
// and clear of Camera. In pixels
function sizeOf(name: string, phone: boolean) {
  const [room, oneLine, twoLines] = phone ? [214, 22, 16] : [376, 36, 26];
  const width = textWidth(name);
  if (width * oneLine <= room) return oneLine;
  return clamp(Math.floor(room / (width * 0.62)), 12, twoLines);
}

type Props = {
  shown: boolean;
  name: string;
  instagram: string;
  flash: Ref<HTMLSpanElement>; // the white over the photo when it is taken
};

// A photo with your studio's name in the corner, the way guests will save it
export function SignedPhoto({ shown, name, instagram, flash }: Props) {
  const phone = usePhone();

  return (
    <div
      className={`absolute top-[118px] left-0 aspect-3/2 w-[calc(100%-max(32px,50cqw-620px))] overflow-hidden rounded-[26px] transition-[opacity,translate,scale] duration-[420ms,700ms,700ms] ease-[ease,var(--ease-out),var(--ease-out)] motion-reduce:transition-none tab:top-5 tab:left-8 tab:w-[min(560px,100%-64px)] phone:top-2 phone:left-[18px] phone:w-[calc(100%-36px)] phone:rounded-[18px] ${shown ? "" : "translate-y-[60px] scale-94 opacity-0"}`}
    >
      <Photo id="group" alt="Sample group photo with your studio’s name in the corner" />
      <span ref={flash} aria-hidden="true" className="absolute inset-0 bg-white opacity-0" />
      <span
        style={name ? { fontSize: sizeOf(name, phone) } : undefined}
        className={`absolute right-[4%] bottom-[5%] max-w-[56%] text-right text-[36px] leading-[1.15] font-bold tracking-[-0.015em] text-balance wrap-anywhere phone:max-w-[61%] phone:text-[22px] ${nameColor("group", "br")}`}
      >
        {name || "Your Studio"}
        {instagram && (
          <span className="block text-[max(11px,0.5em)] leading-[1.4] font-semibold tracking-normal">
            {instagram}
          </span>
        )}
      </span>
    </div>
  );
}
