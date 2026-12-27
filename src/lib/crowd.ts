import sprites from "@/data/sprites.json";
import { GUESTS } from "./guests";
import { clamp, seededRandom } from "./math";

// A crowd of guests on a canvas. Each guest is a sheet of pictures taken from
// eleven angles, 9 degrees apart, so they can turn, hop and hold up a photo.

export type Kind = keyof typeof sprites.sheets;
type Rect = number[]; // left, top, right, bottom

type Sheet = {
  w: number;
  h: number;
  x: number; // where the feet are in one frame
  y: number;
  smallW: number;
  smallH: number;
  looks: number; // how many colours it comes in, one per row
  faces: Rect[]; // per frame, in hundredths of the guest's size
  bodies: Rect[];
  shadow: number[]; // top, width, height, x, y in the shadows sheet
};

// Bigger pictures of a few guests, in one colour and only the angles in smallFrames
type FineSheet = { w: number; h: number; x: number; y: number; unit: number; look: number };

export const SHEETS: Record<Kind, Sheet> = sprites.sheets;
const FINE_SHEETS: { [kind in Kind]?: FineSheet } = sprites.fineSheets;
const FINE_ANGLES = sprites.smallFrames.map((frame) => frame * 9 - 45);

// Who comes to a normal party. The bride and groom only come to their own
const KINDS: Kind[] = [
  "radio", "thali", "speaker", "cassette", "padlock", "handbag",
  "trunk", "cooler", "plugboard", "chair", "cake", "dhol",
];
const NAMES: Record<Kind, string> = {
  dhol: "Dhol",
  bride: "Cassette, the bride",
  ride: "Radio, the groom",
  ...(Object.fromEntries(Object.entries(GUESTS).map(([id, { name }]) => [id, name])) as Record<
    keyof typeof GUESTS,
    string
  >),
};
const KIN = [
  "cousin", "chacha", "neighbour", "mausi", "boss", "brother-in-law", "best friend", "bua",
  "flatmate", "twin", "landlord", "didi", "gym friend", "nephew", "dentist", "plus-one",
  "old classmate", "jiju", "colleague", "niece", "tuition teacher", "driver", "saheli", "nani",
  "society uncle", "batchmate", "tailor", "ex-roommate", "manager", "B-side",
];

const FRONT_FRAME = 5; // facing you
const NEAR = 9; // how far away the front row is
const LIFT = 6; // how high up you look from
const GAP_X = 1.72;
const GAP_Z = 1.5;

export type Member = {
  index: number;
  kind: Kind;
  look: number;
  name: string;
  star: boolean; // the one to look for
  x: number;
  y: number;
  size: number;
  body: Rect;
  // turning, in degrees
  own: number; // where they look when nobody asks
  angle: number;
  target: number;
  spin: number;
  quickness: number;
  wait: number;
  late: number; // 0 to 1, so they don't all move at once
  // hopping
  height: number;
  climb: number;
  squash: number;
  hopWait: number;
  hopPower: number;
  // walking in from the side: the way left to go, and pixels per second
  walk: number;
  pace: number;
  home: number;
  // the photo above their head: 0 none, 1 up, 2 leaving, 3 gone
  photo: string;
  card: number;
  cardWait: number;
  cardShow: number;
};

type Point = { x: number; y: number };
// A function gives the angle for each of them
type LookAt = "you" | "party" | Point | { member: Member } | ((member: Member) => number);

// A place picked by hand. Without `own` they look inwards
export type Place = {
  kind: Kind;
  look?: number;
  x: number;
  y: number;
  size: number;
  own?: number;
  star?: boolean;
};
export type Arrange = (width: number, height: number) => Place[];

type Options = {
  still: boolean; // no motion at all
  small?: boolean; // use the small sheets
  sharp?: boolean; // use the bigger pictures where there are any
  view?: number; // how far back you stand
  kinds?: Kind[]; // who is coming
  seed?: number;
  // Either a place for each of them...
  arrange?: Arrange;
  // ...or a floor full of guests
  count?: number;
  front?: number; // size of the front row in pixels
  pad?: number; // room under the front row
  headroom?: number;
  star?: { x: number; y: number }; // where Radio hides, in shares of the crowd
};

type PhotoOptions = {
  slowness?: number;
  only?: Member[]; // just these guests
  stay?: boolean; // the photos stay up
};

