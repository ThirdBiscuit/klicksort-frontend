"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useSeen } from "@/lib/hooks";
import { routes } from "@/lib/routes";
import { useHowStory } from "./how-story";
import { SelfieStep } from "./selfie-step";
import { SendStep } from "./send-step";
import { useStudioName } from "./studio-name";
import { UploadStep } from "./upload-step";

export function HowItWorks() {
  const { name } = useStudioName();
  const story = useHowStory();
  const section = useSeen<HTMLElement>(0.01, story.rewind);

  return (
    <section
      ref={section}
      id="how"
      aria-label="How it works"
      className="wrap -scroll-mt-[60px] pt-[200px] phone:scroll-mt-4 phone:pt-16"
    >
      <h2 className="text-h2 leading-[0.96] font-bold tracking-[-0.022em] text-balance phone:leading-[0.98]">
        Two steps for you, one for them
      </h2>
      <div className="mt-12 grid grid-cols-[minmax(0,1.36fr)_minmax(0,1fr)_300px] gap-10 lap:grid-cols-[minmax(0,1fr)_300px] lap:gap-x-9 lap:gap-y-14 phone:mt-[26px] phone:grid-cols-1 phone:gap-9">
        <Step
          number={1}
          title="Upload the folders"
          text="Drop in the edited photos. They stay in the folders you made."
          className="lap:col-span-full"
        >
          <UploadStep
            uploaded={story.uploaded}
            wifi={story.wifi}
            onFlipWifi={story.flipWifi}
            onSeen={story.onUploadSeen}
          />
        </Step>
        <Step
          number={2}
          title="Send one link"
          text="Post it once in the group, or put its QR code at the door."
        >
          <SendStep
            studio={name}
            linkSent={story.linkSent}
            replied={story.replied}
            onSeen={story.onChatSeen}
          />
        </Step>
        <Step
          number={3}
          title="They take a selfie"
          text={
            <>
              No app and no sign-up.{" "}
              <Link
                href={routes.guest}
                className="-my-[11px] inline-block rounded-md py-[11px] whitespace-nowrap text-ink underline underline-offset-4 ring-focus outline-offset-4 hover:decoration-2 hover:underline-offset-6"
              >
                Try it as a guest
              </Link>
            </>
          }
        >
          <SelfieStep studio={name} selfie={story.selfie} onSeen={story.onSelfieSeen} />
        </Step>
      </div>
    </section>
  );
}

type StepProps = {
  number: number;
  title: string;
  text: ReactNode;
  className?: string;
  children: ReactNode;
};

function Step({ number, title, text, className = "", children }: StepProps) {
  return (
    <div className={`flex min-w-0 flex-col ${className}`}>
      <h3 className="flex items-baseline gap-[11px] text-step leading-[1.1] font-bold tracking-[-0.016em]">
        <span className="text-red">{number}</span>
        {title}
      </h3>
      <p className="mt-2 mb-6 min-h-[52px] text-note leading-[1.42] text-pretty text-soft lap:min-h-0 phone:mb-[18px]">
        {text}
      </p>
      {children}
    </div>
  );
}
