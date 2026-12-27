import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Character } from "@/components/ui/character";
import { commas } from "@/lib/math";
import { routes } from "@/lib/routes";
import { STUDIO } from "./sample-event";
import { useCopied } from "./use-copied";

const ARROW = "M9 5l7 7-7 7";
const SHARE =
  "M12 15V3.5M7.5 7.5 12 3l4.5 4.5M5 12.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6.5";

type Props = {
  yours: boolean; // the photos above are the ones you are in
  more: number; // how many aren't shown yet
  onRetry: () => void;
};

// What comes after the photos
export function ListEnd({ yours, more, onRetry }: Props) {
  const { copied, copyLink } = useCopied();

  return (
    <>
      <div className="mx-auto mt-5 w-[min(760px,100%)] px-5 pt-5 tab:mt-0 tab:w-full">
        <Button variant="outline" className="w-full">
          Show the other {commas(more)}
        </Button>
        <div className="mt-[26px] border-b border-line">
          {yours && <Row name="Also spotted in 6 more" note="Small or blurred" icon={ARROW} />}
          <Row
            name="Send the link to family"
            note={copied ? "Link copied" : "They find their own photos the same way"}
            icon={SHARE}
            onClick={copyLink}
          />
          <Row
            name="Take the selfie again"
            note="If some of these aren’t you"
            icon={ARROW}
            onClick={onRetry}
          />
          <Row name="Want a photo taken down?" note="Ask the host or the studio" icon={ARROW} />
        </div>
      </div>

      <footer className="px-5 pt-[30px] pb-[42px] text-center">
        <div aria-hidden="true">
          <Character name="camera" frame={5} label="" className="mx-auto mb-1 w-[248px]" />
        </div>
        <div className="text-step leading-[1.05] font-bold tracking-[-0.018em]">
          Photos by {STUDIO}
        </div>
        <p className="mt-2.5 mb-5 text-soft">Planning something? They’d love to hear.</p>
        <Button variant="outline">Say hello on Instagram</Button>
        <p className="mt-[22px] text-note text-soft">
          Shared with{" "}
          <Link
            href={routes.home}
            className="inline-block rounded-md px-1 py-3 font-semibold text-ink decoration-2 underline-offset-6 outline-offset-4 ring-focus hover:underline"
          >
            KlickSort
          </Link>
        </p>
      </footer>
    </>
  );
}

type RowProps = { name: string; note: string; icon: string; onClick?: () => void };

function Row({ name, note, icon, onClick }: RowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-[72px] w-full cursor-pointer items-center justify-between gap-4 border-t border-line py-2.5 text-left leading-[1.3] font-semibold outline-offset-2 ring-focus"
    >
      <span>
        {name}
        <span className="block text-note font-normal text-soft">{note}</span>
      </span>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-[22px] flex-none"
      >
        <path d={icon} />
      </svg>
    </button>
  );
}