// Somebody who has a place, before they turn into a member
type Cast = Pick<Member, "kind" | "look" | "x" | "y" | "size" | "body" | "star"> & {
  turn: number;
  own?: number;
};
const LOOSE = { look: 0, star: false, turn: 0, body: [] };

const snapAngle = (angle: number) => clamp(Math.round(angle / 9) * 9, -45, 45);
const degrees = (radians: number) => (radians * 180) / Math.PI;

const images = new Map<string, Promise<HTMLImageElement>>();
// The browser unpacks a picture the first time it is drawn, and that is slow
const unpacked = new Set<string>();

// Loads each picture once, however many crowds use it
function loadImage(src: string) {
  let image = images.get(src);
  if (!image) {
    image = new Promise((resolve) => {
      const img = new Image();
      img.onload = img.onerror = () => resolve(img);
      img.src = src;
    });
    images.set(src, image);
  }
  return image;
}

export class Crowd {
  members: Member[] = [];
  ready = false;
  star: { x: number; y: number } | null;
  seed: number;
  arrange?: Arrange;
  width = 0;
  height = 0;
  // Called when everybody has stopped moving
  onRest?: () => void;

  private context: CanvasRenderingContext2D | null = null;
  private pixelRatio = 1;
  private clear: Rect[] = [];
  private kinds: Kind[];
  private sources: string[] = [];
  private sheets = new Map<Kind, HTMLImageElement>();
  private fineSheets = new Map<Kind, HTMLImageElement>();
  private shadows?: HTMLImageElement;
  private photos = new Map<string, HTMLImageElement>();
  private prints = new Map<string, HTMLCanvasElement>();
  private softShadow?: HTMLCanvasElement;
  private lookAt: LookAt | null = null;
  private frameId = 0;
  private gone = false;
  private drawn = Infinity; // how many are painted so far, back to front
  private photosUp = 0;
  private onPhoto?: (count: number) => void;
  private photosStay = false;
  private onArrive?: (member: Member) => void;
  private onAllHere?: () => void;
  private lookTimer?: ReturnType<typeof setInterval>;

  constructor(
    private canvas: HTMLCanvasElement,
    private options: Options,
  ) {
    this.star = options.star ?? null;
    this.seed = options.seed ?? 11;
    this.arrange = options.arrange;
    this.kinds = options.kinds ?? KINDS;
  }

  // Nothing moves for people who asked for less motion
  get still() {
    return this.options.still;
  }

  async load() {
    const { small, sharp } = this.options;
    const fine = sharp ? this.kinds.filter((kind) => FINE_SHEETS[kind]) : [];
    this.sources = [
      "/img/shadows.webp",
      ...this.kinds.map((kind) => `/img/g-${kind}${small ? "-s" : ""}.webp`),
      ...fine.map((kind) => `/img/h-${kind}.webp`),
    ];
    const [shadows, ...sheets] = await Promise.all(this.sources.map(loadImage));
    if (this.gone) return;
    this.shadows = shadows;
    this.kinds.forEach((kind, i) => this.sheets.set(kind, sheets[i]));
    fine.forEach((kind, i) => this.fineSheets.set(kind, sheets[this.kinds.length + i]));
    this.ready = true;
    this.drawn = this.sources.every((src) => unpacked.has(src)) ? Infinity : 0;
    this.start();
  }

  destroy() {
    this.gone = true;
    clearInterval(this.lookTimer);
    cancelAnimationFrame(this.frameId);
    this.frameId = 0;
  }

  // ---- Places

