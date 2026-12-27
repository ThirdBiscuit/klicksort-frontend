import { useState } from "react";
import { ChoiceCard } from "@/components/ui/choice-card";
import { useLater } from "@/lib/hooks";
import { commas } from "@/lib/math";
import { FolderSwitches } from "./folder-switches";
import { EVENT, PHOTOS_IN, type HostFolder, type Sees } from "./host-event";
import { Padlock } from "./padlock";
import { SendLink } from "./send-link";
import { Title } from "./title";

const CHOICES: { id: Sees; name: string; help: string }[] = [
  {
    id: "own",
    name: "Only their own",
    help: "A selfie finds the photos a guest is in. They see nothing else.",
  },
  {
    id: "all",
    name: "Every photo",
    help: "Anyone with the link can look through all of them, folder by folder.",
  },
];

type Props = {
  sees?: Sees; // nothing until the host chooses
  saved: boolean; // they chose just now
  onChoose: (sees: Sees) => void;
  folders: HostFolder[];
  onChangeFolder: (name: string, change: Partial<HostFolder>) => void;
  onOpenFolder: (name: string) => void;
};

export function WhoSeesWhat(props: Props) {
  const { sees, saved, onChoose, folders, onChangeFolder, onOpenFolder } = props;
  const later = useLater();
  const [jumping, setJumping] = useState(false);

  let status = "You can change this whenever you like.";
  if (saved) status = "Saved. Guests see it this way from now on.";
  if (!sees) status = "Until you choose, guests see only their own.";

  function choose(next: Sees) {
    onChoose(next);
    setJumping(true);
    later(170, () => setJumping(false));
  }

  return (
    <div className="grid grid-cols-[minmax(0,560px)_minmax(0,1fr)] items-start gap-x-20 tab:block">
      <div>
        <p className="mb-2 text-note leading-[1.35] text-pretty text-soft">
          {EVENT.name}, {commas(PHOTOS_IN)} photos
        </p>
        <Title>Who sees what?</Title>
      </div>

      {/* Next to everything else, and it stays in sight while you scroll */}
      <div className="sticky top-10 col-start-2 row-span-4 row-start-1 tab:static">
        <Padlock
          open={sees === "all"}
          jumping={jumping}
          label={sees === "all" ? "Padlock, open" : "Padlock, shut"}
        />
      </div>

      <section aria-label="What guests see" className="mt-[22px]">
        <div role="radiogroup" aria-label="Guests can see" className="grid gap-2.5">
          {CHOICES.map(({ id, name, help }) => (
            <ChoiceCard
              key={id}
              name={name}
              help={help}
              chosen={sees === id}
              onChoose={() => choose(id)}
            />
          ))}
        </div>
        <p
          role="status"
          className="mt-3.5 mb-[1em] min-h-6 text-note leading-[1.38] text-pretty text-soft"
        >
          {status}
        </p>
      </section>

      <FolderSwitches folders={folders} onChange={onChangeFolder} onOpen={onOpenFolder} />
      <SendLink sees={sees} folders={folders} />
    </div>
  );
}
