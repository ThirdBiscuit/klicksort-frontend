import { Logo } from "@/components/ui/logo";
import { SiteLink } from "./site-link";

// These pages don't exist yet
const SMALL_PRINT = [
  { name: "Privacy", href: "#questions" },
  { name: "Terms", href: "#questions" },
  { name: "Refunds", href: "#questions" },
  { name: "Contact", href: "#questions" },
];

export function Footer({ links }: { links: { name: string; href: string }[] }) {
  return (
    <footer className="pt-[34px] pb-11 text-note text-soft phone:pt-6 phone:pb-[30px]">
      <div className="wrap flex flex-wrap items-center gap-x-[30px] gap-y-3.5">
        <a
          href="#top" // no part of the page has this name, so it goes all the way up
          aria-label="KlickSort, back to top"
          className="flex text-title text-ink ring-focus outline-offset-6 focus-visible:rounded-md phone:py-3"
        >
          <Logo />
        </a>
        <span>Made by Third Biscuit</span>
        <nav
          aria-label="Footer"
          className="ml-auto flex flex-wrap gap-x-6 gap-y-3 phone:ml-0 phone:gap-y-0"
        >
          {[...links, ...SMALL_PRINT].map(({ name, href }) => (
            <SiteLink
              key={name}
              href={href}
              className="inline-flex items-center rounded-md text-ink decoration-2 underline-offset-6 ring-focus outline-offset-4 hover:underline phone:min-h-11"
            >
              {name}
            </SiteLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}
