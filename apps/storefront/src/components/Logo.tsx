/**
 * The Protatva mark: the stem of a P with a leaf for its bowl. One shape, two
 * readings — a letter and a growing thing.
 *
 * Drawn rather than imported so it stays sharp at any size, inherits nothing,
 * and costs no network request. `app/icon.svg` is the same mark on a brown
 * tile, for the browser tab.
 */
export function LogoMark({ className = "h-8 w-8 sm:h-9 sm:w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" role="presentation" className={className}>
      <defs>
        <linearGradient id="protatva-leaf" x1="20%" y1="100%" x2="90%" y2="0%">
          <stop offset="0%" stopColor="#2F6B1E" />
          <stop offset="60%" stopColor="#5BA02C" />
          <stop offset="100%" stopColor="#8CC63F" />
        </linearGradient>
      </defs>

      {/* The stem of the P, carried below the bowl like a descender. */}
      <rect x="15" y="9" width="7" height="47" rx="3.5" fill="#5A3A1E" />

      {/* The bowl, drawn as a leaf rising to the right. */}
      <path
        d="M22 38 C24 20 32 11 48 9 C50 25 42 36 22 38 Z"
        fill="url(#protatva-leaf)"
      />

      {/* Midrib, in turmeric. */}
      <path
        d="M24.5 35.5 C30 28 37.5 18.5 46.5 11.5"
        fill="none"
        stroke="#EBB34A"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({
  className = "",
  tagline = false,
}: {
  className?: string;
  tagline?: boolean;
}) {
  return (
    <span className={"flex items-center gap-2.5 " + className}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] font-semibold tracking-[0.12em] sm:text-[1.35rem] sm:tracking-[0.14em]">
          PROTATVA
        </span>
        {tagline ? (
          <span className="mt-1 text-[0.58rem] uppercase tracking-[0.22em] opacity-60">
            The essence of wellness
          </span>
        ) : null}
      </span>
    </span>
  );
}
