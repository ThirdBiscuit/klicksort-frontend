import type { Ref } from "react";

type Props = {
  ref: Ref<HTMLButtonElement>;
  agreed: boolean;
  forgotten: boolean;
  onClick: () => void;
};

// Without this the event can't be created
export function Agreement({ ref, agreed, forgotten, onClick }: Props) {
  let border = "border-rim";
  if (agreed) border = "border-ink";
  if (forgotten) border = "border-red";

  return (
    <div className="mt-[38px] phone:mt-8">
      <button
        ref={ref}
        type="button"
        role="checkbox"
        aria-checked={agreed}
        onClick={onClick}
        className={`flex w-full cursor-pointer items-start gap-4 rounded-[20px] border-2 px-5 pt-[19px] pb-5 text-left text-body leading-[1.32] font-semibold outline-offset-3 transition-[border-color] duration-140 ring-focus hover:border-ink ${border}`}
      >
        <span
          aria-hidden="true"
          className={`-mt-0.5 flex size-7 flex-none items-center justify-center rounded-lg border-2 border-ink text-bg transition-[background-color] duration-140 ${agreed ? "bg-ink" : ""}`}
        >
          {agreed && <TickIcon />}
        </span>
        My client agrees to face matching on these photos, children included.
      </button>
      {forgotten && (
        <p role="alert" className="mt-2.5 text-note font-semibold text-red">
          Tick this first. Then create the event.
        </p>
      )}
    </div>
  );
}

function TickIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-[18px] flex-none"
    >
      <path d="M4 10.6 8.2 15 16 5.8" />
    </svg>
  );
}
