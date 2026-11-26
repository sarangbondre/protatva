type Rendered = { subject?: string; body: string };
type Data = Record<string, unknown>;

/**
 * Message templates. Plain functions for now — when marketing needs to edit
 * copy without a deploy, these move behind the cms module and this file
 * becomes the fallback.
 */
const templates: Record<string, (data: Data) => Rendered> = {
  waitlist_otp: (d) => ({
    body:
      String(d.code) +
      " is your Protatva verification code. It expires in 10 minutes. Do not share it with anyone.",
  }),

  waitlist_welcome: (d) => ({
    subject: "You are on the list",
    body:
      "Hi " +
      String(d.name ?? "there") +
      ",\n\n" +
      "Thank you for joining the Protatva waiting list. We are building a range of " +
      "organic and natural foods, grown and sourced with people we know by name.\n\n" +
      "We will write to you once before launch, and again on the day the first " +
      "products go live. Nothing else.\n\n" +
      "— The Protatva team",
  }),

  waitlist_team_alert: (d) => ({
    subject: "New waitlist signup",
    body:
      String(d.name) +
      " joined the waiting list.\n" +
      "Email: " +
      String(d.email) +
      "\nPhone: " +
      String(d.phone) +
      "\nSource: " +
      String(d.source ?? "direct"),
  }),
};

export function render(template: string, data: Data): Rendered {
  const fn = templates[template];
  if (!fn) throw new Error("No template named " + template);
  return fn(data);
}
