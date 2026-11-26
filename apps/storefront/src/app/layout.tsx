import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Link from "next/link";
import { Logo, LogoMark } from "@/components/Logo";
import { BRAND, PRELAUNCH_TODO } from "@/lib/brand";
import "./globals.css";

// Fraunces is a warm, slightly irregular serif — it reads as something made
// by people rather than printed by a factory, which is the whole claim.
const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["SOFT", "WONK"],
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://protatvanutrition.com"),
  title: {
    default: "Protatva — natural and effective nutrition",
    template: "%s · Protatva",
  },
  description:
    "A family-made nutrition brand from Pune. Fully natural supplements, chosen with a farmer's eye, formulated by a doctor, proven by science.",
  openGraph: {
    type: "website",
    siteName: "Protatva",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={display.variable + " " + sans.variable}>
      <body className="font-sans antialiased">
        <header className="sticky top-0 z-50 border-b border-bark/[0.07] bg-paper/85 backdrop-blur">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
            <Link href="/" aria-label="Protatva, home">
              <Logo />
            </Link>
            {/* On a phone the two links live in the footer; the bar keeps the
                mark and the one thing we want tapped. */}
            <div className="flex items-center gap-6 text-sm">
              <Link
                href="/our-story"
                className="hidden text-stone transition hover:text-bark sm:inline"
              >
                Our story
              </Link>
              <Link
                href="/contact"
                className="hidden text-stone transition hover:text-bark sm:inline"
              >
                Contact
              </Link>
              <a
                href="/#waitlist"
                className="whitespace-nowrap rounded-full bg-bark px-3.5 py-2 text-[0.7rem] font-semibold tracking-wide text-paper transition hover:bg-moss sm:px-4 sm:text-xs"
              >
                Get early access
              </a>
            </div>
          </nav>
        </header>

        <main>{children}</main>

        <footer className="border-t border-bark/10 bg-bark text-paper">
          <div className="mx-auto max-w-6xl px-5 py-14">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_0.8fr]">
              <div className="max-w-xs">
                <span className="flex items-center gap-2.5">
                  <LogoMark className="h-8 w-8" />
                  <span className="flex flex-col leading-none">
                    <span className="font-display text-lg font-semibold tracking-[0.14em]">
                      PROTATVA
                    </span>
                    <span className="mt-1 text-[0.58rem] uppercase tracking-[0.22em] text-paper/55">
                      The essence of wellness
                    </span>
                  </span>
                </span>
                <p className="mt-4 text-sm leading-relaxed text-paper/60">
                  Chosen with a farmer&rsquo;s eye. Formulated by a doctor. Proven by
                  science.
                </p>
              </div>

              <div className="text-sm">
                <p className="text-xs uppercase tracking-widest text-paper/40">Talk to us</p>
                <div className="mt-3 flex flex-col gap-2.5">
                  <a
                    href={BRAND.phoneHref}
                    className="text-paper/75 transition hover:text-amber"
                  >
                    {BRAND.phone}
                  </a>
                  <a
                    href={"mailto:" + BRAND.email}
                    className="break-all text-paper/75 transition hover:text-amber"
                  >
                    {BRAND.email}
                  </a>
                  <a
                    href={BRAND.whatsappHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-paper/75 transition hover:text-amber"
                  >
                    WhatsApp us
                  </a>
                  <a
                    href={BRAND.instagram}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-paper/75 transition hover:text-amber"
                  >
                    Instagram {BRAND.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="text-sm">
                <p className="text-xs uppercase tracking-widest text-paper/40">
                  Marketed by
                </p>
                <address className="mt-3 not-italic leading-relaxed text-paper/60">
                  <span className="text-paper/80">{BRAND.legalName}</span>
                  <br />
                  {BRAND.address.map((line) => (
                    <span key={line}>
                      {line}
                      <br />
                    </span>
                  ))}
                </address>
              </div>

              <div className="text-sm">
                <p className="text-xs uppercase tracking-widest text-paper/40">Brand</p>
                <div className="mt-3 flex flex-col gap-2.5">
                  <Link href="/our-story" className="text-paper/75 transition hover:text-amber">
                    Our story
                  </Link>
                  <Link href="/contact" className="text-paper/75 transition hover:text-amber">
                    Contact
                  </Link>
                  <Link href="/privacy" className="text-paper/75 transition hover:text-amber">
                    Privacy
                  </Link>
                  <Link href="/terms" className="text-paper/75 transition hover:text-amber">
                    Terms
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-paper/15 pt-6 text-xs text-paper/45">
              <p>FSSAI Licence No. {BRAND.fssai}</p>
              <p className="mt-2">
                © {new Date().getFullYear()} {BRAND.legalName}. All rights reserved.
              </p>

              {/* Cleared by emptying PRELAUNCH_TODO in src/lib/brand.ts. */}
              {PRELAUNCH_TODO.length ? (
                <ul className="mt-4 space-y-1 text-clay">
                  {PRELAUNCH_TODO.map((item) => (
                    <li key={item}>Before launch: {item}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
