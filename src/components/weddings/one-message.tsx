"use client";

import { useState } from "react";
import { AccountPicture, Photo } from "@/components/ui/pictures";
import { GUESTS, type Guest } from "@/lib/guests";
import { useLater, useReducedMotion, useSeen } from "@/lib/hooks";
import { Paragraph, Section, SectionTitle } from "./section";

type Message = { from: Guest; text: string };

const QUESTIONS: Message[] = [
  { from: "thali", text: "Bhaiya, photos kab milenge?" },
  { from: "chair", text: "Mere wale bhej do please" },
];
const REPLIES: Message[] = [
  { from: "cooler", text: "Ek selfie, bas?" },
  { from: "handbag", text: "57 photos mil gayi" },
  { from: "speaker", text: "Dadi ji ne khud kar liya" },
];

// When each message comes, in milliseconds. The third one is your link,
// and it takes a moment before somebody answers
const TIMES = [770, 1290, 1810, 2830, 3350, 3870];

const appear = (shown: boolean) =>
  `[transition:opacity_220ms,translate_360ms_var(--ease-out)] motion-reduce:transition-none ${shown ? "" : "translate-y-3.5 opacity-0"}`;

export function OneMessage() {
  const still = useReducedMotion();
  const later = useLater();
  const [sent, setSent] = useState(0);
  const chat = useSeen<HTMLDivElement>(0.35, () => {
    if (still) setSent(TIMES.length);
    else TIMES.forEach((time, i) => later(time, () => setSent(i + 1)));
  });

  return (
    <Section aria-label="One message">
      <div className="grid grid-cols-[minmax(0,560px)_minmax(0,1fr)] items-center gap-24 tab:grid-cols-1 tab:gap-10">
        <div
          ref={chat}
          role="group"
          aria-label="The family group"
          className="flex flex-col gap-3 rounded-[32px] bg-panel p-[26px] phone:rounded-3xl phone:p-4"
        >
          {QUESTIONS.map((message, i) => (
            <ChatMessage key={message.from} {...message} shown={sent > i} />
          ))}
          <LinkMessage shown={sent > 2} />
          {REPLIES.map((message, i) => (
            <ChatMessage key={message.from} {...message} shown={sent > i + 3} />
          ))}
        </div>
        <div className="tab:order-first">
          <SectionTitle>One message to the family group</SectionTitle>
          <Paragraph className="mt-[22px] max-w-[480px]">
            Send the link once. It opens in the phone’s browser, so there’s no app and no password.
            Dadi ji can do it herself.
          </Paragraph>
        </div>
      </div>
    </Section>
  );
}

function ChatMessage({ from, text, shown }: Message & { shown: boolean }) {
  return (
    <div className={`flex items-end gap-2.5 ${appear(shown)}`}>
      <AccountPicture who={from} className="size-11" />
      <div className="rounded-[20px] rounded-bl-md bg-card px-4 pt-2.5 pb-3 leading-[1.3]">
        <span className="block text-note font-semibold text-soft">{GUESTS[from].name}</span>
        {text}
      </div>
    </div>
  );
}

function LinkMessage({ shown }: { shown: boolean }) {
  return (
    <div
      className={`w-[76%] self-end rounded-[22px] rounded-br-md bg-ink p-2 text-bg phone:w-[86%] ${appear(shown)}`}
    >
      <div className="aspect-3/2">
        <Photo
          id="group3"
          alt="Sample photo. Radio and Cassette with all their guests"
          className="rounded-[15px]"
        />
      </div>
      <div className="px-2.5 pt-3 pb-2">
        <b className="block leading-[1.2] font-bold">Radio weds Cassette</b>
        <span className="mt-[3px] block text-note leading-[1.35]">
          Take a selfie, get your photos. From Your Studio.
        </span>
      </div>
    </div>
  );
}