  // Puts everybody in place. Nobody stands inside the `clear` areas
  stand(width: number, height: number, clear: Rect[] = []) {
    this.width = width;
    this.height = height;
    this.clear = clear;

    const random = seededRandom(this.seed + 5);
    const chosen: Cast[] = this.arrange
      ? this.arrange(width, height).map((place) => ({ ...LOOSE, ...place }))
      : this.fillFloor(random);
    chosen.sort((a, b) => a.y - b.y);

    const old = this.members.length === chosen.length ? this.members : [];
    const families = new Map<Kind, { relatives: number; named: boolean }>();
    this.members = chosen.map((guest, index) => {
      const own = guest.own ?? this.ownAngle(guest, random());
      const quickness = 70 + random() * 90;
      const late = random();
      const member: Member = {
        ...guest,
        index,
        own,
        quickness,
        late,
        name: this.arrange ? NAMES[guest.kind] : this.nameFor(guest, families),
        angle: 0,
        target: 0,
        spin: 0,
        wait: 0,
        height: 0,
        climb: 0,
        squash: 0,
        hopWait: 0,
        hopPower: 0,
        walk: 0,
        pace: 0,
        home: guest.x,
        photo: "",
        card: 0,
        cardWait: 0,
        cardShow: 0,
      };
      const before = old[index];
      member.angle = before?.angle ?? (this.still ? this.towardsYou(member) : own);
      member.target = member.angle;
      if (before && this.arrange) {
        member.photo = before.photo;
        member.card = Math.min(1, before.card);
      }
      return member;
    });
    if (this.lookAt) this.look(this.lookAt, true);
    this.resizeCanvas();
    this.start(); // the first painting takes a few frames
  }

  // Where they look when nobody asks
  private ownAngle({ x, turn }: Cast, share: number) {
    if (this.arrange) return snapAngle((x < this.width / 2 ? 1 : -1) * (14 + share * 26));
    return snapAngle(turn * (24 + share * 24));
  }

  private fillFloor(random: () => number) {
    const { count = 300 } = this.options;
    // A few more places than guests. The empty ones are mostly at the back,
    // so the crowd thins out instead of ending in a line
    let front = this.options.front ?? 118;
    let places = this.places(front);
    while (places.length < count * 1.1 && front > 60) {
      front -= 2;
      places = this.places(front);
    }
    if (places.length > count) {
      const last = places.map((place) => place.order).sort((a, b) => a - b)[count - 1];
      places = places.filter((place) => place.order <= last);
    }
    const chosen = this.castPlaces(places, random);
    if (this.star) this.hideStar(chosen, this.star);
    return chosen;
  }

  // One floor seen from a little above: further back is smaller and higher up
  private places(front: number) {
    const random = seededRandom(this.seed);
    const { pad = 30, headroom = 1.62 } = this.options;
    const horizon = this.height - pad - LIFT * front;
    const places: { x: number; y: number; size: number; order: number; turn: number }[] = [];
    for (let row = 0; row < 70; row++) {
      const depth = NEAR + row * GAP_Z;
      const base = (front * NEAR) / depth;
      const step = GAP_X * base;
      if (horizon + LIFT * base - headroom * base < 0) break;
      const columns = Math.ceil(this.width / step) + 3;
      const line = Array.from(
        { length: columns },
        (_, i) => i - (columns - 1) / 2 + (row % 2 ? 0.5 : 0),
      ).sort((a, b) => Math.abs(a) - Math.abs(b));
      for (const column of line) {
        const jitterX = random() - 0.5;
        const jitterZ = random() - 0.5;
        const size = (front * NEAR) / (depth + jitterZ * 0.6);
        const x = this.width / 2 + column * step + jitterX * 0.5 * base;
        const y = horizon + LIFT * size;
        const offPage = x < -0.3 * size || x > this.width + 0.3 * size;
        const covered = this.clear.some(
          ([left, top, right, bottom]) =>
            x + 0.72 * size > left &&
            x - 0.72 * size < right &&
            y > top &&
            y - 1.36 * size < bottom,
        );
        if (offPage || covered) continue;
        const turn = Math.round(column + 40) % 2 ? 1 : -1;
        places.push({ x, y, size, order: random() + row * 0.07, turn });
      }
    }
    return places;
  }

