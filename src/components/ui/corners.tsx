// The four corners of a camera's viewfinder. They sit on the edges of the parent,
// which has to be positioned
const PLACES = [
  "top-0 left-0",
  "top-0 right-0 rotate-90",
  "right-0 bottom-0 rotate-180",
  "bottom-0 left-0 -rotate-90",
];
const PATH = "M2 24V11a9 9 0 0 1 9-9h13";

const TONES = {
  white: { halo: "rgba(20, 18, 24, 0.62)", line: "#fff" },
  red: { halo: "#fff", line: "var(--red)" },
  text: { halo: "#fff", line: "currentColor" },
};

export function Corners({
  tone = "white",
  small = false,
}: {
  tone?: keyof typeof TONES;
  small?: boolean;
}) {
  const { halo, line } = TONES[tone];
  return PLACES.map((place) => (
    <svg
      key={place}
      viewBox="0 0 27 27"
      fill="none"
      strokeLinecap="round"
      aria-hidden="true"
      className={`absolute overflow-visible ${small ? "size-[17px]" : "size-[27px]"} ${place}`}
    >
      <path d={PATH} stroke={halo} strokeWidth={small ? 8.5 : 7.5} />
      <path d={PATH} stroke={line} strokeWidth={small ? 5 : 4.2} />
    </svg>
  ));
}
