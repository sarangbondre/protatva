type Rendered = { subject?: string; body: string };
type Data = Record<string, unknown>;

/**
 * Message templates. Plain functions for now — when marketing needs to edit
 * copy without a deploy, these move behind the cms module and this file
 * becomes the fallback.
 */
const templates: Record<string, (data: Data) => Rendered> = {
  waitlist_welcome: () => ({
    subject: "You're on the list",
    body:
      "You are on the Protatva list. We will send one message before launch and " +
      "one on the day our first products go live. Nothing else.",
  }),

  waitlist_team_alert: (d) => ({
    subject: "New waitlist signup",
    body:
      "Someone joined the waiting list.\n" +
      "Contact: " +
      String(d.contact) +
      " (" +
      String(d.channel) +
      ")\nSource: " +
      String(d.source ?? "direct"),
  }),
};

export function render(template: string, data: Data): Rendered {
  const fn = templates[template];
  if (!fn) throw new Error("No template named " + template);
  return fn(data);
}
