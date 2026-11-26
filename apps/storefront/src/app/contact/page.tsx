export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 py-20">
      <h1 className="font-display text-4xl leading-tight">Contact</h1>
      <dl className="mt-8 space-y-6 text-stone">
        <div>
          <dt className="text-sm font-medium text-bark">Email</dt>
          <dd className="mt-1 select-all">hello@protatvanutrition.com</dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-bark">WhatsApp</dt>
          <dd className="mt-1 select-all">Add the business number before launch</dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-bark">Registered address</dt>
          <dd className="mt-1">
            Add the registered business address — required alongside the FSSAI licence.
          </dd>
        </div>
      </dl>
    </article>
  );
}
