"use client";

import { useState } from "react";
import { EyeBadge, EyeSwitch } from "@/components/ui/eyes";
import { Avatar, Photo } from "@/components/ui/pictures";
import { GUESTS } from "@/lib/guests";
import { commas } from "@/lib/math";
import { isIn, photoAlt, type PhotoId } from "@/lib/photos";

// How many photos each folder has, and how many of those Radio and Thali are in
const FOLDERS = [
  { name: "Arrivals", photos: 412, radio: 5, thali: 4 },
  { name: "On stage", photos: 960, radio: 9, thali: 12 },
  { name: "Dinner", photos: 655, radio: 8, thali: 11 },
  { name: "Dance floor", photos: 1813, radio: 16, thali: 17 },
];

const SAMPLES: { id: PhotoId; folder: string }[] = [
  { id: "group", folder: "On stage" },
  { id: "award", folder: "On stage" },
  { id: "dance", folder: "Dance floor" },
  { id: "cake", folder: "Dinner" },
  { id: "gate", folder: "Arrivals" },
  { id: "selfie2", folder: "Dance floor" },
  { id: "dinner", folder: "Dinner" },
  { id: "speech", folder: "On stage" },
  { id: "dj", folder: "Dance floor" },
  { id: "jump", folder: "Dance floor" },
  { id: "chai", folder: "Dinner" },
  { id: "arch2", folder: "Arrivals" },
];

const VIEWERS = ["radio", "thali", "stranger"] as const;

type Viewer = (typeof VIEWERS)[number];

// The words under the gallery. `stop` is the sign over it when there is nothing to see
function describe(
  viewer: Viewer,
  everyPhoto: boolean,
  shut: string[],
): { head: string; note: string; stop?: string } {
  const open = FOLDERS.filter((folder) => !shut.includes(folder.name));
  if (open.length === 0) {
    return {
      stop: "Every folder is shut",
      head: "Nobody sees anything",
      note: "Open a folder and its photos come back.",
    };
  }

  const total = commas(open.reduce((sum, folder) => sum + folder.photos, 0));
  const allPhotos = shut.length ? `${total} photos` : `all ${total} photos`;

  if (viewer === "stranger") {
    return everyPhoto
      ? {
          head: `A stranger sees ${allPhotos}`,
          note: "Anyone with the link can. Add a PIN to keep strangers out.",
        }
      : {
          stop: "No photos found",
          head: "A stranger sees nothing",
          note: "They aren’t in any of the photos.",
        };
  }

  const { name } = GUESTS[viewer];
  const own = open.reduce((sum, folder) => sum + folder[viewer], 0);
  const shutNames = FOLDERS.map((folder) => folder.name).filter((folder) => shut.includes(folder));
  const shutNote = shutNames.length
    ? ` ${new Intl.ListFormat("en-GB").format(shutNames)} ${shutNames.length > 1 ? "are" : "is"} shut for everyone.`
    : "";

  return everyPhoto
    ? {
        head: `${name} sees ${allPhotos}`,
        note: `The ${own} with ${name} come first.${shutNote}`,
      }
    : {
        head: `${name} sees ${own} photos`,
        note: `Only the ones ${name} is in.${shutNote}`,
      };
}

