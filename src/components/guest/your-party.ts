import type { Arrange, Kind, Place } from "@/lib/crowd";

type Spot = Pick<Place, "kind" | "look" | "star"> & {
  x: number; // from the middle, in sizes of the one in front
  size: number; // a share of the one in front
};

// You in the middle, friends on both sides, and a second row in the gaps behind
const FRIENDS: Spot[] = [
  { kind: "radio", x: 0, size: 1, star: true },
  { kind: "plugboard", x: -1.2, size: 0.88 },
  { kind: "padlock", x: 1.2, size: 0.88 },
  { kind: "thali", x: -0.62, size: 0.64 },
  { kind: "cooler", x: 0.8, size: 0.64 },
  { kind: "speaker", x: -1.8, size: 0.6 },
  { kind: "handbag", x: 1.84, size: 0.6 },
];

// Only where there is room
const MORE_FRIENDS: Spot[] = [
  { kind: "chair", look: 1, x: -2.5, size: 0.86 },
  { kind: "trunk", x: 2.56, size: 0.86 },
  { kind: "cassette", x: -3.16, size: 0.62 },
  { kind: "cake", x: 3.2, size: 0.62 },
];

export const PARTY_KINDS: Kind[] = [...FRIENDS, ...MORE_FRIENDS].map(({ kind }) => kind);

// The party at the foot of your best photo
export const yourParty: Arrange = (width, height) => {
  const wide = width > 700;
  const unit = Math.min(width / (wide ? 7.9 : 3.62), height / 2.74);
  const floor = height - 0.47 * unit;
  return (wide ? [...FRIENDS, ...MORE_FRIENDS] : FRIENDS).map((spot) => ({
    ...spot,
    x: width / 2 + spot.x * unit,
    y: floor - 3.3 * (1 - spot.size) * unit,
    size: spot.size * unit,
  }));
};
