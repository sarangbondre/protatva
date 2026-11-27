import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { WaitlistForm } from "@/components/WaitlistForm";

export const metadata = {
  title: "Our story",
  description:
    "Protatva is a family-made nutrition brand from Pune — a farmer and a doctor who had to agree on the same jar.",
};

export default function OurStoryPage() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-5 pb-12 pt-16">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            Our story
          </p>
          <h1 className="mt-4 font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            In our house, natural and effective sat on opposite sides of the table.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-stone">
            One of us grows things and trusts what the soil gives. One of us treats people
            and trusts what the trial shows. Protatva is where the two finally met.
          </p>
        </Reveal>
      </section>

      <Reveal>
        <Image
          src="/products/story-band.jpg"
          alt="A jar of Protatva Golden Milk on a wooden board, with turmeric root, loose powder and a cup of golden milk around it"
          width={1254}
          height={460}
          priority
          sizes="100vw"
          // Fixed heights rather than vh: a viewport-relative banner is a
          // postage stamp on a laptop and a wall on a tall monitor, and it
          // breaks any full-page capture of the site.
          className="h-56 w-full object-cover sm:h-72 lg:h-80"
        />
      </Reveal>

      <section className="mx-auto max-w-3xl px-5 py-16">
        <div className="space-y-6 text-lg leading-relaxed text-stone">
          <Reveal>
            <p>
              Walk down the supplement aisle in India and you are asked to pick a side.
              The natural shelf is honest and underdosed — a pinch of something ancient,
              a lot of filler, and a claim nobody checked. The effective shelf works, and
              you cannot pronounce half of what makes it work.
            </p>
          </Reveal>

          <Reveal>
            <p>
              We did not think that trade was real. The botanicals that have been used for
              centuries have also, most of them, been studied properly — there are
              extracts with trials behind them, doses that have been measured, and
              combinations that help each other along. What is usually missing is not the
              science. It is the willingness to pay for enough of the good thing.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <blockquote className="my-12 border-l-2 border-gold pl-6">
            <p className="font-display text-2xl leading-snug sm:text-3xl">
              If an ingredient cannot justify its dose, it is decoration. We do not sell
              decoration.
            </p>
          </blockquote>
        </Reveal>

        <div className="space-y-6 text-lg leading-relaxed text-stone">
          <Reveal>
            <p>
              So the rule became simple, and awkward: every ingredient has to pass both of
              us. The farmer picks what goes in and where it comes from. The doctor sets
              what it has to be dosed at to do anything. If either says no, it is out —
              which is why the range is four products and not forty.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-bark/10 bg-cream/50">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <Reveal>
            <Image
              src="/products/turmeric-root.jpg"
              alt="Fresh turmeric root sliced open beside loose powder on a wooden board"
              width={810}
              height={681}
              sizes="(max-width: 1024px) 90vw, 46vw"
              className="w-full rounded-2xl shadow-[0_24px_54px_-32px_rgba(50,32,15,0.6)]"
            />
          </Reveal>

          <Reveal delay={120}>
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
              The two halves
            </h2>
            <dl className="mt-8 space-y-7">
              <div>
                <dt className="font-display text-xl font-semibold">The farmer&rsquo;s eye</dt>
                <dd className="mt-2 leading-relaxed text-stone">
                  Knows which soil the turmeric came out of and which season it should not
                  have. Ingredients are chosen before they are ever formulated, and the
                  ones that do not look right do not get bought.
                </dd>
              </div>
              <div>
                <dt className="font-display text-xl font-semibold">
                  The doctor&rsquo;s formula
                </dt>
                <dd className="mt-2 leading-relaxed text-stone">
                  Knows what a dose has to be to do anything at all, and which pairings
                  carry each other — curcumin with black pepper, ashwagandha at the
                  amount the trials actually used.
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold leading-tight">
            We are nearly there.
          </h2>
          <p className="mt-3 text-lg text-stone">
            Four products, made in Pune, by a family that has to look at each other over
            dinner. Leave a number or an email and you will hear from us the day they are
            ready.
          </p>
          <div className="mt-7">
            <WaitlistForm />
          </div>
        </Reveal>
      </section>
    </>
  );
}