  // Front rows first. Everyone gets the thing, and the small step to one side,
  // that leaves their face in view
  private castPlaces(places: ReturnType<Crowd["places"]>, random: () => number) {
    const looks = this.kinds.flatMap((kind) =>
      Array.from({ length: SHEETS[kind].looks }, (_, look) => ({ kind, look })),
    ).filter(({ kind, look }) => !(this.star && kind === "radio" && look === 0));
    const placed: Cast[] = [];
    let bag: typeof looks = [];

    for (const place of places) {
      if (bag.length < 7) {
        const more = looks.slice();
        for (let i = more.length - 1; i > 0; i--) {
          const j = Math.floor(random() * (i + 1));
          [more[i], more[j]] = [more[j], more[i]];
        }
        bag = bag.concat(more);
      }
      let best: { cost: number; guest: Cast; pick: number } | null = null;
      for (let pick = 0; pick < 6; pick++) {
        for (const shift of [0, -0.3, 0.3]) {
          const guest = {
            ...bag[pick],
            x: place.x + shift * place.size,
            y: place.y,
            size: place.size,
            turn: place.turn,
            star: false,
            body: [],
          };
          let cost = this.hiddenShare(guest, placed) * 2 + pick * 0.03 + Math.abs(shift) * 0.2;
          for (let j = placed.length - 1; j >= 0; j--) {
            const other = placed[j];
            if (other.y - guest.y > 1.6 * other.size) break;
            if (other.kind === guest.kind && Math.abs(other.x - guest.x) < 3.2 * other.size) {
              cost += other.look === guest.look ? 0.9 : 0.5;
            }
          }
          if (!best || cost < best.cost) best = { cost, guest, pick };
        }
      }
      if (!best) continue;
      bag.splice(best.pick, 1);
      best.guest.body = this.bodyOf(best.guest, FRONT_FRAME);
      placed.push(best.guest);
    }
    return placed;
  }

  // The one to look for stands where the face can be seen
  private hideStar(guests: ReturnType<Crowd["castPlaces"]>, spot: { x: number; y: number }) {
    let best: { cost: number; guest: (typeof guests)[number] } | null = null;
    for (const [i, guest] of guests.entries()) {
      const asRadio = { ...guest, kind: "radio" as const, look: 0 };
      const hidden = this.hiddenShare(asRadio, guests.slice(0, i));
      const far = Math.hypot(guest.x / this.width - spot.x, (guest.y / this.height - spot.y) * 0.8);
      const cost = hidden * 1.6 + far;
      const onPage = guest.x > 0.8 * guest.size && guest.x < this.width - 0.8 * guest.size;
      if (onPage && (!best || cost < best.cost)) best = { cost, guest };
    }
    if (best) Object.assign(best.guest, { kind: "radio", look: 0, star: true });
  }

  // The first of each kind has the name, the rest are family
  private nameFor(
    guest: Pick<Member, "kind" | "look" | "star">,
    families: Map<Kind, { relatives: number; named: boolean }>,
  ) {
    const name = NAMES[guest.kind];
    const family = families.get(guest.kind) ?? { relatives: 0, named: false };
    families.set(guest.kind, family);
    if (guest.star) return name;
    if (!guest.look && !family.named && !(this.star && guest.kind === "radio")) {
      family.named = true;
      return name;
    }
    const kin = KIN[(family.relatives * 7 + guest.kind.length * 3) % KIN.length];
    family.relatives += 1;
    return `${name}’s ${kin}`;
  }

  // ---- Where they are

  private frameOf(member: Member) {
    return clamp(Math.round((member.angle + 45) / 9), 0, 10);
  }

  private bodyOf(guest: Pick<Member, "kind" | "x" | "y" | "size">, frame: number): Rect {
    const [left, top, right] = SHEETS[guest.kind].bodies[frame];
    const inset = (right - left) * 0.07;
    const scale = guest.size / 100;
    return [
      guest.x + (left + inset) * scale,
      guest.y + top * 0.93 * scale,
      guest.x + (right - inset) * scale,
      guest.y,
    ];
  }

  private faceAt(guest: Pick<Member, "kind" | "x" | "y" | "size">, frame: number): Rect {
    const [left, top, right, bottom] = SHEETS[guest.kind].faces[frame];
    const scale = guest.size / 100;
    return [
      guest.x + left * scale,
      guest.y + top * scale,
      guest.x + right * scale,
      guest.y + bottom * scale,
    ];
  }

  // The face as it is now: left, top, right, bottom on the canvas
  faceOf(member: Member): Rect {
    const [left, top, right, bottom] = this.faceAt(member, this.frameOf(member));
    const up = member.height * member.size;
    return [left, top - up, right, bottom - up];
  }

  // The outline when facing you: left, top, right, bottom on the canvas
  outlineOf(member: Member): Rect {
    const scale = member.size / 100;
    const [left, top, right] = SHEETS[member.kind].bodies[FRONT_FRAME];
    return [
      member.x + left * scale,
      member.y + top * scale,
      member.x + right * scale,
      member.y,
    ];
  }

