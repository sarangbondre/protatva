import Image from "next/image";
import { LogoMark } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { WaitlistForm } from "@/components/WaitlistForm";

const PROMISES = [
  "Chosen with a farmer's eye",
  "Formulated by a doctor",
  "Proven by science",
  "Clean labels, nothing hidden",
];

const PRODUCTS = [
  {
    name: "Hemp Gold",
    line: "Premium hemp protein",
    body: "A complete plant protein, with nothing synthetic added.",
    tint: "from-[#EADCC2] to-[#CBB68B]",
    photo: "/products/hemp-gold.jpg",
  },
  {
    name: "Provita",
    line: "Hemp & nuts, for kids",
    body: "Everyday nutrition they will actually finish.",
    tint: "from-[#F3E3CD] to-[#E0C49B]",
    photo: "/products/provita.jpg",
  },
  {
    name: "Turmeric Latte",
    line: "PM nocturnal elixir",
    body: "An adaptogenic golden blend for the end of the day.",
    tint: "from-[#F7DFA8] to-[#E6AE3C]",
    photo: "/products/turmeric-latte.jpg",
  },
  {
    name: "Spirulina",
    line: "Whole-food micronutrients",
    body: "The small stuff you keep missing, in one clean capsule.",
    tint: "from-[#DCE7CB] to-[#A9C27E]",
    photo: "/products/spirulina.jpg",
  },
];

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

export default function HomePage() {
  return (
    <>
      {/* ───────────────────────── hero ───────────────────────── */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-70"
          style={{
            background:
              "radial-gradient(70% 60% at 72% 28%, rgba(235,179,74,0.38) 0%, rgba(253,248,239,0) 70%)",
          }}
          aria-hidden
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-bark/10 bg-white/70 px-3.5 py-1.5 text-xs tracking-wide text-stone">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-leaf" />
              A family-made nutrition brand · Pune
            </p>

            <h1 className="mt-6 max-w-[16ch] font-display text-[2.6rem] font-semibold leading-[1.02] tracking-tight sm:text-6xl">
              Natural and effective.
              <span className="block text-cocoa">You shouldn&rsquo;t have to choose.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone">
              Protatva closes the everyday nutrition gap — macro and micro — with fully
              natural supplements. No fillers, no hidden actives, no fine print.
            </p>

            <div id="waitlist" className="mt-9 max-w-lg scroll-mt-28">
              <p className="mb-3 font-display text-xl">Want the first batch?</p>
              <WaitlistForm />
            </div>
          </Reveal>

          {/* The jar, floating over a turmeric glow, with dust rising off it. */}
          <Reveal delay={120} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-square">
              <div
                className="absolute inset-[8%] animate-glow rounded-full blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(235,179,74,0.75) 0%, rgba(201,138,18,0.28) 45%, rgba(253,248,239,0) 72%)",
                }}
                aria-hidden
              />

              <Image
                src="/products/turmeric-latte.jpg"
                alt="A jar of Protatva Golden Milk Turmeric Latte beside fresh turmeric root"
                width={1254}
                height={1254}
                priority
                sizes="(max-width: 1024px) 90vw, 46vw"
                className="relative animate-float rounded-[2rem] shadow-[0_30px_70px_-30px_rgba(50,32,15,0.55)]"
              />

              {/* Turmeric dust. Decorative, and the first thing reduced-motion kills. */}
              <div className="pointer-events-none absolute inset-0" aria-hidden>
                {[
                  { left: "14%", top: "72%", size: 7, delay: "0s" },
                  { left: "31%", top: "84%", size: 5, delay: "1.6s" },
                  { left: "58%", top: "88%", size: 9, delay: "3.1s" },
                  { left: "78%", top: "76%", size: 6, delay: "4.4s" },
                  { left: "88%", top: "60%", size: 4, delay: "6s" },
                ].map((d) => (
                  <span
                    key={d.left + d.top}
                    className="absolute animate-drift rounded-full bg-amber/80"
                    style={{
                      left: d.left,
                      top: d.top,
                      width: d.size,
                      height: d.size,
                      animationDelay: d.delay,
                    }}
                  />
                ))}
              </div>
            </div>

            <p className="mt-5 text-center text-sm text-stone">
              <span className="font-medium text-bark">Golden Milk Turmeric Latte</span> · the
              first of four
            </p>
          </Reveal>
        </div>
      </section>

      {/* ──────────────────── promise marquee ──────────────────── */}
      <section className="overflow-hidden border-y border-bark/10 bg-cream/60 py-3.5">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
              {PROMISES.map((p) => (
                <span
                  key={p}
                  className="flex items-center gap-4 whitespace-nowrap px-6 text-sm tracking-wide text-cocoa"
                >
                  {p}
                  <span className="text-gold">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ───────────────────────── products ───────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Four ways to close the gap.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-stone">
            A short range, each one built for a job your day actually has.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 90}>
              <article className="group h-full overflow-hidden rounded-2xl border border-bark/10 bg-white/70 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-28px_rgba(50,32,15,0.5)]">
                <div
                  className={
                    "relative aspect-[4/3] overflow-hidden bg-gradient-to-br " + p.tint
                  }
                >
                  {p.photo ? (
                    <Image
                      src={p.photo}
                      alt={"Protatva " + p.name}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 23vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.07]"
                    />
                  ) : (
                    <LogoMark className="absolute left-1/2 top-1/2 h-20 w-auto -translate-x-1/2 -translate-y-1/2 opacity-40 transition duration-700 group-hover:scale-110 group-hover:opacity-60" />
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-widest text-cocoa">
                    Coming soon
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                  <p className="mt-0.5 text-sm text-gold">{p.line}</p>
                  <p className="mt-3 text-sm leading-relaxed text-stone">{p.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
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

      {/* ───────────────────── the family behind it ───────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Nothing goes in unless both of them say yes.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-stone">
            Protatva is what happens when a farmer and a doctor build the same jar.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-7 sm:grid-cols-2">
          {[
            {
              title: "The farmer's eye",
              body: "Knows which soil the turmeric came out of, and which season it should not have. Ingredients are chosen before they are formulated.",
            },
            {
              title: "The doctor's formula",
              body: "Knows what a dose has to be to do anything at all. Nothing goes in at a sprinkle so it can be printed on the front.",
            },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 110}>
              <article className="h-full rounded-2xl border border-bark/10 bg-white/70 p-8">
                <LogoMark className="h-11 w-auto" />
                <h3 className="mt-5 font-display text-2xl font-semibold">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-stone">{c.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────────────────── closing CTA ───────────────────────── */}
      <section className="relative overflow-hidden bg-bark text-paper">
        <div
          className="pointer-events-none absolute inset-0 animate-glow"
          style={{
            background:
              "radial-gradient(60% 70% at 80% 30%, rgba(235,179,74,0.22) 0%, rgba(50,32,15,0) 70%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-5 py-24">
          <Reveal className="max-w-2xl">
            <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Be first in line.
            </h2>
            <p className="mt-4 text-lg text-paper/70">
              Drop a number or an email. One message before we launch, one on the day the
              first jars ship, and that is the whole relationship until you want more.
            </p>
            <div className="mt-8 max-w-lg">
              <WaitlistForm tone="dark" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
