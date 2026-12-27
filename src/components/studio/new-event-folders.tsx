import { useState } from "react";
import { NEW_EVENT } from "@/lib/events";

// The event's folders, and a field to add one more
export function Folders({ fieldId }: { fieldId: string }) {
  const [folders, setFolders] = useState(NEW_EVENT.folders);
  const [typed, setTyped] = useState("");

  function add() {
    const name = typed.trim();
    const taken = folders.some((folder) => folder.toLowerCase() === name.toLowerCase());
    if (name && !taken) setFolders([...folders, name]);
    setTyped("");
  }

  return (
    <div className="mt-3.5 flex flex-wrap items-center gap-2">
      {/* Keyed by place, so the focus moves on to the next folder when one is removed */}
      {folders.map((folder, index) => (
        <span
          key={index}
          className="inline-flex min-h-[50px] items-center rounded-full bg-quiet pr-1 pl-[18px] text-note font-semibold"
        >
          {folder}
          <button
            type="button"
            aria-label={`Remove ${folder}`}
            onClick={() => setFolders(folders.filter((other) => other !== folder))}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full text-soft -outline-offset-2 ring-focus hover:text-ink"
          >
            <CrossIcon />
          </button>
        </span>
      ))}
      <input
        id={fieldId}
        type="text"
        maxLength={24}
        placeholder="Add a folder"
        autoComplete="off"
        value={typed}
        onChange={(event) => setTyped(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") add();
        }}
        onBlur={add}
        className="min-h-[50px] w-[172px] rounded-full border-2 border-rim px-[18px] text-note leading-[1.2] font-medium outline-offset-2 ring-focus placeholder:text-faint placeholder:opacity-100"
      />
    </div>
  );
}

function CrossIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      aria-hidden="true"
      className="size-4"
    >
      <path d="M4 4l12 12M16 4 4 16" />
    </svg>
  );
}
