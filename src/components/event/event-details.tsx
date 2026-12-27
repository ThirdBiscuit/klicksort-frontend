"use client";

import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { PageTitle } from "@/components/ui/page-title";
import { BackLink } from "@/components/ui/text-link";
import { useLater } from "@/lib/hooks";
import { commas } from "@/lib/math";
import { routes } from "@/lib/routes";
import { Folders } from "./folders";
import { NeedYou } from "./need-you";
import { OpenFolder } from "./open-folder";
import type { EventState } from "./sample-events";
import { SideColumn } from "./side-column";
import { UploadBox } from "./upload-box";
import { useUpload, type FilledFolder } from "./use-upload";

// A folder you add is empty
const emptyFolder = (name: string): FilledFolder => ({
  name,
  count: 0,
  photosIn: 0,
  strip: ["dance", "dj", "jump", "cake", "chai"],
});

// One event as the photographer sees it
export function EventDetails({ state }: { state: EventState }) {
  const later = useLater();
  const upload = useUpload(state);
  const { event, step, setStep, photosIn } = upload;
  const [newFolders, setNewFolders] = useState<string[]>([]);
  const [folderName, setFolderName] = useState("Dance floor");
  const [copied, setCopied] = useState(false);

  const folders = [...upload.folders, ...newFolders.map(emptyFolder)];
  const folder = step === "folder" && folders.find(({ name }) => name === folderName);
  const guestsCanLook = step === "open" || step === "folder";

  let subtitle = event.day;
  if (step === "open") subtitle += `, ${commas(photosIn)} photos in four folders`;
  if (folder) subtitle = `${commas(folder.count)} photos`;

  function copyLink() {
    setCopied(true);
    later(2200, () => setCopied(false));
  }

  function look({ name, photos }: FilledFolder) {
    if (!photos) return;
    setFolderName(name);
    setStep("folder");
  }

  function addPhotos() {
    setStep("empty");
    window.scrollTo(0, 0);
  }

  return (
    <main className="wrap pt-11 pb-[90px] phone:pt-7 phone:pb-[70px]">
      {folder ? (
        <BackLink
          href={routes.event}
          onClick={(click) => {
            click.preventDefault();
            setStep("open");
          }}
          className="-mt-3.5 mb-1.5"
        >
          {event.name}
        </BackLink>
      ) : (
        <BackLink href={routes.studio} className="-mt-3.5 mb-1.5">
          Your events
        </BackLink>
      )}

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3.5">
        <div>
          <PageTitle>{folder ? folder.name : event.name}</PageTitle>
          <p className="mt-2.5 text-note leading-[1.35] text-pretty text-soft">{subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <ButtonLink variant="quiet" href={routes.guest}>
            See it as a guest
          </ButtonLink>
          {/* As big as the button next to it, also when it is red */}
          <Button
            variant={guestsCanLook ? "primarySmall" : "quiet"}
            onClick={copyLink}
            className="px-5! text-[17px]! phone:min-h-[46px]!"
          >
            {copied ? "Link copied" : "Copy link"}
          </Button>
        </div>
      </div>

      <div className="mt-[30px] grid grid-cols-[minmax(0,1fr)_336px] items-start gap-14 tab:grid-cols-1 tab:gap-11">
        <div className="min-w-0">
          {!guestsCanLook && <UploadBox upload={upload} copied={copied} onCopy={copyLink} />}
          {step === "problems" && <NeedYou onAnswer={upload.answer} />}
          {step !== "problems" && !folder && (
            <Folders
              folders={folders}
              photosIn={step === "open" ? photosIn : undefined}
              onLook={look}
              onAddFolder={(name) => setNewFolders([...newFolders, name])}
              onAddPhotos={addPhotos}
              className={guestsCanLook ? "" : "mt-10"}
            />
          )}
          {folder && <OpenFolder folder={folder} />}
        </div>
        <SideColumn event={event} photosIn={photosIn} addingHost={state === "host"} />
      </div>
    </main>
  );
}
