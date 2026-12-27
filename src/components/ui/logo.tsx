// "KlickSort", where the o is a red face. It scales with the font size
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline leading-none font-bold tracking-[-0.022em] ${className}`}>
      <span>
        Klick<span className="ml-[0.026em]">S</span>
      </span>
      <svg
        viewBox="0 0 30 30"
        aria-hidden="true"
        className="mt-0 mr-[0.03em] mb-[-0.016em] ml-[0.046em] block size-[0.575em] flex-none"
      >
        <circle cx="15" cy="15" r="15" fill="var(--red)" />
        <rect x="7.7" y="8" width="4.8" height="5.9" rx="2.4" fill="#fff" />
        <rect x="17.5" y="8" width="4.8" height="5.9" rx="2.4" fill="#fff" />
        <ellipse cx="15" cy="20.6" rx="3.4" ry="3.4" fill="#fff" />
      </svg>
      <span>
        r<span className="ml-[0.03em]">t</span>
      </span>
    </span>
  );
}
