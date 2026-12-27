import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { AccountPicture } from "@/components/ui/pictures";
import { ThemeButton } from "@/components/ui/theme-button";
import { routes } from "@/lib/routes";

const LINKS = [
  { id: "events", label: "Your events", href: routes.studio },
  { id: "name", label: "Your name on photos", href: routes.studioName },
];

type Props = {
  current?: "events" | "name"; // which link this page belongs to
  eventsLeft?: number; // how many more events are paid for
};

// The bar on top of every page of the studio
export function StudioHeader({ current, eventsLeft = 5 }: Props) {
  let left = `${eventsLeft} events left`;
  if (eventsLeft === 1) left = "1 event left";
  if (eventsLeft === 0) left = "Buy an event";

  return (
    <header className="relative z-6 border-b border-line bg-bg">
      <div className="wrap flex min-h-[76px] items-center gap-[38px] phone:min-h-[66px] phone:gap-2.5">
        <Link
          href={routes.studio}
          aria-label="KlickSort, your events"
          className="flex rounded-md text-[28px] outline-offset-6 ring-focus phone:py-3"
        >
          <Logo />
        </Link>
        <nav aria-label="Studio" className="flex gap-7 phone:hidden">
          {LINKS.map(({ id, label, href }) => (
            <Link
              key={id}
              href={href}
              aria-current={id === current ? "page" : undefined}
              className="inline-flex min-h-[46px] items-center rounded-md text-note font-medium decoration-red decoration-3 underline-offset-9 outline-offset-4 ring-focus hover:underline hover:decoration-current hover:decoration-auto aria-[current=page]:underline"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 phone:gap-1">
          <ButtonLink variant="quiet" href={routes.buy} aria-label={`${left}. Buy more`}>
            {left}
          </ButtonLink>
          <ThemeButton />
          <Link
            href={routes.studioName}
            aria-label="Your Studio"
            className="ml-1 inline-flex min-h-[46px] items-center gap-2.5 rounded-full text-note font-semibold outline-offset-3 ring-focus"
          >
            <AccountPicture who="camera" />
            <span className="phone:hidden">Your Studio</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
