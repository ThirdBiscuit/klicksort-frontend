import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { TextButton } from "@/components/ui/text-link";
import { commas } from "@/lib/math";
import { routes } from "@/lib/routes";

// Asks once more before everything goes
export function DeleteEvent({ photosIn }: { photosIn: number }) {
  const [asking, setAsking] = useState(false);

  if (!asking) {
    return (
      <TextButton onClick={() => setAsking(true)} className="mt-1.5">
        Delete this event
      </TextButton>
    );
  }

  const what = photosIn ? `all ${commas(photosIn)} photos now` : "this event";
  return (
    <div role="alertdialog" aria-label="Delete this event" className="mt-4">
      <p className="leading-[1.3] font-semibold">Delete {what}? This can’t be undone.</p>
      <div className="mt-3.5 flex flex-wrap gap-2.5">
        <Button variant="outlineSmall" autoFocus onClick={() => setAsking(false)}>
          Keep them
        </Button>
        <ButtonLink variant="primarySmall" href={routes.studio}>
          Delete everything
        </ButtonLink>
      </div>
    </div>
  );
}
