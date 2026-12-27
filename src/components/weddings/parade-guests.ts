import type { Arrange, Crowd, Kind, Member } from "@/lib/crowd";
import { clamp } from "@/lib/math";
import { photoSrc, type PhotoId } from "@/lib/photos";

// Who is in the parade, how many photos they are in, and which ones they hold up.
// They all start with another photo
const GUESTS: { [kind in Kind]?: { name: string; count: number; photos: PhotoId[] } } = {
  speaker: { name: "Speaker", count: 71, photos: ["haldi", "baraat", "mandap", "group3"] },
  plugboard: { name: "Plugboard", count: 31, photos: ["group3", "baraat", "haldi"] },
  handbag: {
    name: "Handbag",
    count: 57,
    photos: ["sangeet", "varmala", "baraat", "mandap", "reception", "haldi", "group3"],
  },
  ride: {
    name: "Radio",
    count: 214,
    photos: ["baraat", "haldi2", "haldi", "varmala", "mandap", "reception", "group3"],
  },
  bride: {
    name: "Cassette",
    count: 231,
    photos: ["varmala", "sangeet", "mandap", "reception", "group3"],
  },
  thali: { name: "Thali", count: 88, photos: ["haldi2", "mandap", "haldi", "varmala", "group3"] },
  cooler: {
    name: "Cooler",
    count: 40,
    photos: ["reception", "haldi2", "sangeet", "mandap", "varmala", "haldi", "baraat", "group3"],
  },
  trunk: { name: "Trunk", count: 26, photos: ["mandap", "group3"] },
};

// The two dhol players have no photos: their hands are full
export const PARADE_KINDS: Kind[] = [...(Object.keys(GUESTS) as Kind[]), "dhol"];

// The baraat is on the left, the bride and her side are on the right.
// The dhol players walk in front
export const wideLine: Arrange = (width, height) => {
  const size = clamp(width * 0.0905, 78, 178);
  const y = height - size * 0.72;
  const front = height - size * 0.27;
  return [
    { kind: "speaker", x: width * 0.082, y, size },
    { kind: "plugboard", x: width * 0.183, y: y - 3, size: size * 0.98 },
    { kind: "handbag", x: width * 0.304, y, size: size * 1.04 },
    { kind: "ride", x: width * 0.446, y, size: size * 1.06 },
    { kind: "bride", x: width * 0.62, y, size: size * 1.06 },
    { kind: "thali", x: width * 0.772, y, size },
    { kind: "cooler", x: width * 0.88, y: y - 3, size },
    { kind: "trunk", x: width * 0.987, y, size },
    { kind: "dhol", x: width * 0.03, y: front, size: size * 1.06 },
    { kind: "dhol", look: 1, x: width * 0.148, y: front + 3, size: size * 1.06 },
  ];
};

export const phoneLine: Arrange = (width, height) => {
  const size = clamp(width * 0.226, 72, 140);
  const y = height - size * 0.62;
  return [
    { kind: "speaker", x: width * 0.09, y, size: size * 0.94 },
    { kind: "ride", x: width * 0.365, y, size },
    { kind: "bride", x: width * 0.725, y, size },
    { kind: "cooler", x: width * 0.985, y: y - 3, size: size * 0.94 },
    { kind: "dhol", x: width * 0.2, y: height - size * 0.26, size: size * 1.02 },
  ];
};

// The angle that looks at a point `across` pixels to the side and `away` pixels in front
const angleTo = (across: number, away: number) => (Math.atan2(across, away) * 180) / Math.PI;

// The couple look at each other, and everybody else looks at them.
// Only the guest you point at looks at you
export const towardsCouple =
  (party: Crowd, pointedAt: Member | null = null) =>
  (guest: Member) => {
    if (guest === pointedAt) return angleTo(party.width / 2 - guest.x, 760);
    if (guest.kind === "ride") return 36;
    if (guest.kind === "bride") return -36;
    return angleTo(party.width * 0.53 - guest.x, 420);
  };

// Their first photo, or the one after the photo they hold up now
export function nextPhoto({ kind, photo }: Member) {
  const photos = (GUESTS[kind]?.photos ?? []).map((id) => photoSrc(id, true));
  return photos[(photos.indexOf(photo) + 1) % photos.length];
}

export function countPhotos({ kind }: Member) {
  const guest = GUESTS[kind];
  return guest ? `${guest.name} is in ${guest.count} photos.` : "";
}