  // How much of a face the guests in front of it cover
  private hiddenShare(
    guest: Pick<Member, "kind" | "x" | "y" | "size">,
    inFront: Pick<Member, "x" | "y" | "size" | "body">[],
  ) {
    const [left, top, right, bottom] = this.faceAt(guest, FRONT_FRAME);
    const area = (right - left) * (bottom - top);
    let covered = 0;
    for (let j = inFront.length - 1; j >= 0; j--) {
      const other = inFront[j];
      if (other.y - guest.y > 2.6 * other.size) break;
      if (Math.abs(other.x - guest.x) > 1.6 * other.size) continue;
      const w = Math.min(right, other.body[2]) - Math.max(left, other.body[0]);
      const h = Math.min(bottom, other.body[3]) - Math.max(top, other.body[1]);
      if (w > 0 && h > 0) covered += (w * h) / area;
    }
    return Math.min(1, covered);
  }

  // Who is under the pointer: the one in front wins, or else the nearest face
  memberAt(x: number, y: number, reach: number) {
    for (let i = this.members.length - 1; i >= 0; i--) {
      const member = this.members[i];
      const [left, top, right, bottom] = this.bodyOf(member, this.frameOf(member));
      if (x > left && x < right && y > top && y < bottom) return member;
    }
    let best: Member | null = null;
    for (const member of this.members) {
      const [left, top, right, bottom] = this.faceOf(member);
      const far = Math.hypot(x - (left + right) / 2, y - (top + bottom) / 2);
      if (far < reach) {
        reach = far;
        best = member;
      }
    }
    return best;
  }

  // Somebody near this spot, in shares of the crowd, with nothing in the way
  memberNear(x: number, y: number, except: Member[] = []) {
    let best: { cost: number; member: Member } | null = null;
    for (const [i, member] of this.members.entries()) {
      if (except.includes(member) || member.star) continue;
      const hidden = this.hiddenShare(member, this.members.slice(i + 1).reverse());
      const far = Math.hypot(member.x / this.width - x, (member.y / this.height - y) * 0.7);
      const cost = far + hidden * 0.3;
      if (!best || cost < best.cost) best = { cost, member };
    }
    return best?.member ?? null;
  }

  // ---- What they do

  private towardsYou(member: Member) {
    return snapAngle(degrees(Math.atan2(this.width / 2 - member.x, this.options.view ?? 1000)));
  }

  // The bigger pictures have fewer angles
  private fineSheet(member: Member) {
    const fine = this.options.sharp && FINE_SHEETS[member.kind];
    return fine && fine.look === member.look ? fine : null;
  }

  private nearestAngle(member: Member, angle: number) {
    if (!this.fineSheet(member)) return snapAngle(angle);
    return FINE_ANGLES.reduce((best, other) =>
      Math.abs(other - angle) < Math.abs(best - angle) ? other : best,
    );
  }

  private angleTo(member: Member, at: LookAt) {
    if (at === "you") return this.towardsYou(member);
    if (at === "party") return member.own;
    if (typeof at === "function") return at(member);
    if ("member" in at) {
      if (at.member === member) return this.towardsYou(member);
      const depth = Math.max(60, (at.member.y - member.y) * 1.4 + 150);
      return degrees(Math.atan2(at.member.x - member.x, depth));
    }
    return degrees(Math.atan2(at.x - member.x, 210 + 1.9 * member.size));
  }

  // Everybody turns: to you, to each other, to a point on the canvas or to one guest
  look(at: LookAt, now = this.still) {
    this.lookAt = at;
    const point = typeof at === "object" && "x" in at ? at : null;
    const from =
      typeof at === "object" && "member" in at
        ? at.member
        : (point ?? { x: this.width / 2, y: this.height });
    for (const member of this.members) {
      const angle = this.angleTo(member, at);
      const target = this.nearestAngle(member, angle);
      if (target === member.target || (point && Math.abs(angle - member.target) < 6.5)) continue;
      const calm = member.angle === member.target && !member.wait;
      member.target = target;
      if (now) {
        member.angle = target;
        member.spin = 0;
      } else if (calm) {
        // The look spreads through the crowd like a wave
        const far = Math.hypot(from.x - member.x, from.y - member.y);
        member.wait = point
          ? Math.min(260, far * 0.22) + member.late * 90 + 1
          : far * 0.75 + member.late * 260 + 1;
      }
    }
    if (!now) {
      this.start();
    } else if (this.ready) {
      this.draw();
      this.onRest?.();
    }
  }

