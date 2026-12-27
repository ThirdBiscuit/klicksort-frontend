import { useState, type ReactNode } from "react";
import { RuleSwitches } from "@/components/studio/rule-switches";
import { QrCode } from "@/components/ui/qr-code";
import { TextButton } from "@/components/ui/text-link";
import { DEFAULT_RULES, describeRules } from "@/lib/events";
import { DeleteEvent } from "./delete-event";
import { EventHost } from "./event-host";
import type { StudioEvent } from "./sample-events";
import { PartHelp, PartTitle } from "./side-texts";

type Props = { event: StudioEvent; photosIn: number; addingHost: boolean };

// Everything about the event that isn't a photo
export function SideColumn({ event, photosIn, addingHost }: Props) {
  const [rules, setRules] = useState(DEFAULT_RULES);
  const [pin, setPin] = useState("2046");
  const [changing, setChanging] = useState(false);
  const hasGuests = event.guests > 0;
  const hasHost = event.host !== undefined;

  let saved = "You’ll see here how many have their photos.";
  if (hasGuests) {
    saved = "1,406 photos saved. ";
    saved += rules.signIn
      ? "New guests sign in from now on."
      : "Turn on sign-in to get names and emails.";
  }

  return (
    <aside aria-label="About this event" className="divide-y divide-line">
      <div className="pb-6">
        <h2 className="mb-3.5 text-step leading-[1.08] font-bold tracking-[-0.016em]">
          For the door
        </h2>
        <div className="flex items-center gap-[18px]">
          <QrCode className="size-[148px] shadow-[0_0_0_1px_var(--line)]" />
          <div className="grid justify-items-start gap-1">
            <p className="mb-1 text-note leading-[1.38] text-pretty text-soft">
              {hasGuests
                ? "Guests scan it to open the event."
                : "Guests scan it, then open it again when the photos are up."}
            </p>
            <TextButton>Save as PNG</TextButton>
            <TextButton>Save as SVG</TextButton>
          </div>
        </div>
      </div>

      <Part>
        <PartTitle>
          {hasGuests ? `${event.guests} guests have their photos` : "No guests yet"}
        </PartTitle>
        <PartHelp>{saved}</PartHelp>
        {hasGuests && rules.signIn && (
          <TextButton className="mt-1.5">Download names and emails</TextButton>
        )}
      </Part>

      <Part>
        <EventHost host={event.host} sees={event.sees} startAsking={addingHost} />
      </Part>

      <Part>
        <PartTitle>For guests</PartTitle>
        <PartHelp live>{describeRules(rules, hasHost)}</PartHelp>
        <TextButton
          aria-expanded={changing}
          onClick={() => setChanging(!changing)}
          className="mt-1.5"
        >
          {changing ? "Done" : "Change"}
        </TextButton>
        {changing && (
          <div className="mt-3">
            <RuleSwitches
              rules={rules}
              onChange={setRules}
              pin={pin}
              onPinChange={setPin}
              hasHost={hasHost}
            />
          </div>
        )}
      </Part>

      <Part>
        <PartTitle>Open until {event.open}</PartTitle>
        <PartHelp>
          Then guests get 7 more days to save. On {event.gone} everything is deleted.
        </PartHelp>
        <DeleteEvent photosIn={photosIn} />
      </Part>
    </aside>
  );
}

function Part({ children }: { children: ReactNode }) {
  return <div className="py-6">{children}</div>;
}
