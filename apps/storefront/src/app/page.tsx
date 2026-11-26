import { WaitlistForm } from "@/components/WaitlistForm";

const VALUES = [
  {
    title: "Grown, not assembled",
    body: "Single-origin staples from farms we have visited, with the grower named on the pack.",
  },
  {
    title: "Nothing you cannot pronounce",
    body: "No preservatives, no colour, no filler. The ingredient list is the whole story.",
  },
  {
    title: "Proof, not adjectives",
    body: "Certification numbers and batch lab reports published against every lot we ship.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-5 pb-20 pt-20 sm:pt-28">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-moss">
          Launching 2027
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-4xl leading-[1.08] tracking-tight sm:text-6xl">
          Organic food that can tell you where it came from.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-stone">
          We are building a small range of organic and natural staples, sourced from farms
          we know by name and sold with the paperwork to prove it.
        </p>
      </section>

      <section className="border-y border-bark/10 bg-white/60">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 py-16 sm:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v.title}>
              <h2 className="font-display text-xl">{v.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="waitlist" className="mx-auto max-w-5xl px-5 py-20">
        <div className="grid gap-12 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl leading-tight">
              Be told first, and only when it matters.
            </h2>
            <p className="mt-4 text-stone">
              Leave your number and we will send one message before launch, and one on the
              day the first products go live.
            </p>
            <p className="mt-4 text-sm text-stone">
              We verify your mobile number with a one-time code so the launch list stays
              real.
            </p>
          </div>
          <div className="rounded-xl border border-bark/10 bg-white p-6 shadow-sm">
            <WaitlistForm />
          </div>
        </div>
      </section>
    </>
  );
}