  // They look for somebody: every now and then some of them turn another way
  lookAround(on: boolean) {
    clearInterval(this.lookTimer);
    if (!on || this.still) return;
    const turn = () => {
      for (const member of this.members) {
        if (Math.random() > 0.42) continue;
        member.target = snapAngle(Math.random() * 90 - 45);
        member.wait = Math.random() * 500 + 1;
      }
      this.start();
    };
    turn();
    this.lookTimer = setInterval(turn, 650);
  }

  // Some of them hop in from the side and stop at their places
  walkIn(
    members: Member[],
    from: number,
    pace: number,
    { onArrive, onAllHere }: { onArrive?: (member: Member) => void; onAllHere?: () => void } = {},
  ) {
    if (this.still) {
      onAllHere?.();
      return;
    }
    this.onArrive = onArrive;
    this.onAllHere = onAllHere;
    for (const member of members) {
      member.walk = from;
      member.pace = pace;
      member.x = member.home + from;
      member.angle = member.target = from < 0 ? 36 : -36;
      member.spin = 0;
      member.wait = 0;
    }
    this.start();
  }

  hop(member: Member, power: number, wait = 0) {
    if (this.still) return;
    member.hopWait = wait + 1;
    member.hopPower = power;
    this.start();
  }

  // A wave of hops, starting at x
  hopAll(power: number, slowness: number, x = this.width / 2) {
    for (const member of this.members) {
      const wait = (Math.abs(member.x - x) + this.height - member.y) * slowness;
      this.hop(member, power * (0.8 + member.late * 0.4), wait + member.late * 140);
    }
  }

  // A photo for each of them, in a wave. onPhoto gets how many have theirs
  givePhotos(
    photoFor: (member: Member) => string,
    onPhoto?: (count: number) => void,
    { slowness = 1, only = this.members, stay = false }: PhotoOptions = {},
  ) {
    const { still } = this;
    this.onPhoto = onPhoto;
    this.photosStay = stay;
    for (const member of only) {
      member.photo = photoFor(member);
      void loadImage(member.photo).then((image) => {
        this.photos.set(member.photo, image);
        if (!this.frameId && !this.gone && this.ready) this.draw();
      });
      member.cardShow = 0;
      member.card = still ? 1 : 0;
      member.cardWait = still
        ? 0
        : (Math.abs(member.x - this.width / 2) * 0.9 + (this.height - member.y) * 1.6) * slowness +
          member.late * 260 +
          1;
    }
    if (still) {
      this.photosUp = this.members.length;
      this.draw();
      onPhoto?.(this.photosUp);
    } else {
      this.start();
    }
  }

  takePhotosBack() {
    for (const member of this.members) {
      member.card = 0;
      member.cardWait = 0;
    }
    this.start();
  }

  // ---- Time

  private start() {
    if (this.frameId || !this.ready || this.gone) return;
    let last = 0;
    const tick = (time: number) => {
      this.frameId = 0;
      if (this.gone) return;
      const ms = Math.min(34, last ? time - last : 16);
      last = time;
      const busy = this.step(ms);
      this.draw();
      if (busy) this.frameId = requestAnimationFrame(tick);
      else this.onRest?.();
    };
    this.frameId = requestAnimationFrame(tick);
  }

  // Moves everybody on by this many milliseconds. True while somebody still moves
  private step(ms: number) {
    const dt = ms / 1000;
    let busy = this.drawn < this.members.length;
    let photosUp = 0;
    let arrived = false;
    for (const member of this.members) {
      if (member.walk) {
        this.stepWalk(member, dt);
        if (!member.walk) arrived = true;
        busy = true;
      }
      if (this.stepTurn(member, ms, dt)) busy = true;
      if (this.stepHop(member, ms, dt)) busy = true;
      if (this.stepCard(member, ms, dt)) busy = true;
      if (member.card > 0) photosUp += 1;
    }
    if (photosUp !== this.photosUp) {
      this.photosUp = photosUp;
      this.onPhoto?.(photosUp);
    }
    if (arrived && this.onAllHere && !this.members.some((member) => member.walk)) {
      setTimeout(this.onAllHere, 0); // not in the middle of a frame
      this.onAllHere = undefined;
    }
    return busy;
  }

