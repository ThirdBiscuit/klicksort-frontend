import { SHEETS, type Arrange, type Kind, type Place } from "./crowd";
import { seededRandom } from "./math";

type Options = {
  size: number; // of the front row, in pixels
  rows: number;
  seed: number;
  lift: number; // how high up you look from
  pitch: number; // room for one group, in guests
  threes?: number; // how many groups have a third guest, 0 to 1
  inside?: boolean; // no group is cut by the edges
};

// The rows get smaller towards the back
const ROW_SIZES = [1, 0.8, 0.65, 0.55];

// The guests in the order of their sheets, so the same seed gives the same party
const KINDS: Kind[] = [
  "radio", "thali", "speaker", "cassette", "padlock", "handbag",
  "trunk", "cooler", "plugboard", "chair", "cake",
];

// A party where everybody is sorted: they stand in twos and threes, turned to each
// other, with room between the groups
export function smallTalk(options: Options): Arrange {
  const { size, rows, seed, lift, pitch, threes = 0.3, inside = false } = options;

  return (width, height) => {
    const random = seededRandom(seed);
    const floor = height - Math.ceil(size * 0.46);
    const places: Place[] = [];
    let bag: { kind: Kind; look: number }[] = [];
    let last: Kind | null = null;

    // The next guest, never the same kind twice in a row
    const next = () => {
      if (bag.length < 4) {
        const more = KINDS.flatMap((kind) =>
          Array.from({ length: SHEETS[kind].looks }, (_, look) => ({ kind, look })),
        );
        for (let i = more.length - 1; i > 0; i--) {
          const j = Math.floor(random() * (i + 1));
          [more[i], more[j]] = [more[j], more[i]];
        }
        bag = bag.concat(more);
      }
      const index = Math.max(0, bag.findIndex(({ kind }) => kind !== last));
      const [guest] = bag.splice(index, 1);
      last = guest.kind;
      return guest;
    };

    ROW_SIZES.slice(0, rows).forEach((share, row) => {
      const s = size * share;
      const y = floor - lift * (size - s);
      const room = pitch * size;
      const odd = row % 2;
      const groups = Math.max(
        1,
        inside ? Math.floor((width - 3 * s) / room) + 1 - odd : Math.ceil(width / room) + 2,
      );
      for (let i = 0; i < groups; i++) {
        const middle = width / 2 + (i - (groups - 1) / 2) * room;
        const jitter = (random() - 0.5) * (inside ? 0.25 : 0.5) * s;
        const x = middle + (inside ? 0 : odd * room * 0.5) + jitter;
        const [left, right] = [next(), next()];
        const side = random() < 0.5 ? -1 : 1;
        const group: Place[] = [
          { ...left, x: x - 0.7 * s, y: y + random() * 0.06 * s, size: s, own: 45 },
          { ...right, x: x + 0.7 * s, y: y + random() * 0.06 * s, size: s, own: -45 },
        ];
        if (random() < threes) {
          const thirdX = x + side * 2.06 * s;
          const third = { ...next(), x: thirdX, y: y - 0.1 * s, size: s * 0.97, own: -45 * side };
          if (!inside || (thirdX > 0.8 * s && thirdX < width - 0.8 * s)) group.push(third);
        }
        if (group.some((guest) => guest.x > -0.6 * s && guest.x < width + 0.6 * s)) {
          places.push(...group);
        }
      }
    });
    return places;
  };
}
