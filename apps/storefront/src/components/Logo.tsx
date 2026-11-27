/* eslint-disable @next/next/no-img-element */

/**
 * The supplied logo artwork, cropped out of the designer's PDF and kept as
 * vector. Three cuts:
 *
 *   logo-lockup.svg  leaf + PROTATVA + the tagline, set in gold so it holds on
 *                    both the paper and the bark backgrounds
 *   logo-mark.svg    the leaf alone, for tiles and small marks
 *   logo-badge.svg   the circular seal, used as the browser icon
 *
 * Plain <img> rather than next/image: these are SVGs, which the optimizer
 * passes through untouched anyway, and an <img> keeps them crisp at any DPR
 * with no layout wrapper. Pass height classes only — `w-auto` keeps the
 * artwork's own proportions.
 */

export function LogoMark({ className = "h-9 w-auto" }: { className?: string }) {
  return <img src="/brand/logo-mark.svg" alt="" aria-hidden className={className} />;
}

export function Logo({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    <img
      src="/brand/logo-lockup.svg"
      alt="Protatva — the essence of wellness"
      className={className}
    />
  );
}
