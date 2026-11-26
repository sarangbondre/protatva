import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://protatvanutrition.com"),
  title: {
    default: "Protatva — organic food, grown honestly",
    template: "%s · Protatva",
  },
  description:
    "Protatva is an organic food brand sourcing clean, traceable staples from farms we know by name. Join the list for launch.",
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
    <html lang="en-IN">
      <body className="font-sans antialiased">
        <header className="border-b border-bark/10">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
            <Link href="/" className="font-display text-xl tracking-tight">
              Protatva
            </Link>
            <div className="flex gap-6 text-sm text-stone">
              <Link href="/our-story" className="hover:text-bark">
                Our story
              </Link>
              <Link href="/contact" className="hover:text-bark">
                Contact
              </Link>
            </div>
          </nav>
        </header>

        <main>{children}</main>

        <footer className="mt-24 border-t border-bark/10 bg-bark text-paper">
          <div className="mx-auto max-w-5xl px-5 py-12">
            <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
              <div className="max-w-xs">
                <p className="font-display text-lg">Protatva</p>
                <p className="mt-2 text-sm text-paper/70">
                  Organic and natural foods, sourced with people we know by name.
                </p>
              </div>
              <div className="flex gap-10 text-sm">
                <div className="flex flex-col gap-2">
                  <Link href="/our-story" className="text-paper/70 hover:text-paper">
                    Our story
                  </Link>
                  <Link href="/contact" className="text-paper/70 hover:text-paper">
                    Contact
                  </Link>
                </div>
                <div className="flex flex-col gap-2">
                  <Link href="/privacy" className="text-paper/70 hover:text-paper">
                    Privacy
                  </Link>
                  <Link href="/terms" className="text-paper/70 hover:text-paper">
                    Terms
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-paper/15 pt-6 text-xs text-paper/50">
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
