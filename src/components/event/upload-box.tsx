import Image from "next/image";
import { useState, type DragEvent } from "react";
import { Character } from "@/components/ui/character";
import { useReducedMotion } from "@/lib/hooks";
import { photoSrc, type PhotoId } from "@/lib/photos";
import styles from "./upload-box.module.css";
import { AllIn, AnswersNeeded, Counting, PutThemIn, WifiDropped } from "./upload-texts";
import type { Upload } from "./use-upload";

const DROPPING: PhotoId[] = [
  "dinner2", "dance2", "lawn2", "jump2", "dj2", "group2", "award2", "gate2",
];

type Props = { upload: Upload; copied: boolean; onCopy: () => void };

// Where the photos go in. Trunk opens for them
export function UploadBox({ upload, copied, onCopy }: Props) {
  const { event, step, setStep, photosIn, expected, batch, paused, setPaused } = upload;
  const still = useReducedMotion();
  const [near, setNear] = useState(false); // the pointer is over the box
  const [dragging, setDragging] = useState(false); // and it brings photos

  let trunk = 0;
  if (step === "empty" && near) trunk = 3;
  if ((step === "empty" && dragging) || step === "uploading") trunk = 6;
  if (step === "problems") trunk = 2;

  function dragOver(drag: DragEvent) {
    drag.preventDefault();
    if (step === "empty") setDragging(true);
  }

  function drop(drag: DragEvent) {
    drag.preventDefault();
    setDragging(false);
    if (step === "empty") upload.start();
  }

  return (
    <section
      aria-label="Upload"
      onDragEnter={dragOver}
      onDragOver={dragOver}
      onDragLeave={() => setDragging(false)}
      onDrop={drop}
      onPointerEnter={(pointer) => setNear(pointer.pointerType !== "touch")}
      onPointerLeave={() => setNear(false)}
      className={`relative grid min-h-[372px] grid-cols-[minmax(0,1fr)_410px] items-center overflow-hidden rounded-[32px] transition-colors duration-200 tab:grid-cols-[minmax(0,1fr)_340px] phone:grid-cols-1 phone:rounded-[26px] ${dragging ? "bg-line" : "bg-panel"}`}
    >
      <div
        role="status"
        className="relative z-3 py-[34px] pl-10 phone:px-5 phone:pt-[26px] phone:pb-[250px]"
      >
        {step === "empty" && (
          <PutThemIn
            dragging={dragging}
            onStart={upload.start}
            onCancel={event.guests ? () => setStep("open") : undefined}
          />
        )}
        {step === "uploading" && (
          <Counting
            photosIn={photosIn}
            expected={expected}
            paused={paused}
            onPause={() => setPaused(!paused)}
          />
        )}
        {step === "dropped" && (
          <WifiDropped photosIn={photosIn} expected={expected} onCarryOn={upload.start} />
        )}
        {step === "problems" && <AnswersNeeded photosIn={photosIn} needYou={upload.needYou} />}
        {step === "done" && <AllIn photosIn={photosIn} copied={copied} onCopy={onCopy} />}
      </div>

      <div
        aria-hidden="true"
        className={`absolute -right-1 bottom-1.5 w-[447px] tab:w-[360px] phone:right-0 phone:w-[330px] ${step === "dropped" ? "opacity-0" : ""}`}
      >
        <Character name="trunkopen" frame={trunk} label="Trunk" />
      </div>
      {step === "dropped" && (
        <div
          aria-hidden="true"
          className="absolute right-[30px] bottom-0 w-[366px] phone:right-5 phone:w-[250px]"
        >
          <Character name="plugboard" frame={3} label="Plugboard" />
        </div>
      )}

      {step === "uploading" && still && (
        <>
          <DroppingPhoto
            id="jump2"
            className="right-[178px] bottom-[292px] phone:right-[138px] phone:bottom-[192px]"
          />
          <DroppingPhoto
            id="dance2"
            className="right-[300px] bottom-[226px] phone:right-[260px] phone:bottom-[126px]"
          />
        </>
      )}
      {step === "uploading" && batch > 0 && (
        <DroppingPhoto
          key={batch}
          id={DROPPING[batch % DROPPING.length]}
          className={`right-[172px] bottom-[166px] phone:right-[122px] phone:bottom-[112px] ${styles.toss}`}
        />
      )}
    </section>
  );
}

function DroppingPhoto({ id, className }: { id: PhotoId; className: string }) {
  return (
    <Image
      unoptimized
      src={photoSrc(id, true)}
      alt=""
      aria-hidden="true"
      width={116}
      height={77}
      loading="eager"
      className={`pointer-events-none absolute z-1 aspect-3/2 w-[116px] rounded-[9px] shadow-[0_16px_26px_-12px_rgba(20,18,24,0.5)] phone:w-[92px] ${className}`}
    />
  );
}
