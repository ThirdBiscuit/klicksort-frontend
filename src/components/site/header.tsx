"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { ICON_BUTTON, ThemeButton } from "@/components/ui/theme-button";
import { routes } from "@/lib/routes";
import { useTheme } from "@/lib/theme";
import { SiteLink } from "./site-link";

const NAV_LINK =
  "rounded-md decoration-2 underline-offset-6 outline-offset-4 ring-focus hover:underline";
const MENU_ITEM = "cursor-pointer py-3 text-left ring-focus";

function onScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

type Props = {
  links: { label: string; href: string }[]; // to the parts of this page
  home?: string;
  lineAfter?: number; // the line below it shows after scrolling this far, in pixels
  lineWithMenu?: boolean; // and when the menu is open
};

// The bar on top of the two pages for visitors: the main page and the weddings page
export function Header({ links, home = "#top", lineAfter = 30, lineWithMenu = false }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useSyncExternalStore(onScroll, () => window.scrollY > lineAfter, () => false);
  const hasLine = scrolled || (lineWithMenu && menuOpen);
  const theme = useTheme();

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-bg transition-[border-color] duration-200 ${hasLine ? "border-line" : "border-transparent"}`}
    >
      <div className="wrap flex h-[76px] items-center gap-9 phone:h-[66px] phone:gap-2">
        <SiteLink
          href={home}
          aria-label="KlickSort, home"
          className="flex rounded-md text-[28px] outline-offset-6 ring-focus phone:py-3"
        >
          <Logo />
        </SiteLink>
        <nav aria-label="Main" className="flex gap-[30px] text-note font-medium tab:hidden">
          {links.map(({ label, href }) => (
            <a key={href} href={href} className={NAV_LINK}>
              {label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2.5 phone:gap-1">
          <ThemeButton className="flex phone:hidden" />
          <Link
            href={routes.studio}
            className={`${NAV_LINK} px-3 py-2.5 text-note font-medium tab:hidden`}
          >
            Log in
          </Link>
          <ButtonLink variant="primarySmall" href={routes.start}>
            Create an event
          </ButtonLink>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className={`${ICON_BUTTON} -mr-3 hidden tab:flex`}
          >
            <MenuIcon />
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav
          aria-label="Menu"
          className="absolute inset-x-0 top-full hidden gap-1 border-b border-line bg-bg px-5 pt-2 pb-6 text-title font-semibold shadow-[0_24px_40px_-24px_var(--shade)] tab:grid"
        >
          {links.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)} className={MENU_ITEM}>
              {label}
            </a>
          ))}
          <Link href={routes.studio} className={MENU_ITEM}>
            Log in
          </Link>
          <button type="button" onClick={theme.toggle} className={MENU_ITEM}>
            {theme.label}
          </button>
        </nav>
      )}
    </header>
  );
}

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      className="size-6"
    >
      <path d="M4 8h16M4 16h16" />
    </svg>
  );
}
