import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/pictures";
import type { PhotoId } from "@/lib/photos";

type Twins = { old: PhotoId; new: PhotoId; folder: string; file: string };

// The same file name from two cameras
const TWINS: Twins[] = [
  { old: "gate2", new: "chai2", folder: "Welcome", file: "DSC_0412.jpg" },
  { old: "award2", new: "dinner2", folder: "Awards", file: "DSC_0413.jpg" },
  { old: "dance2", new: "speech2", folder: "After party", file: "DSC_0587.jpg" },
];

const REFUSED = [
  {
    title: "4 are RAW files",
    help: "Phones can’t open RAW. Export these as JPEG first.",
    files: ["DSC_0981.NEF", "DSC_0982.NEF", "DSC_1140.NEF", "IMG_2207.CR3"],
    action: "Add the JPEGs",
  },
  {
    title: "2 are over 25 MB",
    help: "Export them a little smaller first.",
    files: ["Stage_pano_1.jpg", "Stage_pano_2.jpg"],
    action: "Add the smaller ones",
  },
];

// `files` is how many the answer is about, and `added` how many of them go in
type Answer = (files: number, added: number) => void;

// The files that didn't go in by themselves
export function NeedYou({ onAnswer }: { onAnswer: Answer }) {
  const [answered, setAnswered] = useState<string[]>([]);

  function answer(group: string, files: number, added: number) {
    setAnswered([...answered, group]);
    onAnswer(files, added);
  }

  return (
    <section aria-label="Photos that need you" className="mt-5">
      {!answered.includes("twins") && (
        <SameNames onAnswer={(files, added) => answer("twins", files, added)} />
      )}
      {REFUSED.filter(({ title }) => !answered.includes(title)).map(
        ({ title, help, files, action }) => (
          <div key={title} className="border-t border-line py-[26px]">
            <GroupTitle>{title}</GroupTitle>
            <GroupHelp>{help}</GroupHelp>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {files.map((file) => (
                <span
                  key={file}
                  className="inline-flex min-h-[34px] items-center rounded-[10px] bg-quiet px-3 text-note tabular-nums"
                >
                  {file}
                </span>
              ))}
            </div>
            <div className="mt-[18px] flex flex-wrap gap-2.5">
              <Button
                variant="outlineSmall"
                onClick={() => answer(title, files.length, files.length)}
              >
                {action}
              </Button>
              <Button variant="quiet" onClick={() => answer(title, files.length, 0)}>
                Leave them out
              </Button>
            </div>
          </div>
        ),
      )}
    </section>
  );
}

// One answer for all of them, or one after the other
function SameNames({ onAnswer }: { onAnswer: Answer }) {
  const [oneByOne, setOneByOne] = useState(false);
  const [index, setIndex] = useState(0);
  const [kept, setKept] = useState(0);
  const twins = TWINS[index];

  function decide(keep: boolean) {
    if (!oneByOne) return onAnswer(TWINS.length, keep ? TWINS.length : 0);
    const keptNow = kept + (keep ? 1 : 0);
    if (index === TWINS.length - 1) return onAnswer(TWINS.length, keptNow);
    setKept(keptNow);
    setIndex(index + 1);
  }

  return (
    <div className="py-[26px]">
      <GroupTitle live>
        {oneByOne
          ? `${index + 1} of ${TWINS.length}: same name, two photos`
          : `${TWINS.length} share a name with a photo that’s already in`}
      </GroupTitle>
      <GroupHelp>Two cameras often count the same way. Are these the same photo?</GroupHelp>
      <div className="mt-[18px] grid max-w-[620px] grid-cols-2 gap-3.5">
        <Twin
          id={twins.old}
          alt="Sample photo that is already in the event"
          title={`Already in ${twins.folder}`}
          file={twins.file}
        />
        <Twin
          id={twins.new}
          alt="Sample photo you just added"
          title="The new one"
          file={twins.file}
        />
      </div>
      <div className="mt-[18px] flex flex-wrap gap-2.5">
        <Button variant="outlineSmall" onClick={() => decide(true)}>
          {oneByOne ? "Keep both" : `Keep both, for all ${TWINS.length}`}
        </Button>
        <Button variant="quiet" onClick={() => decide(false)}>
          {oneByOne ? "Skip the new one" : "Skip the new ones"}
        </Button>
        {!oneByOne && (
          <Button variant="quiet" onClick={() => setOneByOne(true)}>
            Decide one by one
          </Button>
        )}
      </div>
    </div>
  );
}

type TwinProps = { id: PhotoId; alt: string; title: string; file: string };

function Twin({ id, alt, title, file }: TwinProps) {
  return (
    <div>
      <div className="aspect-3/2">
        <Photo id={id} alt={alt} className="rounded-[14px]" />
      </div>
      <p className="mt-2 mb-[1em] text-note leading-[1.38] text-pretty text-soft">
        <b className="block font-semibold text-ink">{title}</b>
        {file}
      </p>
    </div>
  );
}

function GroupTitle({ children, live = false }: { children: ReactNode; live?: boolean }) {
  return (
    <h3
      role={live ? "status" : undefined}
      className="text-title leading-[1.08] font-bold tracking-[-0.016em] text-balance"
    >
      {children}
    </h3>
  );
}

function GroupHelp({ children }: { children: ReactNode }) {
  return <p className="mt-1.5 text-note leading-[1.35] text-pretty text-soft">{children}</p>;
}