  private stepWalk(member: Member, dt: number) {
    const left = Math.max(0, Math.abs(member.walk) - member.pace * dt);
    member.walk = Math.sign(member.walk) * left;
    member.x = member.home + member.walk;
    if (!left) this.onArrive?.(member);
    else if (!member.height && !member.squash) member.climb = 1.7 + member.late * 0.6;
  }

  private stepTurn(member: Member, ms: number, dt: number) {
    if (member.wait > 0) {
      member.wait = Math.max(0, member.wait - ms);
      return true;
    }
    if (member.angle === member.target && !member.spin) return false;
    // A spring that overshoots a little
    const pull = (member.target - member.angle) * member.quickness;
    member.spin += (pull - member.spin * 1.5 * Math.sqrt(member.quickness)) * dt;
    member.angle += member.spin * dt;
    if (Math.abs(member.target - member.angle) < 0.8 && Math.abs(member.spin) < 8) {
      member.angle = member.target;
      member.spin = 0;
    }
    return true;
  }

  private stepHop(member: Member, ms: number, dt: number) {
    let busy = false;
    if (member.hopWait > 0) {
      member.hopWait -= ms;
      busy = true;
      if (member.hopWait <= 0) {
        member.hopWait = 0;
        if (!member.height) member.climb = member.hopPower;
      }
    }
    if (member.climb || member.height > 0) {
      member.climb -= 15 * dt;
      member.height += member.climb * dt;
      if (member.height <= 0) {
        member.height = 0;
        member.climb = 0;
        member.squash = 1;
      }
      busy = true;
    } else if (member.squash > 0) {
      member.squash = Math.max(0, member.squash - dt * 6.5);
      busy = true;
    }
    return busy;
  }

  private stepCard(member: Member, ms: number, dt: number) {
    if (member.cardWait > 0) {
      member.cardWait -= ms;
      if (member.cardWait <= 0) {
        member.cardWait = 0;
        member.card = 0.01;
        if (!member.height) member.climb = 2.2;
      }
      return true;
    }
    if (member.card > 0 && member.card < 1) {
      member.card = Math.min(1, member.card + dt * 3.4);
      if (member.card >= 1 && !this.photosStay) member.cardShow = 1500 + member.late * 500;
      return true;
    }
    if (member.card >= 1 && member.cardShow > 0) {
      member.cardShow -= ms;
      if (member.cardShow <= 0) member.card = 2;
      return true;
    }
    if (member.card >= 2 && member.card < 3) {
      member.card = Math.min(3, member.card + dt * 4);
      return true;
    }
    return false;
  }

  // ---- Drawing

  private resizeCanvas() {
    this.pixelRatio = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = Math.round(this.width * this.pixelRatio);
    this.canvas.height = Math.round(this.height * this.pixelRatio);
    this.context = this.canvas.getContext("2d");
    if (this.ready) this.draw();
  }

  private draw() {
    const c = this.context;
    if (!c) return;
    c.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);
    c.clearRect(0, 0, this.width, this.height);
    c.imageSmoothingQuality = "high";

