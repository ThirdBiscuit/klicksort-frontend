"use client";

import { useState } from "react";

// A plus that turns into a minus when its question is open
function PlusMinus({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="relative size-[22px] flex-none">
      <span className="absolute top-[9.5px] left-0 h-[3px] w-full rounded-[2px] bg-current" />
      <span
        className={`absolute top-0 left-[9.5px] h-full w-[3px] rounded-[2px] bg-current transition-transform duration-220 ease-out ${open ? "scale-y-0" : ""}`}
      />
    </span>
  );
}

export type Question = { question: string; answer: string };

type Props = {
  questions: Question[];
  rowHeight?: string; // of a closed question on phones
};

// Questions that open one at a time. The first one starts open
export function Faq({ questions, rowHeight = "phone:min-h-[60px]" }: Props) {
  const [openQuestion, setOpenQuestion] = useState<string | null>(questions[0].question);

  return (
    <div className="border-b-2 border-line">
      {questions.map(({ question, answer }) => {
        const open = question === openQuestion;
        return (
          <div key={question} className="border-t-2 border-line">
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenQuestion(open ? null : question)}
              className={`flex min-h-[76px] w-full cursor-pointer items-center justify-between gap-5 py-3.5 pr-1 text-left text-title leading-[1.25] font-semibold tracking-[-0.005em] ring-focus outline-offset-2 hover:text-red focus-visible:rounded-lg phone:text-body ${rowHeight}`}
            >
              <span>{question}</span>
              <PlusMinus open={open} />
            </button>
            {open && (
              <p className="mr-[52px] max-w-[56ch] pb-7 text-pretty text-soft phone:mr-0 phone:pb-[22px]">
                {answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
