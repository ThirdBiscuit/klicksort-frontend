import type { Metadata } from "next";
import { Cast } from "@/components/look/cast";
import { LettersAndColours } from "@/components/look/letters-and-colours";
import { Parties } from "@/components/look/parties";
import { Pieces } from "@/components/look/pieces";
import { Wordmark } from "@/components/look/wordmark";

export const metadata: Metadata = { title: "KlickSort: Familiar faces, the look" };

// Everything the site is made of on one page. It is drawn for a wide screen: under
// 960 pixels the rows no longer fit, so there they break into fewer columns
export default function LookPage() {
  return (
    <main className="overflow-hidden">
      <Wordmark />
      <Cast />
      <Parties />
      <Pieces />
      <LettersAndColours />
    </main>
  );
}
