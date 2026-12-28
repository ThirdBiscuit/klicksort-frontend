import type { CSSProperties } from "react";
import { Corners } from "@/components/ui/corners";
import { usePageWidth } from "@/lib/hooks";
import type { Bracket } from "./use-find-radio";

// The viewfinder round one face in the crowd, with a name under it
export function FaceBracket({ bracket, found }: { bracket: Bracket; found: boolean }) {
  const pageWidth = usePageWidth();
  const { member, ...box } = bracket;
  const isRadio = found && member.star;
  return (
    <div
      aria-hidden="true"
      className={`absolute transition-[left,top,width,height] ease-out motion-reduce:transition-none ${found ? "duration-520" : "duration-200"} ${isRadio ? "text-[#d63f26]" : "text-night"}`}
      style={box}
    >
      <Corners tone="text" />
      <span
        className={`absolute top-full mt-[7px] inline-flex h-[34px] items-center rounded-full px-3.5 text-note leading-none font-semibold whitespace-nowrap text-white ${isRadio ? "bg-[#d63f26]" : "bg-night"}`}
        style={labelPlace(bracket, pageWidth)}
      >
        {isRadio ? "Found Radio" : member.name}
      </span>
    </div>
  );
}

// In the middle under the bracket, unless it would leave the page there
function labelPlace({ left, width }: Bracket, pageWidth: number): CSSProperties {
  const middle = left + width / 2;
  if (middle > pageWidth - 110) return { right: Math.max(0, left + width + 12 - pageWidth) };
  if (middle < 110) return { left: Math.max(0, 12 - left) };
  return { left: "50%", translate: "-50%" };
}
