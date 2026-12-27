import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { useLater } from "@/lib/hooks";
import { commas } from "@/lib/math";
import { routes } from "@/lib/routes";
import { EVENT, type HostFolder, type Sees } from "./host-event";

export function SendLink({ sees, folders }: { sees?: Sees; folders: HostFolder[] }) {
  const later = useLater();
  const [copied, setCopied] = useState(false);

  const visible = folders
    .filter(({ on }) => on)
    .reduce((sum, { count, hidden }) => sum + count - hidden.length, 0);

  function copy() {
    setCopied(true);
    later(2200, () => setCopied(false));
  }

  return (
    <section aria-label="Send it" className="mt-[46px]">
      <h2 className="text-step leading-[1.08] font-bold tracking-[-0.016em] text-balance">
        {sees ? `${EVENT.guests} guests have their photos` : "Then send the link"}
      </h2>
      <p className="mt-1.5 text-note leading-[1.35] text-pretty text-soft">
        {sees === "all"
          ? `Right now a guest can look through ${commas(visible)} photos.`
          : "Right now each guest sees only the photos they’re in."}
      </p>
      <div className="mt-[18px] flex flex-wrap gap-2.5">
        <Button variant="primary" onClick={copy}>
          {copied ? "Link copied" : "Copy the guest link"}
        </Button>
        <ButtonLink variant="outline" href={routes.guest}>
          See it as a guest
        </ButtonLink>
      </div>
      <p className="mt-[26px] mb-[1em] text-note leading-[1.38] text-pretty text-soft">
        Guests can save until {EVENT.gone}. Then every photo and all face data is deleted. Want
        something gone sooner? Ask Your Studio to delete it.
      </p>
    </section>
  );
}
