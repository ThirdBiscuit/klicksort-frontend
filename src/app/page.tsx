import { ForHosts } from "@/components/home/for-hosts";
import { GuestPhotos } from "@/components/home/guest-photos";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Prices } from "@/components/home/prices";
import { Questions } from "@/components/home/questions";
import { Start } from "@/components/home/start";
import { StudioNameProvider } from "@/components/home/studio-name";
import { YourName } from "@/components/home/your-name";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { routes } from "@/lib/routes";

const LINKS = [
  { label: "How it works", href: "#how" },
  { label: "For hosts", href: "#hosts" },
  { label: "Prices", href: "#prices" },
  { label: "Questions", href: "#questions" },
];

const FOOTER_LINKS = [
  { name: "Prices", href: "#prices" },
  { name: "For hosts", href: "#hosts" },
  { name: "For weddings", href: routes.weddings },
];

export default function Home() {
  return (
    <>
      <Header links={LINKS} />
      {/* The headings are a little smaller here, to leave more room around them */}
      <main className="not-tab:[--text-h2:64px]">
        <Hero />
        <GuestPhotos />
        <StudioNameProvider>
          <HowItWorks />
          <ForHosts />
          <YourName />
        </StudioNameProvider>
        <Prices />
        <Questions />
        <Start />
      </main>
      <Footer links={FOOTER_LINKS} />
    </>
  );
}
