"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { BlockedScreen } from "./blocked-screen";
import { ClosedScreen } from "./closed-screen";
import { EarlyScreen } from "./early-screen";
import { FoundScreen } from "./found-screen";
import { LinkScreen } from "./link-screen";
import { NobodyScreen } from "./nobody-screen";
import { PhotoList } from "./photo-list";
import { PhotoScreen } from "./photo-screen";
import { PinScreen } from "./pin-screen";
import { TABS, type ScreenName } from "./sample-event";
import { SelfieScreen } from "./selfie-screen";
import { SignInScreen } from "./sign-in-screen";

// The guest's own page: from the link, over the selfie, to their photos
export function GuestFlow({ firstScreen, firstTab }: { firstScreen: ScreenName; firstTab: string }) {
  const [screen, setScreen] = useState(firstScreen);
  const [tabId, setTabId] = useState(firstTab);
  const [photo, setPhoto] = useState(0); // which one of the tab is open
  const [photoFrom, setPhotoFrom] = useState<ScreenName>("list"); // where it goes back to
  const [framed, setFramed] = useState(true); // the corners around your face
  const [fullSize, setFullSize] = useState(false); // how you like to save your photos
  const listScroll = useRef(0);

  const tab = TABS.find(({ id }) => id === tabId) ?? TABS[0];

  // Every screen starts at the top, but the list is where you left it when a photo closes
  function goTo(next: ScreenName) {
    if (screen === "list") listScroll.current = window.scrollY;
    flushSync(() => setScreen(next));
    window.scrollTo(0, screen === "photo" && next === "list" ? listScroll.current : 0);
  }

  function openPhoto(index: number) {
    setPhoto(index);
    setPhotoFrom(screen);
    goTo("photo");
  }

  function openList(id: string) {
    setTabId(id);
    goTo("list");
  }

  const toLink = () => goTo("link");
  const toSelfie = () => goTo("selfie");

  switch (screen) {
    case "link":
      return <LinkScreen onStart={toSelfie} />;
    case "early":
      return <EarlyScreen />;
    case "signin":
      return <SignInScreen onDone={toLink} />;
    case "pin":
      return <PinScreen onDone={toLink} />;
    case "selfie":
      return <SelfieScreen onTake={() => goTo("looking")} onCancel={toLink} />;
    case "blocked":
      return <BlockedScreen onRetry={toSelfie} onCancel={toLink} />;
    case "looking":
    case "found":
      return (
        <FoundScreen
          found={screen === "found"}
          onFound={() => setScreen("found")}
          onOpenPhoto={() => {
            setTabId("you");
            openPhoto(0);
          }}
          onSeePhotos={() => openList("you")}
          onRetry={toSelfie}
        />
      );
    case "none":
      return <NobodyScreen onRetry={toSelfie} onSeeAll={() => openList("all")} />;
    case "closed":
      return <ClosedScreen />;
    case "photo":
      return (
        <PhotoScreen
          tab={tab}
          index={photo}
          onIndexChange={setPhoto}
          framed={framed}
          onFramedChange={setFramed}
          onBack={() => goTo(photoFrom)}
        />
      );
    case "list":
    case "save":
      return (
        <PhotoList
          tab={tab}
          onTabChange={setTabId}
          framed={framed}
          onFramedChange={setFramed}
          saving={screen === "save"}
          onSavingChange={(saving) => setScreen(saving ? "save" : "list")}
          fullSize={fullSize}
          onFullSizeChange={setFullSize}
          onOpenPhoto={openPhoto}
          onRetry={toSelfie}
        />
      );
  }
}
