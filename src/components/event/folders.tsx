import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Photo } from "@/components/ui/pictures";
import { ProgressBar } from "@/components/ui/progress-bar";
import { usePhone } from "@/lib/hooks";
import { commas, round1 } from "@/lib/math";
import { photoRows } from "@/lib/photo-rows";
import { useColumnWidth } from "./use-column-width";
import type { FilledFolder } from "./use-upload";

const ROOM = 4000; // photos in one event
const GB_PER_PHOTO = 0.005;

type Props = {
  folders: FilledFolder[];
  photosIn?: number; // shows how much room is left
  onLook: (folder: FilledFolder) => void;
  onAddFolder: (name: string) => void;
  onAddPhotos: () => void;
  className: string;
};

export function Folders({
  folders,
  photosIn,
  onLook,
  onAddFolder,
  onAddPhotos,
  className,
}: Props) {
  const [naming, setNaming] = useState(false);

  function add(name: string) {
    setNaming(false);
    // Each name is used once: if it is there already, that folder will do
    const taken = folders.some((folder) => folder.name === name);
    if (name && !taken) onAddFolder(name);
  }

  return (
    <section aria-label="Folders" className={className}>
      <div className="mb-2 flex min-h-[58px] flex-wrap items-center justify-between gap-x-6 gap-y-3.5">
        <h2 className="text-step leading-[1.08] font-bold tracking-[-0.016em]">Folders</h2>
        <div className="flex gap-2.5">
          <Button variant="quiet" onClick={() => setNaming(true)}>
            New folder
          </Button>
          {photosIn !== undefined && (
            <Button variant="quiet" onClick={onAddPhotos}>
              Add photos
            </Button>
          )}
        </div>
      </div>
      {photosIn !== undefined && (
        <div className="pb-[22px]">
          <ProgressBar share={photosIn / ROOM} className="h-1.5" />
          <p className="mt-2.5 text-note leading-[1.35] text-soft tabular-nums">
            {commas(photosIn)} of {commas(ROOM)} photos, {round1(photosIn * GB_PER_PHOTO)} of{" "}
            {ROOM * GB_PER_PHOTO} GB
          </p>
        </div>
      )}
      {naming && <NewFolder onAdd={add} />}
      {folders.map((folder) => (
        <FolderRow key={folder.name} folder={folder} onLook={() => onLook(folder)} />
      ))}
    </section>
  );
}

function NewFolder({ onAdd }: { onAdd: (name: string) => void }) {
  const [name, setName] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    onAdd(name.trim());
  }

  return (
    <form
      onSubmit={submit}
      className="flex flex-wrap gap-2.5 border-t border-line py-5 phone:py-[18px]"
    >
      <Field
        autoFocus
        maxLength={24}
        placeholder="Folder name"
        aria-label="Folder name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        className="w-auto! min-w-[200px] flex-1"
      />
      <Button type="submit" variant="primarySmall" className="min-h-[58px]!">
        Add folder
      </Button>
    </form>
  );
}

function FolderRow({ folder, onLook }: { folder: FilledFolder; onLook: () => void }) {
  const { name, count, photosIn, strip } = folder;
  const phone = usePhone();
  const width = useColumnWidth() - (phone ? 0 : 190 + 24);
  const [photos] = photoRows(strip, width, phone ? 82 : 112, 8);

  let status = `${commas(count)} photos`;
  if (photosIn < count) status = `${commas(photosIn)} of ${commas(count)}`;
  if (!photosIn) status = "Empty";

  return (
    <div className="grid grid-cols-[190px_minmax(0,1fr)] items-center gap-6 border-t border-line py-5 phone:grid-cols-1 phone:gap-3 phone:py-[18px]">
      <div>
        <button
          type="button"
          onClick={onLook}
          className="cursor-pointer rounded-md text-left text-title leading-[1.15] font-bold tracking-[-0.012em] decoration-2 underline-offset-5 outline-offset-4 ring-focus hover:underline phone:-my-3 phone:py-3"
        >
          {name}
        </button>
        <p className="mt-[5px] text-note leading-[1.35] text-soft tabular-nums">{status}</p>
      </div>
      <div className="flex min-w-0 gap-2 overflow-hidden">
        {photos.map(({ id, width, height }, i) => (
          <div
            key={id}
            style={{ width, height }}
            className="flex-none overflow-hidden rounded-[10px] bg-blank phone:rounded-lg"
          >
            {(i + 0.5) / photos.length < photosIn / count && <Photo id={id} small />}
          </div>
        ))}
      </div>
    </div>
  );
}
