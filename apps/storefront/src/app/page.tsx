import Image from "next/image";
import { LogoMark } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { WaitlistForm } from "@/components/WaitlistForm";

const GAPS = [
  {
    tag: "Macro",
    title: "The building blocks",
    body: "Protein and the everyday fuel meals so often skimp on — especially on plant-forward, busy-city diets.",
  },
  {
    tag: "Micro",
    title: "The quiet essentials",
    body: "The vitamins and minerals that never show up on the plate, but show up in how you actually feel.",
  },
];

const REASONS = [
  {
    title: "Chosen with a farmer’s eye",
    body: "Decades of knowing good raw material from the rest. We vet every source and reject what doesn’t meet the bar.",
  },
  {
    title: "Formulated by a doctor",
    body: "In-house nutrition expertise shapes every formula — not a marketing brief.",
  },
  {
    title: "Backed by science",
    body: "We explain what each nutrient does, in plain language. No mystery blends, no hand-waving.",
  },
  {
    title: "Fully natural",
    body: "Clean labels you can actually read. No fillers, no synthetics, nothing to hide.",
  },
];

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
    body: "A kids’ hemp & nuts blend — everyday nutrition they’ll actually take.",
    tint: "from-[#F3E3CD] to-[#E0C49B]",
    photo: "/products/provita.jpg",
  },
  {
    name: "Turmeric Latte",
    line: "PM nocturnal elixir",
    body: "An adaptogenic golden blend. Warmth, calm and real botanicals — no shortcuts.",
    tint: "from-[#F7DFA8] to-[#E6AE3C]",
    photo: "/products/turmeric-latte.jpg",
  },
  {
    name: "Spirulina",
    line: "Whole-food micronutrients",
    body: "Whole-food micronutrients, in a clean daily capsule.",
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
              natural supplements.{" "}
              <span className="font-medium text-bark">
                Chosen with a farmer’s eye. Formulated by a doctor. Proven by science.
              </span>
            </p>

            <div id="waitlist" className="mt-9 max-w-lg scroll-mt-28">
              <p className="mb-3 font-display text-xl">Want the first batch?</p>
              <WaitlistForm />
            </div>

            <p className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.14em] text-stone">
              Chosen by a farmer
              <span className="inline-block h-1 w-1 rounded-full bg-gold" aria-hidden />
              Formulated by a doctor
            </p>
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

      {/* ───────────────────────── the gap ───────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            The problem
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Modern plates, missing pieces.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-stone">
            Even a good Indian diet leaves gaps — enough on the plate, not enough of what
            quietly does the work. Protatva is built to fill them, with nothing synthetic.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-7 sm:grid-cols-2">
          {GAPS.map((g, i) => (
            <Reveal key={g.tag} delay={i * 110}>
              <article className="h-full rounded-2xl border border-bark/10 bg-white/70 p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  {g.tag}
                </p>
                <h3 className="mt-4 font-display text-2xl font-semibold">{g.title}</h3>
                <p className="mt-3 leading-relaxed text-stone">{g.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────────────────── why protatva ───────────────────────── */}
      <section className="relative overflow-hidden bg-bark text-paper">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 70% at 18% 22%, rgba(235,179,74,0.20) 0%, rgba(50,32,15,0) 70%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-5 py-24">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">
              Why Protatva
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Most brands ask you to pick a side. We don’t.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-paper/75">
              “Natural” too often means unproven. “Scientific” too often means
              synthetic. We refuse the trade-off — and the proof is who stands behind every
              batch.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-7 sm:grid-cols-2">
            {REASONS.map((r, i) => (
              <Reveal key={r.title} delay={i * 90}>
                <article className="h-full rounded-2xl border border-paper/15 bg-paper/[0.06] p-8">
                  <h3 className="font-display text-xl font-semibold text-amber">{r.title}</h3>
                  <p className="mt-3 leading-relaxed text-paper/70">{r.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── products ───────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Four ways to close the gap.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-stone">
            A focused range, each built around a single job — and a label you’ll want to
            read.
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
                    Launching soon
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
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            The family behind it
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Two kinds of expertise. One kitchen table.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-stone">
            Protatva isn’t assembled by a contract lab and a logo. It’s the meeting point
            of two people who’ve spent their lives on opposite ends of the same question:
            what actually nourishes us?
          </p>
        </Reveal>

        <div className="mt-12 grid gap-7 sm:grid-cols-2">
          {[
            {
              role: "Sourcing & quality",
              title: "The farmer’s eye",
              body: "An organic-farming expert who reads raw material the way few can — judging quality at the source, and turning away anything that doesn’t earn its place in the tin.",
            },
            {
              role: "Formulation & nutrition",
              title: "The doctor’s formula",
              body: "A practitioner and nutrition expert who translates what the body needs into formulas that are honest about the science — and gentle enough for the whole family.",
            },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 110}>
              <article className="h-full rounded-2xl border border-bark/10 bg-white/70 p-8">
                <LogoMark className="h-11 w-auto" />
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  {c.role}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-stone">{c.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────────────────── essence ───────────────────────── */}
      <section className="border-y border-bark/10 bg-cream/50">
        <div className="mx-auto max-w-3xl px-5 py-20">
          <Reveal>
            <p className="text-center font-display text-2xl font-medium leading-snug sm:text-[1.75rem]">
              In Sanskrit, <em className="text-gold">tatva</em> means essence — the elements a
              thing is truly made of. Protatva is the essence of nutrition: the elements
              your body actually runs on.
            </p>
          </Reveal>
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
              Be there when we launch.
            </h2>
            <p className="mt-4 text-lg text-paper/70">
              Join the waiting list for first access, founding-member pricing, and the
              story as it unfolds.
            </p>
            <div className="mt-8 max-w-lg">
              <WaitlistForm tone="dark" />
            </div>
            <p className="mt-10 font-display text-lg italic text-amber">
              — From our family to yours.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
