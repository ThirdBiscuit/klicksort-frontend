// `share` is from 0 to 1. The height is up to the page
export function ProgressBar({ share, className }: { share: number; className: string }) {
  return (
    <span className={`block overflow-hidden rounded-full bg-blank ${className}`}>
      <span
        className="block h-full origin-left rounded-full bg-ink transition-[scale] duration-500 ease-linear"
        style={{ scale: `${share} 1` }}
      />
    </span>
  );
}
