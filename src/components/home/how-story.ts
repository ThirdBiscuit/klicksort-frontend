import { useCallback, useEffect, useRef, useState } from "react";
import { useLap, useLater, usePhone, useReducedMotion } from "@/lib/hooks";
import { clamp, mix } from "@/lib/math";

// "How it works" plays as a story: the upload goes on, loses its Wi-Fi and gets it back, the link
// is sent, a selfie finds its photos and an answer comes back. All of its timing is in this file.

export const ALL_PHOTOS = 3840;
const UPLOADED_BEFORE = 1980; // when you get here, the upload is halfway
const UPLOADED_AT_CUT = 2316;

export type Selfie = "camera" | "flash" | "found";

// When the last steps play, in milliseconds
type Times = { link?: number; selfie?: number; reply?: number };

// On a big screen you see all the steps at once, so these follow the upload
const AFTER_UPLOAD: Times = { link: 250, selfie: 1500, reply: 3300 };
// On a smaller screen they wait until you get to the chat, and on a phone also to the selfie
const AT_CHAT: Times = { link: 900, selfie: 2100, reply: 3700 };
const AT_CHAT_ON_PHONE: Times = { link: 900, reply: 2300 };
const AT_SELFIE_ON_PHONE: Times = { selfie: 1200 };

export function useHowStory() {
  // Everything is finished until the story starts, and it never starts with reduced motion
  const [uploaded, setUploaded] = useState(ALL_PHOTOS);
  const [wifi, setWifi] = useState(true);
  const [linkSent, setLinkSent] = useState(true);
  const [selfie, setSelfie] = useState<Selfie>("found");
  const [replied, setReplied] = useState(true);
  const [uploadDone, setUploadDone] = useState(false);
  const [chatSeen, setChatSeen] = useState(false);
  const flips = useRef(0); // how often the visitor used the Wi-Fi switch
  const lap = useLap();
  const phone = usePhone();
  const reduced = useReducedMotion();
  const later = useLater();

  // Goes on after a while, but not if the visitor used the switch in the meantime
  function wait(ms: number) {
    const before = flips.current;
    return new Promise<void>((goOn) => {
      later(ms, () => {
        if (flips.current === before) goOn();
      });
    });
  }

  async function upload(from: number, to: number, ms: number) {
    const start = performance.now();
    let progress = 0;
    while (progress < 1) {
      progress = reduced ? 1 : clamp((performance.now() - start) / ms, 0, 1);
      setUploaded(Math.round(mix(from, to, progress)));
      await wait(70);
    }
  }

  // Whatever has already happened stays as it is
  const play = useCallback(
    ({ link, selfie, reply }: Times) => {
      if (link) later(link, () => setLinkSent(true));
      if (selfie) {
        later(selfie, () => setSelfie((now) => (now === "found" ? now : "flash")));
        later(selfie + 70, () => setSelfie("found"));
      }
      if (reply) later(reply, () => setReplied(true));
    },
    [later],
  );

  // An effect, so the story also goes on when the width changes halfway, like on a turned tablet
  const start = lap ? chatSeen : uploadDone;
  const times = phone ? AT_CHAT_ON_PHONE : lap ? AT_CHAT : AFTER_UPLOAD;
  useEffect(() => {
    if (start) play(times);
  }, [start, times, play]);

  function rewind() {
    if (reduced || flips.current > 0) return;
    setUploaded(UPLOADED_BEFORE);
    setLinkSent(false);
    setSelfie("camera");
    setReplied(false);
  }

  // The Wi-Fi drops once by itself. After that the switch is yours
  async function onUploadSeen() {
    if (reduced || flips.current > 0) return;
    await wait(300);
    await upload(UPLOADED_BEFORE, UPLOADED_AT_CUT, 1100);
    await wait(150);
    setWifi(false);
    await wait(3000);
    setWifi(true);
    await upload(UPLOADED_AT_CUT, ALL_PHOTOS, 2200);
    setUploadDone(true);
  }

  function onSelfieSeen() {
    if (phone) play(AT_SELFIE_ON_PHONE);
  }

  async function flipWifi() {
    flips.current += 1;
    if (!wifi) {
      setWifi(true);
      await upload(uploaded, ALL_PHOTOS, 2400);
      setUploadDone(true);
    } else if (uploaded < ALL_PHOTOS) {
      setWifi(false);
    } else {
      // Everything is in already, so a fresh upload starts and loses its Wi-Fi on the way
      await upload(UPLOADED_BEFORE, UPLOADED_AT_CUT, 1100);
      await wait(120);
      setWifi(false);
    }
  }

  return {
    uploaded,
    wifi,
    linkSent,
    selfie,
    replied,
    rewind,
    onUploadSeen,
    onChatSeen: () => setChatSeen(true),
    onSelfieSeen,
    flipWifi,
  };
}