    const everyone = this.members;
    const end = Math.min(everyone.length, this.drawn);
    for (let i = 0; i < end; i++) this.drawShadow(c, everyone[i]);
    for (let i = 0; i < end; i++) this.drawBody(c, everyone[i]);
    if (end < everyone.length) {
      // The first time, a few more in each frame, so the page never freezes
      // while the pictures unpack
      const started = performance.now();
      const most = Math.min(everyone.length, end + Math.ceil(everyone.length / 34));
      let i = end;
      do {
        this.drawShadow(c, everyone[i]);
        this.drawBody(c, everyone[i]);
        i += 1;
      } while (i < most && performance.now() - started < 8);
      this.drawn = i < everyone.length ? i : Infinity;
      if (this.drawn === Infinity) this.sources.forEach((src) => unpacked.add(src));
    }
    for (const member of everyone.slice(0, this.drawn)) {
      if (member.card > 0 && member.card < 3) this.drawCard(c, member);
    }
  }

  private drawShadow(c: CanvasRenderingContext2D, member: Member) {
    if (!this.shadows?.width) return;
    const [top, w, h, x, y] = SHEETS[member.kind].shadow;
    const scale = member.size / sprites.shadowUnit;
    c.globalAlpha = 1 - Math.min(0.6, member.height * 1.6);
    c.drawImage(
      this.shadows,
      this.frameOf(member) * w, top, w, h,
      member.x - x * scale, member.y - y * scale, w * scale, h * scale,
    );
    c.globalAlpha = 1;
  }

  private drawBody(c: CanvasRenderingContext2D, member: Member) {
    const sheet = SHEETS[member.kind];
    const image = this.sheets.get(member.kind);
    if (!image?.width) return;
    let column = this.frameOf(member);
    let { w, h } = sheet;
    if (this.options.small) {
      // The small sheets only have some of the angles
      const frames = sprites.smallFrames;
      const near = (i: number) => Math.abs(frames[i] - column);
      column = frames.reduce((best, _, i) => (near(i) < near(best) ? i : best), 0);
      w = sheet.smallW;
      h = sheet.smallH;
    }
    // Wider when they land, taller when they jump
    const wide = (1 + 0.05 * member.squash) * member.size;
    const tall = (1 - 0.09 * member.squash + Math.min(0.05, member.height * 0.12)) * member.size;
    const top = member.y - member.height * member.size;

    const fine = this.fineSheet(member);
    const fineImage = this.fineSheets.get(member.kind);
    const fineColumn = sprites.smallFrames.indexOf(this.frameOf(member));
    if (fine && fineImage?.width && fineColumn >= 0) {
      const [scaleX, scaleY] = [wide / fine.unit, tall / fine.unit];
      c.drawImage(
        fineImage,
        fineColumn * fine.w, 0, fine.w, fine.h,
        member.x - fine.x * scaleX, top - fine.y * scaleY, fine.w * scaleX, fine.h * scaleY,
      );
      return;
    }
    const [scaleX, scaleY] = [wide / sprites.unit, tall / sprites.unit];
    c.drawImage(
      image,
      column * w, member.look * h, w, h,
      member.x - sheet.x * scaleX, top - sheet.y * scaleY, sheet.w * scaleX, sheet.h * scaleY,
    );
  }

  private drawCard(c: CanvasRenderingContext2D, member: Member) {
    const photo = this.photos.get(member.photo);
    if (!photo?.naturalWidth) return;
    const shown = member.card <= 1 ? member.card : Math.max(0.001, 3 - Math.max(2, member.card));
    const eased = 1 - Math.pow(1 - shown, 3);
    const h = 0.62 * member.size * eased * (1 + 0.16 * Math.sin(shown * Math.PI));
    const w = (h * photo.width) / photo.height;
    const x = member.x - w / 2;
    const y = this.outlineOf(member)[1] - (member.height + 0.13) * member.size - h;
    c.globalAlpha = 0.34;
    c.drawImage(this.cardShadow(), x - w / 4, y - h * 0.4 + 0.05 * member.size, w * 1.5, h * 1.8);
    c.globalAlpha = 1;
    c.drawImage(this.print(member.photo, photo, w), x, y, w, h);
  }

  // Blurred once, then only stretched
  private cardShadow() {
    if (!this.softShadow) {
      const canvas = document.createElement("canvas");
      canvas.width = 96;
      canvas.height = 72;
      const c = canvas.getContext("2d")!;
      c.shadowColor = c.fillStyle = "#141218";
      c.shadowBlur = 11;
      c.shadowOffsetX = 300;
      c.fillRect(-284, 16, 64, 40);
      this.softShadow = canvas;
    }
    return this.softShadow;
  }

  // The photo with rounded corners, kept in a few sizes so it isn't cut out again each frame
  private print(src: string, photo: HTMLImageElement, width: number) {
    const wanted = Math.log2(Math.max(1, width * this.pixelRatio) / 48) * 1.5;
    const step = clamp(Math.ceil(wanted), 0, 5);
    const key = `${src} ${step}`;
    let print = this.prints.get(key);
    if (!print) {
      print = document.createElement("canvas");
      print.width = Math.round(48 * Math.pow(2, step / 1.5));
      print.height = Math.round((print.width * photo.height) / photo.width);
      const c = print.getContext("2d")!;
      c.imageSmoothingQuality = "high";
      c.beginPath();
      c.roundRect(0, 0, print.width, print.height, (0.07 * print.width) / 0.93);
      c.clip();
      c.drawImage(photo, 0, 0, print.width, print.height);
      this.prints.set(key, print);
    }
    return print;
  }
}
