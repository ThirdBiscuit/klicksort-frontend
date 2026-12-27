import { commas } from "./math";

// Prices in rupees. A Mini event holds 1,000 photos, a Pro event 4,000.
// Only Pro events come in packs
const MINI = 199;
const PRO = 499;
const PRO_PACK_OF_3 = 1299;
const PRO_PACK_OF_10 = 3499;

export type EventSize = "mini" | "pro";

export const rupees = (amount: number) => `₹${commas(amount)}`;

const inWords = (count: number, one: string, many: string) =>
  count === 1 ? `one ${one}` : `${count} ${many}`;

// The cheapest way to buy at least this many Pro events. Bought events never expire,
// so a pack that leaves some to spare can be the best buy
function cheapestPacks(events: number) {
  let best = { tens: 0, threes: 0, singles: events, bought: events, cost: events * PRO };
  for (let tens = 0; tens <= Math.ceil(events / 10); tens++) {
    for (let threes = 0; threes <= Math.ceil(events / 3); threes++) {
      const singles = Math.max(0, events - tens * 10 - threes * 3);
      const cost = tens * PRO_PACK_OF_10 + threes * PRO_PACK_OF_3 + singles * PRO;
      if (cost < best.cost) {
        best = { tens, threes, singles, bought: tens * 10 + threes * 3 + singles, cost };
      }
    }
  }
  return best;
}

// What a year of events costs, and what to buy for it
export function priceOf(events: number, size: EventSize) {
  if (size === "mini") {
    const buy = inWords(events, "Mini event", "Mini events");
    return { cost: events * MINI, each: MINI, buy, spare: 0 };
  }

  const { tens, threes, singles, bought, cost } = cheapestPacks(events);
  const parts: string[] = [];
  if (tens) parts.push(inWords(tens, "pack of 10", "packs of 10"));
  if (threes) parts.push(inWords(threes, "pack of 3", "packs of 3"));
  if (singles) parts.push(inWords(singles, "single event", "single events"));
  return { cost, each: cost / bought, buy: parts.join(" + "), spare: bought - events };
}
