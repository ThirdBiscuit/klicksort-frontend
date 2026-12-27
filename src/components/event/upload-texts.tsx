import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress-bar";
import { useReducedMotion } from "@/lib/hooks";
import { commas } from "@/lib/math";

// What the upload box says, for each step

type PutThemInProps = {
  dragging: boolean;
  onStart: () => void;
  onCancel?: () => void; // only when there are photos already
};

export function PutThemIn({ dragging, onStart, onCancel }: PutThemInProps) {
  let title = onCancel ? "Add more photos" : "Put the photos in";
  if (dragging) title = "Let go";

  return (
    <>
      <Title>{title}</Title>
      <Text className="mb-[22px]">
        Drop your edited folders here. They keep their names, one level deep.
      </Text>
      <div className="flex flex-wrap gap-2.5">
        <Button variant="primary" onClick={onStart}>
          Choose folders
        </Button>
        {onCancel && (
          <Button variant="outline" onClick={onCancel}>
            Never mind
          </Button>
        )}
      </div>
      <SmallPrint>JPEG, PNG, WebP or HEIC, up to 25 MB each. No RAW files.</SmallPrint>
    </>
  );
}

type CountingProps = {
  photosIn: number;
  expected: number;
  paused: boolean;
  onPause: () => void;
};

export function Counting({ photosIn, expected, paused, onPause }: CountingProps) {
  return (
    <>
      <div className="text-[104px] leading-[0.86] font-bold tracking-[-0.035em] tabular-nums phone:text-[72px]">
        {commas(photosIn)}
      </div>
      <p className="mt-3.5 leading-[1.3] font-semibold">of {commas(expected)} photos are in</p>
      <ProgressBar share={photosIn / expected} className="mt-5 mb-4 h-2.5" />
      <p className="text-note leading-[1.35] text-pretty text-soft">
        Keep this tab open. If the Wi-Fi drops, nothing is lost.
      </p>
      <Button variant="outlineSmall" onClick={onPause} className="mt-[18px]">
        {paused ? "Carry on" : "Pause"}
      </Button>
    </>
  );
}

type WifiDroppedProps = { photosIn: number; expected: number; onCarryOn: () => void };

export function WifiDropped({ photosIn, expected, onCarryOn }: WifiDroppedProps) {
  return (
    <>
      <Title>The Wi-Fi dropped. Your photos didn’t.</Title>
      <Text className="mb-[22px]">
        {commas(photosIn)} are safe. The other {commas(expected - photosIn)} carry on when you’re
        back online.
      </Text>
      <Button variant="primary" onClick={onCarryOn}>
        Carry on
      </Button>
      <SmallPrint>
        Closed the tab? Choose the same folders again. We skip what’s already in.
      </SmallPrint>
    </>
  );
}

export function AnswersNeeded({ photosIn, needYou }: { photosIn: number; needYou: number }) {
  return (
    <>
      <Title>
        {commas(photosIn)} photos are in.{" "}
        {needYou ? `${needYou} need you.` : "Nothing else needs you."}
      </Title>
      <Text>The rest are safe. Give these an answer and you’re done.</Text>
    </>
  );
}

type AllInProps = { photosIn: number; copied: boolean; onCopy: () => void };

export function AllIn({ photosIn, copied, onCopy }: AllInProps) {
  const unread = useUnreadPhotos();

  return (
    <>
      <Title>All in. Send the link.</Title>
      <Text className="mb-[22px] tabular-nums">
        {commas(photosIn)} photos in four folders.{" "}
        {unread
          ? `Faces read in ${commas(photosIn - unread)} so far.`
          : "Guests can find theirs now."}
      </Text>
      <Button variant="primary" onClick={onCopy}>
        {copied ? "Link copied" : "Copy link"}
      </Button>
    </>
  );
}

const UNREAD = 160;

// Reading the faces takes a few seconds longer than the upload
function useUnreadPhotos() {
  const still = useReducedMotion();
  const [unread, setUnread] = useState(UNREAD);

  useEffect(() => {
    if (!unread) return;
    const wait = unread === UNREAD ? 1100 : 420;
    const timer = setTimeout(() => setUnread(Math.max(0, unread - 23)), wait);
    return () => clearTimeout(timer);
  }, [unread]);

  return still ? 0 : unread;
}

function Title({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-[44px] leading-[0.98] font-bold tracking-[-0.022em] text-balance phone:text-[36px]">
      {children}
    </h2>
  );
}

function Text({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`mt-3.5 text-note leading-[1.35] text-pretty text-soft ${className}`}>
      {children}
    </p>
  );
}

function SmallPrint({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 mb-[1em] text-note leading-[1.38] text-pretty text-soft">{children}</p>
  );
}
