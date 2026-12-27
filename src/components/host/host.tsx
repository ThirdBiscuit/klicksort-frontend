"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Door } from "./door";
import { FOLDERS, type HostFolder, type Sees } from "./host-event";
import { HostHeader } from "./host-header";
import { OpenFolder } from "./open-folder";
import { WhoSeesWhat } from "./who-sees-what";

type State = "all" | "own" | "new" | "door" | "folder";

// What the host chose before. A new host hasn't chosen yet
const CHOSEN: { [state in State]?: Sees } = { all: "all", own: "own", folder: "all" };

// The client who owns the event decides here what guests can see
export function Host({ state }: { state: State }) {
  const [signedIn, setSignedIn] = useState(state !== "door");
  const [sees, setSees] = useState(CHOSEN[state]);
  const [saved, setSaved] = useState(false);
  const [folders, setFolders] = useState(FOLDERS);
  const [openName, setOpenName] = useState(state === "folder" ? "Dance floor" : "");
  const scrolledTo = useRef(0);
  const openFolder = folders.find(({ name }) => name === openName);

  function choose(next: Sees) {
    setSees(next);
    setSaved(true);
  }

  function changeFolder(name: string, change: Partial<HostFolder>) {
    setFolders(folders.map((folder) => (folder.name === name ? { ...folder, ...change } : folder)));
  }

  function open(name: string) {
    scrolledTo.current = window.scrollY;
    setOpenName(name);
    window.scrollTo(0, 0);
  }

  // Back to where you were. The page has to be there before it can scroll
  function close() {
    flushSync(() => setOpenName(""));
    window.scrollTo(0, scrolledTo.current);
  }

  let content = (
    <WhoSeesWhat
      sees={sees}
      saved={saved}
      onChoose={choose}
      folders={folders}
      onChangeFolder={changeFolder}
      onOpenFolder={open}
    />
  );
  if (openFolder) {
    content = (
      <OpenFolder
        folder={openFolder}
        onHide={(hidden) => changeFolder(openName, { hidden })}
        onBack={close}
      />
    );
  }
  if (!signedIn) content = <Door onEnter={() => setSignedIn(true)} />;

  return (
    <div className="min-h-[max(900px,100vh)] tab:min-h-[max(844px,100vh)]">
      <HostHeader signedIn={signedIn} />
      <main className="mx-auto w-[min(1160px,100%-64px)] pt-10 pb-[90px] tab:w-[min(620px,100%-40px)] tab:pt-[18px] tab:pb-[60px]">
        {content}
      </main>
    </div>
  );
}
