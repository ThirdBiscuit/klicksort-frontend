import type { Metadata } from "next";
import { BuyEvents } from "@/components/studio/buy-events";
import { stateFrom } from "@/lib/routes";

export const metadata: Metadata = { title: "KlickSort: buy events" };

export default async function BuyPage({ searchParams }: PageProps<"/studio/buy">) {
  const state = stateFrom((await searchParams).state, ["buy", "paid"]);

  // Once you have paid, "Buy more" in the header links to the page you are already on.
  // A new key for every visit makes it start again then
  const visit = crypto.randomUUID();

  return (
    <div className="min-h-[max(900px,100vh)]">
      <BuyEvents key={visit} alreadyPaid={state === "paid"} />
    </div>
  );
}
