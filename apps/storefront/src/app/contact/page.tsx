import Image from "next/image";
import { ChannelIcon } from "@/components/ChannelIcon";
import { Reveal } from "@/components/Reveal";
import { WaitlistForm } from "@/components/WaitlistForm";
import { BRAND } from "@/lib/brand";

export const metadata = {
  title: "Contact",
  description:
    "Talk to Protatva — WhatsApp, phone or email. Marketed by Meenasha Naturals LLP, Wagholi, Pune.",
};

const CHANNELS = [
  {
    icon: "whatsapp" as const,
    label: "WhatsApp",
    value: "Fastest. Ask anything about a product.",
    href: BRAND.whatsappHref,
    cta: "Open WhatsApp",
    external: true,
  },
  {
    icon: "phone" as const,
    label: "Phone",
    value: BRAND.phone,
    href: BRAND.phoneHref,
    cta: "Call us",
    external: false,
  },
  {
    icon: "email" as const,
    label: "Email",
    value: BRAND.email,
    href: "mailto:" + BRAND.email,
    cta: "Write to us",
    external: false,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-70"
          style={{
            background:
              "radial-gradient(60% 70% at 70% 20%, rgba(235,179,74,0.32) 0%, rgba(253,248,239,0) 70%)",
          }}
          aria-hidden
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-16 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <h1 className="font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-5xl">
              A small team. A real number.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-stone">
              There is no ticket queue here and no chatbot. A message reaches the people
              who chose the ingredients and wrote the formula, usually the same day.
            </p>

            <dl className="mt-10 divide-y divide-bark/10 border-y border-bark/10">
              {CHANNELS.map((c) => (
                <div
                  key={c.label}
                  className="flex flex-wrap items-center justify-between gap-3 py-4"
                >
                  <div>
                    <dt className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-gold">
                      <ChannelIcon channel={c.icon} className="h-4 w-4" />
                      {c.label}
                    </dt>
                    <dd className="mt-1 text-bark">{c.value}</dd>
                  </div>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                    className="shrink-0 rounded-full border border-bark/20 px-4 py-2 text-sm font-medium transition hover:border-moss hover:bg-moss hover:text-paper"
                  >
                    {c.cta}
                  </a>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={120}>
            <Image
              src="/products/golden-milk.jpg"
              alt="A ceramic cup of golden milk dusted with turmeric, on linen"
              width={546}
              height={855}
              priority
              sizes="(max-width: 1024px) 80vw, 40vw"
              className="mx-auto w-full max-w-sm rounded-[1.75rem] shadow-[0_30px_70px_-34px_rgba(50,32,15,0.6)]"
            />
          </Reveal>
        </div>
      </section>

      <section className="border-y border-bark/10 bg-cream/50">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal>
            <h2 className="font-display text-xl font-semibold">Where we are</h2>
            <address className="mt-3 not-italic leading-relaxed text-stone">
              <span className="text-bark">{BRAND.legalName}</span>
              <br />
              {BRAND.address.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </address>
          </Reveal>

          <Reveal delay={90}>
            <h2 className="font-display text-xl font-semibold">Licence</h2>
            <p className="mt-3 leading-relaxed text-stone">
              FSSAI Licence No.
              <br />
              <span className="font-medium tabular-nums text-bark">{BRAND.fssai}</span>
            </p>
            <p className="mt-3 text-sm text-stone">
              Every pack carries the same number, with its own batch and use-by date.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <h2 className="font-display text-xl font-semibold">Elsewhere</h2>
            <p className="mt-3 leading-relaxed text-stone">
              We post the unglamorous parts — sourcing, testing, what did not work — on
              Instagram.
            </p>
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-3 inline-flex items-center gap-2 font-medium text-moss transition hover:text-bark"
            >
              <ChannelIcon channel="instagram" className="h-5 w-5" />
              <span className="underline underline-offset-4">{BRAND.instagramHandle}</span>
            </a>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <Reveal className="max-w-xl">
          <h2 className="font-display text-3xl font-semibold leading-tight">
            Not a question — just want to know when?
          </h2>
          <p className="mt-3 text-stone">
            Leave a number or an email and we will tell you the day the first jars ship.
          </p>
          <div className="mt-7">
            <WaitlistForm />
          </div>
        </Reveal>
      </section>
    </>
  );
}
