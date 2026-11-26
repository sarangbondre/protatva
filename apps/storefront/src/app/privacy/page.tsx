export const metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 py-20">
      <h1 className="font-display text-4xl leading-tight">Privacy policy</h1>
      <div className="mt-8 space-y-5 text-stone">
        <p>
          <strong className="text-bark">What we collect right now.</strong> If you join the
          waiting list we store your name, email address and mobile number, the page you
          signed up from, and whether you confirmed your number.
        </p>
        <p>
          <strong className="text-bark">What we do with it.</strong> We send you a one-time
          code to confirm your number, one message before launch and one on launch day. We
          do not sell or share this list.
        </p>
        <p>
          <strong className="text-bark">Removing yourself.</strong> Write to
          hello@protatvanutrition.com and we will delete your entry.
        </p>
        <p className="text-sm italic">
          Placeholder text. Have this reviewed against the Digital Personal Data Protection
          Act before launch.
        </p>
      </div>
    </article>
  );
}
