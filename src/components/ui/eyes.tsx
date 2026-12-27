// Every switch is a face: awake when it is on, asleep when it is off

function Eyes({ open, className }: { open: boolean; className: string }) {
  const eye = `rounded-[2px] transition-[width,height] duration-200 ${open ? "h-2.5 w-1" : "h-[3px] w-[7px]"} ${className}`;
  return (
    <>
      <span className={eye} />
      <span className={eye} />
    </>
  );
}

// A round face, for picking one of a few or for marking a photo
export function EyeBadge({ open, className = "" }: { open: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex size-[30px] flex-none items-center justify-center gap-[5px] rounded-full transition-colors duration-200 ${open ? "bg-ok" : "bg-off"} ${className}`}
    >
      <Eyes open={open} className="bg-white" />
    </span>
  );
}

// The picture of a switch. The button around it has role="switch"
export function EyeSwitch({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`block w-[62px] flex-none rounded-full p-1 transition-colors duration-200 ${on ? "bg-ok" : "bg-off"}`}
    >
      <span
        className={`flex size-7 items-center justify-center gap-[5px] rounded-full bg-white transition-transform duration-260 ease-out ${on ? "translate-x-[26px]" : ""}`}
      >
        <Eyes open={on} className="bg-night" />
      </span>
    </span>
  );
}
