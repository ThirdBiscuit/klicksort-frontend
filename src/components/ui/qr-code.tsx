const SQUARES =
  "M9 0h2v1h-2zM16 0h1v1h-1zM12 1h1v1h-1zM14 1h2v1h-2zM8 2h1v1h-1zM10 2h2v1h-2zM14 2h2v1h-2zM8 3h2v1h-2zM13 3h3v1h-3zM8 4h3v1h-3zM14 4h1v1h-1zM8 5h4v1h-4zM13 5h4v1h-4zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM8 7h3v1h-3zM15 7h2v1h-2zM0 8h1v1h-1zM2 8h5v1h-5zM10 8h1v1h-1zM12 8h4v1h-4zM18 8h5v1h-5zM0 9h2v1h-2zM8 9h3v1h-3zM12 9h1v1h-1zM16 9h1v1h-1zM21 9h2v1h-2zM3 10h1v1h-1zM6 10h2v1h-2zM9 10h2v1h-2zM12 10h1v1h-1zM14 10h2v1h-2zM18 10h1v1h-1zM23 10h2v1h-2zM1 11h1v1h-1zM3 11h1v1h-1zM7 11h6v1h-6zM14 11h3v1h-3zM18 11h2v1h-2zM24 11h1v1h-1zM1 12h4v1h-4zM6 12h1v1h-1zM10 12h1v1h-1zM13 12h2v1h-2zM17 12h7v1h-7zM0 13h1v1h-1zM4 13h1v1h-1zM8 13h3v1h-3zM12 13h2v1h-2zM16 13h2v1h-2zM19 13h1v1h-1zM21 13h1v1h-1zM0 14h1v1h-1zM2 14h1v1h-1zM4 14h3v1h-3zM8 14h1v1h-1zM10 14h1v1h-1zM13 14h3v1h-3zM18 14h1v1h-1zM20 14h1v1h-1zM22 14h3v1h-3zM0 15h1v1h-1zM2 15h1v1h-1zM8 15h2v1h-2zM12 15h1v1h-1zM15 15h1v1h-1zM17 15h1v1h-1zM23 15h1v1h-1zM0 16h2v1h-2zM4 16h3v1h-3zM8 16h1v1h-1zM12 16h11v1h-11zM8 17h1v1h-1zM14 17h1v1h-1zM16 17h1v1h-1zM20 17h3v1h-3zM24 17h1v1h-1zM9 18h4v1h-4zM14 18h1v1h-1zM16 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM22 18h3v1h-3zM8 19h1v1h-1zM11 19h1v1h-1zM16 19h1v1h-1zM20 19h1v1h-1zM8 20h1v1h-1zM11 20h1v1h-1zM15 20h6v1h-6zM23 20h2v1h-2zM8 21h1v1h-1zM12 21h2v1h-2zM17 21h5v1h-5zM23 21h2v1h-2zM8 22h3v1h-3zM13 22h2v1h-2zM16 22h1v1h-1zM19 22h1v1h-1zM22 22h1v1h-1zM24 22h1v1h-1zM9 23h2v1h-2zM12 23h2v1h-2zM15 23h2v1h-2zM18 23h3v1h-3zM24 23h1v1h-1zM8 24h1v1h-1zM12 24h1v1h-1zM14 24h1v1h-1zM17 24h8v1h-8z";

const CORNERS = [
  [0, 0],
  [18, 0],
  [0, 18],
];

// The event's QR code. The three corners have eyes
export function QrCode({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="-3 -3 31 31"
      role="img"
      aria-label="The event’s QR code"
      className={`block flex-none rounded-[18px] bg-white text-night ${className}`}
    >
      <path d={SQUARES} fill="currentColor" />
      {CORNERS.map(([x, y]) => (
        <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}>
          <rect x="0.5" y="0.5" width="6" height="6" rx="0.5" fill="none" stroke="currentColor" />
          <rect x="2" y="2" width="3" height="3" rx="0.9" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}
