"use client";

import Link from "next/link";
import { useState, type PointerEvent, type ReactNode } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { EyeBadge } from "@/components/ui/eyes";
import { PageTitle } from "@/components/ui/page-title";
import { Photo } from "@/components/ui/pictures";
import { ProgressBar } from "@/components/ui/progress-bar";
import type { Crowd } from "@/lib/crowd";
import { useLater } from "@/lib/hooks";
import { pointOn, useParty } from "@/lib/party";
import type { PhotoId } from "@/lib/photos";
import { routes } from "@/lib/routes";
import { smallTalk } from "@/lib/small-talk";

const NEED_YOU: (Omit<RowProps, "children"> & { action: string })[] = [
  {
    name: "Year-end party",
    day: "23 Dec 2026",
    cover: "audience",
    href: routes.uploadingEvent,
    status: "740 photos still to go",
    progress: 2380 / 3120,
    note: "2,380 of 3,120 are in",
    action: "Carry on uploading",
  },
  {
    name: "College reunion",
    day: "22 Nov 2026",
    cover: "dance2",
    href: routes.buy,
    status: "Deleted in 4 days",
    note: "It’s closed, but guests can still save. 174 have their photos.",
    action: "Keep 30 more days, ₹149",
  },
  {
    name: "Kavita turns 50",
    day: "1 Dec 2026",
    cover: "cake",
    href: routes.buy,
    status: "Closes in 6 days",
    note: "58 guests have their photos",
    action: "Keep 30 more days, ₹149",
  },
];

const GUESTS = 212;
const NEW_GUESTS = 14; // since yesterday

const onLaptops = smallTalk({ size: 84, rows: 2, seed: 6, lift: 3.4, pitch: 4.8 });
const onPhones = smallTalk({ size: 62, rows: 2, seed: 6, lift: 3.4, pitch: 4.1 });
const arrange = (width: number, height: number) =>
  (width <= 720 ? onPhones : onLaptops)(width, height);

export function YourEvents() {
  const later = useLater();
  const [guests, setGuests] = useState(GUESTS);
  const [copied, setCopied] = useState(false);
  const { canvas, crowd } = useParty({ arrange, view: 700, lightOnPhones: true, onReady: arrive });

  // The guests who came since yesterday hop in from the side, and the number counts them in
  function arrive(party: Crowd) {
    party.look("party", true);
    if (party.still) return;
    const newcomers = party.members
      .toSorted((a, b) => b.x - a.x || b.y - a.y)
      .slice(0, NEW_GUESTS);
    setGuests(GUESTS - NEW_GUESTS);
    party.walkIn(newcomers, 460, 330, {
      onArrive: () => setGuests((count) => Math.min(GUESTS, count + 1)),
      onAllHere: () => {
        setGuests(GUESTS);
        party.look("party");
      },
    });
  }

  function lookAtPointer(event: PointerEvent) {
    if (event.pointerType !== "touch") crowd.current?.look(pointOn(event));
  }

  function copyLink() {
    setCopied(true);
    crowd.current?.hopAll(1.9, 0.5, 0);
    later(2200, () => setCopied(false));
  }

  return (
    <main className="pt-11 phone:pt-7 phone:pb-[70px]">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3.5">
          <PageTitle>Your events</PageTitle>
          <ButtonLink variant="primary" href={routes.newEvent}>
            New event
          </ButtonLink>
        </div>

        <section aria-label="Needs you" className="mt-[34px] phone:mt-7">
          <GroupTitle>
            <EyeBadge open className="bg-red!" />3 need you
          </GroupTitle>
          <div className="border-b border-line">
            {NEED_YOU.map(({ action, ...event }) => (
              <EventRow key={event.name} {...event}>
                <ButtonLink variant="outlineSmall" href={event.href}>
                  {action}
                </ButtonLink>
              </EventRow>
            ))}
          </div>
        </section>

        <section aria-label="All sorted" className="mt-[46px] phone:mt-7">
          <GroupTitle>
            <EyeBadge open={false} className="bg-ok!" />1 is all sorted
          </GroupTitle>
          <EventRow
            name="Silver jubilee"
            day="20 Dec 2026"
            cover="group"
            href={routes.event}
            status={`${guests} guests have their photos`}
            note="14 since yesterday. 1,406 photos saved. Open until 19 January."
          >
            <Button variant="outlineSmall" onClick={copyLink}>
              {copied ? "Link copied" : "Copy link"}
            </Button>
            <ButtonLink variant="quiet" href={routes.event}>
              Open
            </ButtonLink>
          </EventRow>
        </section>
      </div>

      <canvas
        ref={canvas}
        role="img"
        aria-label="A party of guests in twos and threes, turned to each other"
        onPointerMove={lookAtPointer}
        onPointerLeave={() => crowd.current?.look("party")}
        className="mt-1.5 block h-[250px] w-full phone:h-[186px]"
      />
    </main>
  );
}

function GroupTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-3.5 flex items-center gap-3 text-title leading-[1.1] font-bold tracking-[-0.014em] phone:mb-3">
      {children}
    </h2>
  );
}

type RowProps = {
  name: string;
  day: string;
  cover: PhotoId;
  href: string;
  status: string;
  progress?: number; // 0 to 1
  note: string;
  children: ReactNode; // the buttons
};

function EventRow({ name, day, cover, href, status, progress, note, children }: RowProps) {
  return (
    <div className="grid min-h-[117px] grid-cols-[126px_minmax(0,1fr)_minmax(0,1.36fr)_262px] items-center gap-7 border-t border-line tab:grid-cols-[104px_minmax(0,1fr)_auto] tab:gap-x-[22px] tab:gap-y-2 tab:py-5 phone:grid-cols-[84px_minmax(0,1fr)] phone:gap-x-4 phone:gap-y-1 phone:pt-[18px]">
      <div className="aspect-3/2 tab:row-span-2 phone:row-span-2">
        <Photo id={cover} small alt="" className="rounded-xl" />
      </div>
      <div>
        <Link
          href={href}
          className="inline-block rounded-md text-title leading-[1.12] font-bold tracking-[-0.014em] decoration-2 underline-offset-5 outline-offset-4 ring-focus hover:underline phone:-my-3 phone:py-3"
        >
          {name}
        </Link>
        <p className="mt-[5px] text-note leading-[1.35] text-soft">{day}</p>
      </div>
      <div className="tab:col-start-2 phone:col-span-full phone:mt-2.5">
        <b className="block text-title leading-[1.12] font-bold tracking-[-0.014em] tabular-nums">
          {status}
        </b>
        {progress !== undefined && (
          <ProgressBar share={progress} className="mt-2.5 h-2.5 max-w-[300px]" />
        )}
        <p className="mt-[5px] text-note leading-[1.35] text-pretty text-soft">{note}</p>
      </div>
      <div className="flex justify-end gap-2 tab:col-start-3 tab:row-span-2 tab:row-start-1 tab:flex-col phone:col-span-full phone:row-auto phone:mt-3 phone:flex-row phone:justify-start">
        {children}
      </div>
    </div>
  );
}
