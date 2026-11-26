export const metadata = { title: "Our story" };

export default function OurStoryPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 py-20">
      <h1 className="font-display text-4xl leading-tight">Our story</h1>
      <div className="mt-8 space-y-5 text-stone">
        <p>
          Protatva began with a question that had an uncomfortable answer: where does the
          food in an Indian kitchen actually come from, and who profited on the way?
        </p>
        <p>
          Most packaged organic food in this country is certified at the pack, not at the
          field. The certificate is real. The distance between the certificate and the
          farmer is the part nobody shows you.
        </p>
        <p>
          We are building the other way around. A small range, a short list of farms, and
          every batch published with the lot number, the harvest and the lab report
          attached. If we cannot show you the chain, we do not sell the product.
        </p>
        <p className="text-sm italic">
          This page is a placeholder. Replace it with the real founding story before
          launch — it is the single most-read page on a pre-launch brand site.
        </p>
      </div>
    </article>
  );
}
