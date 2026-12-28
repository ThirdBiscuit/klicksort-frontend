import { Faq } from "@/components/site/faq";

const FAQ = [
  {
    question: "Do guests need an app?",
    answer: "No. The link opens in the phone’s browser.",
  },
  {
    question: "What can I upload?",
    answer:
      "Edited photos: JPEG, PNG, WebP or HEIC, up to 25 MB each. RAW files stay with you.",
  },
  {
    question: "Can it miss a photo?",
    answer:
      "Sometimes, in a dark room or when someone has turned away. Guests can take the selfie again. Photos where they’re small or blurred sit under “Also spotted in”.",
  },
  {
    question: "Can a stranger open the gallery?",
    answer:
      "If guests see only their own photos, someone who wasn’t there has none to see. To be safer, ask for a 4-digit PIN too.",
  },
  {
    question: "How long do photos stay up?",
    answer:
      "30 days, then 7 more to save them. After that everything is deleted. 30 extra days cost ₹149.",
  },
];

// Day 30 of 37 is 81.1% of the way along the bar
const KEPT = [
  {
    what: "A guest’s selfie",
    howLong: "Matched once, never saved",
    track: "bg-quiet",
    bar: "w-[18px] bg-red",
  },
  {
    what: "The photos",
    howLong: "30 days, then 7 more to save them",
    track: "bg-edge",
    bar: "w-[81.1%] bg-ink",
  },
  {
    what: "The face data",
    howLong: "Deleted with the photos",
    track: "bg-quiet",
    bar: "w-full bg-ink",
  },
];

const DAYS = [
  { day: "Day 1", place: "left-0" },
  { day: "Day 30", place: "left-[81.1%] -translate-x-full" },
  { day: "Day 37", place: "right-0" },
];

function WhatWeKeep() {
  return (
    <div className="relative mt-10 grid gap-6 pb-[34px]">
      {KEPT.map(({ what, howLong, track, bar }) => (
        <div key={what}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
            <b className="font-bold">{what}</b>
            <span className="text-note text-soft">{howLong}</span>
          </div>
          <div aria-hidden="true" className={`mt-[9px] h-[18px] overflow-hidden rounded-full ${track}`}>
            <div className={`h-full rounded-full ${bar}`} />
          </div>
        </div>
      ))}
      {DAYS.map(({ day, place }) => (
        <span
          key={day}
          className={`absolute bottom-0 text-note leading-[1.2] whitespace-nowrap text-soft ${place}`}
        >
          {day}
        </span>
      ))}
    </div>
  );
}

export function Questions() {
  return (
    <section
      id="questions"
      aria-label="Questions"
      className="wrap -scroll-mt-[60px] pt-[200px] phone:scroll-mt-4 phone:pt-16"
    >
      <div className="grid grid-cols-2 items-start gap-[84px] tab:grid-cols-1 tab:gap-12">
        <div>
          <h2 className="text-h2 leading-[0.96] font-bold tracking-[-0.022em] text-balance phone:leading-[0.98]">
            What we keep, and for how long
          </h2>
          <WhatWeKeep />
        </div>
        <Faq questions={FAQ} />
      </div>
    </section>
  );
}
