import { useEffect, useRef, useState, type RefObject } from "react";

type Props = {
  from: RefObject<HTMLElement | null>;
  to: RefObject<HTMLElement | null>;
  on: boolean;
  busy: boolean;
};

// The cable from the plugboard to the corner of the upload card. Its sparks move while photos go up.
// It fills the parent, which has to be positioned, and is drawn again when that changes size
export function Cable({ from, to, on, busy }: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const [path, setPath] = useState("");

  useEffect(() => {
    if (!svg.current || !to.current) return;
    const observer = new ResizeObserver(() => {
      if (!svg.current || !from.current || !to.current) return;
      const box = svg.current.getBoundingClientRect();
      const plugboard = from.current.getBoundingClientRect();
      const card = to.current.getBoundingClientRect();
      const x1 = plugboard.right - box.left - 1;
      const y1 = plugboard.top - box.top + plugboard.height * 0.878;
      const x2 = card.right - box.left - 22;
      const y2 = card.bottom - box.top - 4;
      setPath(
        `M${x1} ${y1} C${x1 + 60} ${y1 - 5} ${x2 - 100} ${y1 + 14} ${x2 - 42} ${y1} S${x2 - 4} ${y1 - 70} ${x2} ${y2}`,
      );
    });
    observer.observe(svg.current);
    observer.observe(to.current);
    return () => observer.disconnect();
  }, [from, to]);

  return (
    <svg
      ref={svg}
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
      className="pointer-events-none absolute inset-0 z-1 size-full overflow-visible"
    >
      <path d={path} className="stroke-cable stroke-7 phone:stroke-[5.6px]" />
      <path d={path} transform="translate(-0.8 -1.2)" className="stroke-shine stroke-2" />
      <path
        d={path}
        stroke="#ffb13d"
        strokeWidth="3.4"
        strokeDasharray="1 43"
        className={`${on ? "" : "opacity-0"} ${busy ? "motion-safe:animate-current" : ""}`}
      />
    </svg>
  );
}