export function ForHosts() {
  const [everyPhoto, setEveryPhoto] = useState(false);
  const [shut, setShut] = useState<string[]>([]);
  const [viewer, setViewer] = useState<Viewer>("radio");

  const toggleFolder = (name: string) =>
    setShut(shut.includes(name) ? shut.filter((other) => other !== name) : [...shut, name]);

  const canSee = (id: PhotoId, folder: string) =>
    !shut.includes(folder) && (everyPhoto || (viewer !== "stranger" && isIn(id, viewer)));

  const { head, note, stop } = describe(viewer, everyPhoto, shut);

  return (
    <section
      id="hosts"
      aria-label="For hosts"
      className="wrap grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center -scroll-mt-[60px] gap-[72px] pt-[200px] tab:grid-cols-1 tab:gap-[34px] phone:scroll-mt-4 phone:pt-16"
    >
      <div>
        <h2 className="text-h2 leading-[0.96] font-bold tracking-[-0.022em] text-balance phone:leading-[0.98]">
          The host holds the key
        </h2>
        <p className="mt-5 max-w-[430px] text-body leading-[1.45] text-pretty text-soft">
          Hand the event to your client. They choose who sees what, and you stay out of it.
        </p>

        <div className="mt-[30px] rounded-[28px] bg-card p-2 shadow-[0_0_0_1px_var(--line),0_30px_70px_-44px_var(--shade)] phone:mt-5 phone:rounded-3xl">
          <div className="flex items-center gap-3.5 px-3.5 pt-2.5 pb-3 text-body leading-tight">
            <Avatar guest="padlock" className="size-[50px]" />
            <span>
              <b className="font-bold">Padlock</b>
              <br />
              <span className="text-note text-soft">Host of Silver jubilee</span>
            </span>
          </div>
          <div role="radiogroup" aria-label="Guests can see">
            <Choice
              name="Only their own photos"
              help="A selfie finds the ones they’re in"
              chosen={!everyPhoto}
              onChoose={() => setEveryPhoto(false)}
            />
            <Choice
              name="Every photo"
              help="Anyone with the link can look through them"
              chosen={everyPhoto}
              onChoose={() => setEveryPhoto(true)}
            />
          </div>
          <div
            role="group"
            aria-label="Folders guests can open"
            className="grid grid-cols-2 gap-x-[26px] border-t border-line px-3.5 py-1.5 phone:grid-cols-1"
          >
            {FOLDERS.map(({ name }) => (
              <FolderSwitch
                key={name}
                name={name}
                open={!shut.includes(name)}
                onToggle={() => toggleFolder(name)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-[36px] bg-panel p-[26px] phone:rounded-[26px] phone:p-3.5">
        <div className="flex flex-wrap items-center gap-x-[18px] gap-y-3 text-body font-semibold">
          <span className="phone:hidden">See it as</span>
          <div
            role="group"
            aria-label="See the gallery as"
            className="flex flex-wrap gap-2 phone:gap-[5px]"
          >
            {VIEWERS.map((id) => (
              <ViewerButton
                key={id}
                viewer={id}
                chosen={id === viewer}
                onChoose={() => setViewer(id)}
              />
            ))}
          </div>
        </div>

        <div className="relative mt-5 grid grid-cols-4 gap-2 phone:mt-4 phone:grid-cols-3 phone:gap-1.5">
          {SAMPLES.map(({ id, folder }) => (
            <Tile key={id} id={id} seen={canSee(id, folder)} />
          ))}
          {stop && (
            <div className="absolute top-1/2 left-1/2 -translate-1/2 rounded-3xl bg-card px-[26px] pt-5 pb-[22px] text-body font-bold whitespace-nowrap shadow-[0_24px_60px_-24px_var(--shade)]">
              {stop}
            </div>
          )}
        </div>

        <div
          role="status"
          className="mt-[18px] min-h-[58px] text-note leading-[1.35] text-soft phone:mt-3.5 phone:min-h-[82px]"
        >
          <span className="block text-title leading-[1.15] font-bold tracking-[-0.012em] text-ink">
            {head}
          </span>
          {note}
        </div>
      </div>
    </section>
  );
}

type ChoiceProps = { name: string; help: string; chosen: boolean; onChoose: () => void };

function Choice({ name, help, chosen, onChoose }: ChoiceProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={chosen}
      onClick={onChoose}
      className="flex min-h-[72px] w-full cursor-pointer items-center gap-4 border-t border-line px-3.5 py-3 text-left text-body leading-tight font-semibold -outline-offset-3 ring-focus focus-visible:rounded-[14px]"
    >
      <EyeBadge open={chosen} />
      <span className="flex-1">
        {name}
        <span className="mt-0.5 block text-note font-normal text-soft">{help}</span>
      </span>
    </button>
  );
}

type FolderSwitchProps = { name: string; open: boolean; onToggle: () => void };

function FolderSwitch({ name, open, onToggle }: FolderSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={open}
      onClick={onToggle}
      className="flex min-h-[58px] cursor-pointer items-center gap-3 py-1.5 text-left text-note leading-[1.2] font-semibold outline-offset-2 ring-focus focus-visible:rounded-xl phone:min-h-12"
    >
      <span className="flex-1">{name}</span>
      <EyeSwitch on={open} />
    </button>
  );
}

type ViewerButtonProps = { viewer: Viewer; chosen: boolean; onChoose: () => void };

function ViewerButton({ viewer, chosen, onChoose }: ViewerButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={chosen}
      onClick={onChoose}
      className={`inline-flex min-h-[46px] cursor-pointer items-center gap-[9px] rounded-full border-2 border-transparent pr-[18px] pl-[7px] text-note leading-none font-semibold whitespace-nowrap outline-offset-2 ring-focus transition-[border-color] duration-140 hover:border-rim phone:gap-1.5 phone:pr-3 phone:pl-[5px] ${chosen ? "bg-ink text-bg" : "bg-card"}`}
    >
      {viewer === "stranger" ? (
        <>
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-full bg-blank text-soft"
          >
            ?
          </span>
          <span className="phone:hidden">A stranger</span>
          <span className="hidden phone:inline">Stranger</span>
        </>
      ) : (
        <>
          <Avatar guest={viewer} className="size-8" />
          {GUESTS[viewer].name}
        </>
      )}
    </button>
  );
}

// One photo of the gallery. When it can't be seen, two closed eyes take its place
function Tile({ id, seen }: { id: PhotoId; seen: boolean }) {
  return (
    <span className="relative block aspect-3/2 overflow-hidden rounded-[10px] bg-blank phone:nth-[n+7]:hidden">
      <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center gap-3.5">
        <span className="h-[5px] w-[18px] rounded-[3px] bg-off" />
        <span className="h-[5px] w-[18px] rounded-[3px] bg-off" />
      </span>
      <Photo
        id={id}
        small
        alt={seen ? photoAlt(id) : ""}
        className={`relative transition-opacity duration-300 ${seen ? "" : "opacity-0"}`}
      />
    </span>
  );
}
