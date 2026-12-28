// The guests: everyday things that happen to have a face.
// `photos` is how many of the event's photos they are in.
export const GUESTS = {
  cooler: { name: "Cooler", photos: 17 },
  radio: { name: "Radio", photos: 38 },
  thali: { name: "Thali", photos: 44 },
  speaker: { name: "Speaker", photos: 71 },
  handbag: { name: "Handbag", photos: 52 },
  chair: { name: "Chair", photos: 63 },
  plugboard: { name: "Plugboard", photos: 31 },
  cassette: { name: "Cassette", photos: 28 },
  padlock: { name: "Padlock", photos: 24 },
  trunk: { name: "Trunk", photos: 19 },
  cake: { name: "Cake", photos: 12 },
} as const;

export type Guest = keyof typeof GUESTS;

export const GUEST_IDS = Object.keys(GUESTS) as Guest[];

export const isGuest = (kind: string): kind is Guest => kind in GUESTS;

// How many came to the party on the main page. The pictures only show some of them
export const PARTY_SIZE = 300;
