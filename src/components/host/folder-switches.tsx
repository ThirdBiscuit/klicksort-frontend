import { EyeSwitch } from "@/components/ui/eyes";
import { Photo } from "@/components/ui/pictures";
import { commas } from "@/lib/math";
import type { HostFolder } from "./host-event";

type Props = {
  folders: HostFolder[];
  onChange: (name: string, change: Partial<HostFolder>) => void;
  onOpen: (name: string) => void;
};

export function FolderSwitches({ folders, onChange, onOpen }: Props) {
  return (
    <section aria-label="Folders" className="mt-[34px]">
      <h2 className="text-step leading-[1.08] font-bold tracking-[-0.016em]">Folders</h2>
      <p className="mt-1.5 mb-3.5 text-note leading-[1.35] text-pretty text-soft">
        Switch a folder off and nobody can see it, not even people in its photos.
      </p>
      {folders.map((folder) => (
        <FolderRow
          key={folder.name}
          folder={folder}
          onOpen={() => onOpen(folder.name)}
          onSwitch={() => onChange(folder.name, { on: !folder.on })}
        />
      ))}
    </section>
  );
}

type RowProps = { folder: HostFolder; onOpen: () => void; onSwitch: () => void };

function FolderRow({ folder, onOpen, onSwitch }: RowProps) {
  const { name, count, photos, on, hidden } = folder;

  let status = `${commas(count)} photos`;
  if (hidden.length) status += `, ${hidden.length} hidden`;
  if (!on) status = "Hidden from every guest";

  return (
    <div className="flex items-center gap-3.5 border-t border-line py-3.5">
      <button
        type="button"
        aria-label={`Look inside ${name}`}
        onClick={onOpen}
        className="h-14 w-[84px] flex-none cursor-pointer overflow-hidden rounded-[10px] bg-blank outline-offset-3 ring-focus"
      >
        <Photo
          id={photos[0]}
          small
          alt=""
          className={`transition-opacity duration-200 ${on ? "" : "opacity-30"}`}
        />
      </button>
      <button
        type="button"
        onClick={onOpen}
        className="min-w-0 flex-1 cursor-pointer rounded-md py-1.5 text-left leading-[1.2] font-bold tracking-[-0.01em] decoration-2 underline-offset-4 outline-offset-3 ring-focus hover:underline"
      >
        {name}
        <span className="mt-[3px] block text-note leading-[1.2] font-normal tracking-normal text-soft">
          {status}
        </span>
      </button>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={`Guests can see ${name}`}
        onClick={onSwitch}
        className="flex min-h-12 flex-none cursor-pointer items-center rounded-[20px] outline-offset-3 ring-focus"
      >
        <EyeSwitch on={on} />
      </button>
    </div>
  );
}
