// Steering-wheel mark — same artwork as the favicon (src/app/icon.svg).
export default function LogoMark({
  className = "h-7 w-7",
  circle = "var(--color-graphite)",
  wheel = "var(--color-paper)",
}: {
  className?: string;
  circle?: string;
  wheel?: string;
}) {
  return (
    <svg viewBox="-2 -2 104 104" aria-hidden="true" overflow="visible" className={`shrink-0 ${className}`}>
      <circle cx="50" cy="50" r="50" fill={circle} />
      <circle cx="50" cy="50" r="35" stroke={wheel} strokeWidth="6" fill="none" />
      <path d="M17 50 L83 50" stroke={wheel} strokeWidth="7" strokeLinecap="round" />
      <path d="M50 50 L50 82" stroke={wheel} strokeWidth="7" strokeLinecap="round" />
      <circle cx="50" cy="50" r="11" fill={wheel} />
    </svg>
  );
}
