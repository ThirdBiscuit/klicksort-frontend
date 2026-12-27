import type { Metadata } from "next";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { EveryFunction } from "@/components/weddings/every-function";
import { ForTheCouple } from "@/components/weddings/for-the-couple";
import { NextWedding } from "@/components/weddings/next-wedding";
import { OneMessage } from "@/components/weddings/one-message";
import { Price } from "@/components/weddings/price";
import { Questions } from "@/components/weddings/questions";
import { Welcome } from "@/components/weddings/welcome";
import { routes } from "@/lib/routes";

export const metadata: Metadata = { title: "KlickSort for weddings" };

const LINKS = [
  { label: "How it works", href: "#how" },
  { label: "For the couple", href: "#couple" },
  { label: "Prices", href: "#prices" },
  { label: "Questions", href: "#questions" },
];

const FOOTER_LINKS = [
  { name: "All events", href: routes.home },
  { name: "Prices", href: "#prices" },
  { name: "For the couple", href: "#couple" },
];

export default function WeddingsPage() {
  return (
    <>
      <Header links={LINKS} home={routes.home} lineAfter={8} lineWithMenu />
      <main className="pb-[110px]">
        <Welcome />
        <EveryFunction />
        <OneMessage />
        <ForTheCouple />
        <Price />
        <Questions />
        <NextWedding />
      </main>
      <Footer links={FOOTER_LINKS} />
    </>
  );
}
