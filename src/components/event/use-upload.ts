import { useEffect, useEffectEvent, useState } from "react";
import { useLater, useReducedMotion } from "@/lib/hooks";
import { clamp, seededRandom } from "@/lib/math";
import { EVENT_IN, type EventState, type Folder } from "./sample-events";

export type Step = Exclude<EventState, "host">;

// How far the event is, and the photos that go in
export function useUpload(state: EventState) {
  const { event, photosIn: photosAtFirst } = EVENT_IN[state];
  const allPhotos = event.folders.reduce((sum, folder) => sum + folder.count, 0);
  const still = useReducedMotion();
  const later = useLater();
  const [step, setStep] = useState<Step>(state === "host" ? "empty" : state);
  const [photosIn, setPhotosIn] = useState(photosAtFirst);
  const [expected, setExpected] = useState(allPhotos);
  const [batch, setBatch] = useState(0); // counts the batches, each is a photo dropping into Trunk
  const [paused, setPaused] = useState(false);
  const [needYou, setNeedYou] = useState(event.needYou);

  function start() {
    setStep("uploading");
    setPaused(false);
    setPhotosIn(Math.max(1, photosIn)); // you see the first one go in at once
    setExpected(allPhotos + event.extra);
  }

  // Answers one kind of problem. The last answer finishes the upload
  function answer(files: number, added: number) {
    setPhotosIn(photosIn + added);
    setNeedYou(needYou - files);
    if (needYou === files) later(still ? 0 : 300, () => setStep("done"));
  }

  const addBatch = useEffectEvent((more: number) => {
    const next = Math.min(expected, photosIn + more);
    setPhotosIn(next);
    setBatch(batch + 1);
    return next === expected;
  });

  const finish = useEffectEvent(() => {
    setPhotosIn(expected - event.needYou);
    setStep(event.needYou ? "problems" : "done");
  });

  const running = step === "uploading" && !paused && !still;
  const least = event.extra ? 9 : 18; // photos in a batch
  useEffect(() => {
    if (!running) return;
    const random = seededRandom(4);
    let timer = setTimeout(function tick() {
      const allIn = addBatch(least + Math.round(random() * 16));
      timer = allIn ? setTimeout(finish, 900) : setTimeout(tick, 1300);
    }, 500);
    return () => clearTimeout(timer);
  }, [running, least]);

  return {
    event,
    step,
    setStep,
    photosIn,
    expected,
    folders: fill(event.folders, step === "done" ? expected : photosIn, expected),
    batch,
    paused,
    setPaused,
    needYou,
    start,
    answer,
  };
}

export type Upload = ReturnType<typeof useUpload>;

export type FilledFolder = Folder & { photosIn: number };

// The folders fill up one after the other. Extra photos go in the last one
function fill(folders: Folder[], photosIn: number, expected: number): FilledFolder[] {
  let before = 0;
  return folders.map((folder, i) => {
    const count = i === folders.length - 1 ? expected - before : folder.count;
    const filled = { ...folder, count, photosIn: clamp(photosIn - before, 0, count) };
    before += count;
    return filled;
  });
}
