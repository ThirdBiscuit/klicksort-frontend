"use client";

import { useRef, useState, type MouseEvent } from "react";
import { ButtonLink } from "@/components/ui/button";
import { ChoiceCard } from "@/components/ui/choice-card";
import { Field } from "@/components/ui/field";
import { PageTitle } from "@/components/ui/page-title";
import { DEFAULT_RULES, lifeOf, NEW_EVENT } from "@/lib/events";
import { useReducedMotion } from "@/lib/hooks";
import { routes } from "@/lib/routes";
import { Agreement } from "./new-event-agreement";
import { Folders } from "./new-event-folders";
import { GuestPreview } from "./new-event-preview";
import { Question } from "./new-event-question";
import { GuestRules } from "./new-event-rules";

const SIZES = [
  {
    name: "Up to 4,000",
    help: "Pro, 20 GB. You have 5.",
    cost: "Uses 1 of your 5 events",
    left: "You’ll have 4 left. They never expire.",
    action: "Create event",
  },
  {
    name: "Up to 1,000",
    help: "Mini, 5 GB. ₹199.",
    cost: "₹199 for this event",
    left: "Your 5 Pro events stay as they are.",
    action: "Pay ₹199",
  },
];

function describeLife(date: string) {
  const life = lifeOf(date);
  if (!life) return "The 30 days start on the day you pick.";
  const start = life.ahead ? "that day" : "today";
  return `The 30 days start ${start}. Open until ${life.open}, everything deleted on ${life.gone}.`;
}

export function NewEvent() {
  const still = useReducedMotion();
  const agreement = useRef<HTMLButtonElement>(null);
  const [name, setName] = useState(NEW_EVENT.name);
  const [date, setDate] = useState(NEW_EVENT.date);
  const [size, setSize] = useState(SIZES[0]);
  const [rules, setRules] = useState(DEFAULT_RULES);
  const [agreed, setAgreed] = useState(false);
  const [forgotten, setForgotten] = useState(false); // you tried to go on without agreeing

  function create(event: MouseEvent) {
    if (agreed) return;
    event.preventDefault();
    setForgotten(true);
    agreement.current?.focus({ preventScroll: true });
    agreement.current?.scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" });
  }

  function agree() {
    setAgreed(!agreed);
    setForgotten(false);
  }

  return (
    <>
      <main className="wrap grid grid-cols-[minmax(0,640px)_344px] items-start justify-between gap-[60px] pt-11 pb-14 tab:grid-cols-[minmax(0,640px)] phone:pt-7 phone:pb-[70px]">
        <div>
          <PageTitle>New event</PageTitle>

          <Question title="What’s it called?" fieldId="event-name">
            <input
              id="event-name"
              type="text"
              maxLength={40}
              placeholder="Silver jubilee"
              autoComplete="off"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-1.5 block w-full border-b-3 border-ink pt-1 pb-3 text-[56px] leading-[1.08] font-bold tracking-[-0.022em] outline-none placeholder:text-faint placeholder:opacity-100 focus-visible:border-red focus-visible:shadow-[0_2px_0_var(--red)] phone:text-[36px]"
            />
          </Question>

          <Question title="When is it?" fieldId="event-date">
            {/* The ring also shows after a click, because a click picks the day, month or year */}
            <Field
              id="event-date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="mt-2.5 max-w-[260px] focus:outline-3 focus:outline-red"
            />
            <p role="status" className="mt-3 text-note leading-[1.38] text-pretty text-soft">
              {describeLife(date)}
            </p>
          </Question>

          <Question
            title="How many photos?"
            help="Or until the storage is full, whichever comes first."
          >
            <div
              role="radiogroup"
              aria-label="How many photos"
              className="mt-3 grid grid-cols-2 gap-3 phone:grid-cols-1"
            >
              {SIZES.map((option) => (
                <ChoiceCard
                  key={option.name}
                  name={option.name}
                  help={option.help}
                  chosen={option === size}
                  onChoose={() => setSize(option)}
                />
              ))}
            </div>
          </Question>

          <Question
            title="Folders"
            optional
            help="Guests can flip between them. Leave this empty and everything goes in one place."
            fieldId="event-folder"
          >
            <Folders fieldId="event-folder" />
          </Question>

          <Question
            title="Host’s email"
            optional
            help="Your client gets a private page and decides who sees what. Until they do, guests see only their own photos."
            fieldId="event-host"
          >
            <Field
              id="event-host"
              type="email"
              placeholder="name@example.com"
              autoComplete="off"
              className="mt-2.5"
            />
          </Question>

          <Question title="For guests">
            <GuestRules rules={rules} onChange={setRules} />
          </Question>

          <Agreement ref={agreement} agreed={agreed} forgotten={forgotten} onClick={agree} />
        </div>

        <GuestPreview name={name} date={date} rules={rules} />
      </main>

      <div className="sticky bottom-0 z-5 border-t border-line bg-bg">
        <div className="wrap flex min-h-[92px] items-center justify-between gap-5 phone:min-h-[82px] phone:gap-3.5">
          <p role="status" className="leading-[1.3]">
            <b className="font-semibold">{size.cost}</b>
            <span className="mt-px block text-note leading-[1.38] text-pretty text-soft">
              {size.left}
            </span>
          </p>
          <ButtonLink variant="primary" href={routes.emptyEvent} onClick={create}>
            {size.action}
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
