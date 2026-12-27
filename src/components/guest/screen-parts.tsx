import type { ComponentProps, ReactNode } from "react";
import { nameColor, type PhotoId } from "@/lib/photos";
import { EVENT, STUDIO } from "./sample-event";

// One screen of the guest's page. The camera and the photos are on a dark one, also when
// the rest of the page is light. On phones and tablets a screen is as high as the window,
// so that its buttons are at the bottom
export function Screen({ dark = false, children }: { dark?: boolean; children: ReactNode }) {
  return (
    <main
      data-theme={dark ? "dark" : undefined}
      className={`min-h-screen ${dark ? "bg-bg text-white" : ""}`}
    >
      <div className="flex min-h-[900px] flex-col tab:min-h-[max(844px,100vh)]">{children}</div>
    </main>
  );
}

// The bar on top: whose page this is, and one thing on the right
export function TopBar({ title = STUDIO, children }: { title?: string; children: ReactNode }) {
  return (
    <header className="mx-auto flex h-[84px] w-[min(1240px,100%-64px)] flex-none items-center justify-between gap-3.5 tab:h-[62px] tab:w-full tab:px-5">
      <span className="line-clamp-2 min-w-0 leading-[1.16] font-bold tracking-[-0.015em] wrap-anywhere">
        {title}
      </span>
      {children}
    </header>
  );
}

export function EventDay() {
  return <span className="flex-none text-note whitespace-nowrap text-soft">{EVENT.day}</span>;
}

export function EventName() {
  return <span className="max-w-[46%] min-w-0 truncate text-note text-soft">{EVENT.name}</span>;
}

export function ScreenTitle({
  className = "tab:text-[50px] max-[375px]:text-[44px]!",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <h1
      className={`text-[72px] leading-[0.95] font-bold tracking-[-0.024em] text-balance ${className}`}
    >
      {children}
    </h1>
  );
}

export function ScreenText({ className = "mt-3.5", ...props }: ComponentProps<"p">) {
  return (
    <p
      className={`text-title leading-[1.4] text-pretty text-soft tab:text-body ${className}`}
      {...props}
    />
  );
}

// The buttons. On phones they stay at the bottom of the screen
export function Dock({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`self-start tab:sticky tab:bottom-0 tab:z-3 tab:mt-auto tab:self-stretch tab:bg-bg tab:px-5 ${className}`}
      {...props}
    />
  );
}

// The second choice, under a big button
export function SoftButton(props: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className="mt-1 min-h-[50px] w-full cursor-pointer rounded-full text-note leading-[1.3] font-medium text-soft -outline-offset-3 ring-focus hover:text-ink"
      {...props}
    />
  );
}

// Words to press in the bar of a dark screen
export function BarButton(props: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className="inline-flex min-h-11 cursor-pointer items-center rounded-lg px-1 text-note leading-none font-medium decoration-2 underline-offset-6 outline-offset-2 ring-focus hover:underline focus-visible:outline-white"
      {...props}
    />
  );
}

// The big button of a dark screen
export function WhiteButton({ className, ...props }: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-14 cursor-pointer items-center justify-center rounded-full bg-white leading-none font-semibold text-night outline-offset-3 ring-focus hover:bg-[#e8e6ec] focus-visible:outline-white ${className}`}
      {...props}
    />
  );
}

// The studio's name in the corner of a photo. The photo is a size container, so the
// name grows with it
export function NameOnPhoto({ photo, className }: { photo: PhotoId; className: string }) {
  return (
    <span
      className={`absolute right-[3.5%] bottom-[4%] max-w-[90%] text-right leading-[1.1] font-bold tracking-[-0.012em] ${nameColor(photo, "br")} ${className}`}
    >
      {STUDIO}
    </span>
  );
}
