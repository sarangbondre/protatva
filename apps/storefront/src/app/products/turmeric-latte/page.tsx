import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { WaitlistForm } from "@/components/WaitlistForm";

export const metadata = {
  title: "Golden Milk Turmeric Latte",
  description:
    "An adaptogenic golden blend for the end of the day — turmeric, ashwagandha KSM-66, shallaki and saffron, at doses worth printing. 12 kcal and no added sugar.",
};

/**
 * The first product to have anything real to say. The detail that used to sit
 * on the home page lives here instead: an ingredient list and a serving's
 * calories are what someone reads once they care about this jar, not while
 * they are still working out what the brand is.
 */
const PATHWAYS = [
  {
    title: "Joint comfort and stiffness relief",
    actives: "Turmeric and shallaki, the pair that does the work on inflammation.",
  },
  {
    title: "Stress calm",
    actives: "Ashwagandha KSM-66 — the studied extract, at a dose worth studying.",
  },
  {
    title: "Restful sleep",
    actives: "Saffron, nutmeg and khus khus, the reason this one is for the evening.",
  },
  {
    title: "Better absorption",
    actives: "Black pepper, because curcumin on its own mostly leaves the way it came.",
  },
];

export default function TurmericLattePage() {
  return (
    <>
      {/* ───────────────────────── product head ───────────────────────── */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-70"
          style={{
            background:
              "radial-gradient(70% 60% at 72% 28%, rgba(235,179,74,0.38) 0%, rgba(253,248,239,0) 70%)",
          }}
          aria-hidden
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <Reveal>
            <p className="text-sm text-stone">
              <Link href="/#products" className="transition hover:text-bark">
                Products
              </Link>{" "}
              <span className="text-stone/50">/</span> Golden Milk
            </p>

            <h1 className="mt-4 font-display text-[2.5rem] font-semibold leading-[1.05] tracking-tight sm:text-5xl">
              Golden Milk Turmeric Latte
            </h1>
            <p className="mt-3 text-lg text-gold">PM nocturnal elixir</p>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone">
              An adaptogenic golden blend for the end of the day. Warmth, calm and real
              botanicals — no shortcuts.
            </p>

            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-bark/10 bg-white/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-cocoa">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-leaf" />
              Launching soon
            </p>

            <div className="mt-8 max-w-lg">
              <p className="mb-3 font-display text-xl">Want the first batch?</p>
              <WaitlistForm />
            </div>
          </Reveal>

          <Reveal delay={120} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <Image
              src="/products/turmeric-latte.jpg"
              alt="A jar of Protatva Golden Milk Turmeric Latte beside fresh turmeric root"
              width={1254}
              height={1254}
              priority
              sizes="(max-width: 1024px) 90vw, 46vw"
              className="rounded-[2rem] shadow-[0_30px_70px_-30px_rgba(50,32,15,0.55)]"
            />
          </Reveal>
        </div>
      </section>

      {/* ───────────────────── what is inside ───────────────────── */}
      <section className="border-y border-bark/10 bg-cream/50">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <Reveal className="max-w-2xl">
            <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Every gram has a job.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-stone">
              Golden Milk is not turmeric with a nice label on it. Four pathways, each
              with the botanical that actually serves it — and the dose to match.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1fr] lg:gap-14">
            <Reveal className="order-2 lg:order-1">
              <Image
                src="/products/turmeric-root.jpg"
                alt="Fresh turmeric root, sliced to show the colour, beside loose turmeric powder on a wooden board"
                width={810}
                height={681}
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="w-full rounded-2xl shadow-[0_24px_54px_-32px_rgba(50,32,15,0.65)]"
              />
              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "No milk powder",
                  "No maltodextrin",
                  "No refined sugar",
                  "No metal-ion fillers",
                ].map((n) => (
                  <span
                    key={n}
                    className="rounded-full border border-bark/15 bg-paper px-3 py-1.5 text-xs font-medium text-cocoa"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </Reveal>

            <div className="order-1 lg:order-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                The four-pathway recovery matrix
              </p>
              <ol className="mt-5">
                {PATHWAYS.map((p, i) => (
                  <Reveal key={p.title} delay={i * 80}>
                    <li className="flex gap-5 border-b border-bark/10 py-5 last:border-0">
                      <span className="font-display text-2xl font-semibold text-gold/60">
                        0{i + 1}
                      </span>
                      <span>
                        <span className="block font-display text-xl font-semibold">
                          {p.title}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-stone">
                          {p.actives}
                        </span>
                      </span>
                    </li>
                  </Reveal>
                ))}
              </ol>

              <Reveal delay={320}>
                <p className="mt-7 text-sm leading-relaxed text-stone">
                  <span className="font-medium text-bark">The whole list:</span> turmeric,
                  poppy seed powder, curcumin extract, ashwagandha KSM-66, shallaki
                  extract, ginger, cardamom, nutmeg, black pepper, saffron. That is all of
                  it — there is no second list.
                </p>
                <p className="mt-4 text-sm text-stone">
                  12 kcal and <span className="font-medium text-bark">0&thinsp;g added sugar</span>{" "}
                  per 3.5&thinsp;g serve. Contains poppy seeds; made in a facility that
                  handles tree nuts and seeds.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── back to the range ───────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-20 text-center">
        <Reveal>
          <p className="text-lg text-stone">
            Three more are on the way.{" "}
            <Link
              href="/#products"
              className="font-medium text-bark underline underline-offset-4 transition hover:text-moss"
            >
              See the whole range
            </Link>
            .
          </p>
        </Reveal>
      </section>
    </>
  );
}
