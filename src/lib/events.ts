// Everything here is sample data until there is a server. So "today" stands still too
const TODAY = new Date("2026-12-25T12:00:00");

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// "2026-12-31" -> { ahead: true, open: "30 January", gone: "6 February" }.
// Guests can look for 30 days, from the event or from today if that is later.
// Then there are 7 more days to save, and then everything goes
export function lifeOf(date: string) {
  const day = new Date(`${date}T12:00:00`);
  if (Number.isNaN(day.getTime())) return null;
  const ahead = day > TODAY;
  const daysLater = (days: number) => {
    const later = new Date(ahead ? day : TODAY);
    later.setDate(later.getDate() + days);
    return `${later.getDate()} ${MONTHS[later.getMonth()]}`;
  };
  return { ahead, open: daysLater(30), gone: daysLater(37) };
}

// The event you make today, before anyone has photographed it
export const NEW_EVENT = {
  name: "New Year’s Eve",
  date: "2026-12-31",
  day: "31 Dec 2026",
  folders: ["Arrivals", "Dinner", "Countdown", "Dance floor"],
};

// What a studio can switch on or off for its guests
export type Rules = {
  everyPhoto: boolean;
  nameOnPhotos: boolean;
  pin: boolean;
  signIn: boolean;
  oldSelfie: boolean;
};

export const DEFAULT_RULES: Rules = {
  everyPhoto: false,
  nameOnPhotos: true,
  pin: false,
  signIn: false,
  oldSelfie: false,
};

// The rules in a few sentences. When there is a host, they decide who sees what
export function describeRules(rules: Rules, hasHost: boolean) {
  const { everyPhoto, nameOnPhotos, pin, signIn, oldSelfie } = rules;
  let door = signIn ? "Guests sign in with Google" : "No sign-in";
  if (pin) door += signIn ? ", then type the PIN. " : ", but they need the PIN. ";
  else door += signIn ? ". " : " and no PIN. ";
  const selfie = oldSelfie ? "A selfie from the gallery is fine" : "They take a live selfie";
  let sees = ", and ";
  if (!hasHost) {
    sees = everyPhoto ? ". They can see every photo, and " : ". They see only their own photos, and ";
  }
  const name = nameOnPhotos ? "your name is on what they save." : "they save the originals.";
  return door + selfie + sees + name;
}
