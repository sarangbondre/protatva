import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Link from "next/link";
import { Logo, LogoMark } from "@/components/Logo";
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

const FSSAI_LICENCE = process.env.NEXT_PUBLIC_FSSAI_LICENCE ?? "";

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
                href="#waitlist"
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
            <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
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
                <p className="mt-4 text-sm text-paper/60">
                  Chosen with a farmer&rsquo;s eye. Formulated by a doctor. Proven by science.
                </p>
                <p className="mt-4 text-sm text-paper/60">Pune, Maharashtra, India</p>
              </div>

              <div className="flex gap-12 text-sm">
                <div className="flex flex-col gap-2.5">
                  <p className="text-xs uppercase tracking-widest text-paper/40">Brand</p>
                  <Link href="/our-story" className="text-paper/70 transition hover:text-amber">
                    Our story
                  </Link>
                  <Link href="/contact" className="text-paper/70 transition hover:text-amber">
                    Contact
                  </Link>
                  <a
                    href="https://www.instagram.com/protatva/"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-paper/70 transition hover:text-amber"
                  >
                    Instagram
                  </a>
                </div>
                <div className="flex flex-col gap-2.5">
                  <p className="text-xs uppercase tracking-widest text-paper/40">Legal</p>
                  <Link href="/privacy" className="text-paper/70 transition hover:text-amber">
                    Privacy
                  </Link>
                  <Link href="/terms" className="text-paper/70 transition hover:text-amber">
                    Terms
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-paper/15 pt-6 text-xs text-paper/45">
              {/*
                Required on every page of a food business's website in India.
                Set NEXT_PUBLIC_FSSAI_LICENCE before the storefront goes live.
              */}
              {FSSAI_LICENCE ? (
                <p>FSSAI Licence No. {FSSAI_LICENCE}</p>
              ) : (
                <p className="text-clay">
                  FSSAI licence number not configured — required before launch.
                </p>
              )}
              <p className="mt-2">
                © {new Date().getFullYear()} Protatva. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
