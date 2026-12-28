import type { Kind, Place } from "@/lib/crowd";
import { clamp } from "@/lib/math";
import { photoSrc, type PhotoId } from "@/lib/photos";

// Three guests at each edge, turned to each other. The middle stays empty for the words.
// On a wide page x counts from the nearest edge
const LEFT: Place[] = [
  { kind: "handbag", look: 1, x: 268, y: 320, size: 104, own: -27 },
  { kind: "speaker", look: 1, x: 72, y: 560, size: 134, own: 27 },
  { kind: "cake", look: 0, x: 262, y: 846, size: 164, own: -36 },
];
const RIGHT: Place[] = [
  { kind: "chair", look: 1, x: 270, y: 338, size: 104, own: 27 },
  { kind: "padlock", look: 0, x: 74, y: 576, size: 134, own: -27 },
  { kind: "radio", look: 0, x: 260, y: 846, size: 164, own: 27 },
];

export const EDGE_KINDS: Kind[] = [...LEFT, ...RIGHT].map(({ kind }) => kind);

// On a narrower page they are smaller, and closer to the edge
export function atTheEdges(width: number): Place[] {
  const share = clamp(width / 1440, 0.6, 1);
  const smaller = (place: Place) => ({ ...place, x: place.x * share, size: place.size * share });
  return [
    ...LEFT.map(smaller),
    ...RIGHT.map(smaller).map((place) => ({ ...place, x: width - place.x })),
  ];
}

// On a phone two stand above the words and two below them
export const aroundTheWords = (width: number, height: number): Place[] => [
  { kind: "handbag", look: 1, x: width * 0.19, y: 216, size: 70, own: 27 },
  { kind: "chair", look: 1, x: width * 0.77, y: 220, size: 72, own: -27 },
  { kind: "cake", look: 0, x: width * 0.235, y: height - 34, size: 100, own: 27 },
  { kind: "radio", look: 0, x: width * 0.725, y: height - 32, size: 100, own: -27 },
];

// The photo each of them gets
const PHOTOS: { [kind in Kind]?: PhotoId } = {
  handbag: "selfie",
  speaker: "dance3",
  cake: "audience2",
  chair: "award2",
  padlock: "booth2",
  radio: "selfie",
};
export const photoFor = ({ kind }: { kind: Kind }) => photoSrc(PHOTOS[kind] ?? "group", true);
