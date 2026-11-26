/**
 * The business behind the brand, in one place — the footer, the contact page
 * and the legal pages all read from here rather than hardcoding a number that
 * then goes stale in three files.
 *
 * ⚠️ `phone` and `fssai` were transcribed from a photograph of the Golden Milk
 * pack. Both are legally consequential and the scan is small, so confirm them
 * against the licence certificate before this site goes live. Everything in
 * PRELAUNCH_TODO is surfaced in the footer until it is cleared.
 */
export const BRAND = {
  legalName: "Meenasha Naturals LLP",
  address: [
    "Fl. No. E/605, Gat No. 1420, Pl No. 229/235",
    "Splendour County, Wagholi",
    "Pune Municipal Corporation",
    "Maharashtra 412207",
  ],
  city: "Pune, Maharashtra, India",

  phone: "+91 92846 47998",
  phoneHref: "tel:+919284647998",
  whatsappHref: "https://wa.me/919284647998",

  email: "hello@protatvanutrition.com",
  instagram: "https://www.instagram.com/protatva/",
  instagramHandle: "@protatva",

  /** India requires this on every page of a food business's website. */
  fssai: process.env.NEXT_PUBLIC_FSSAI_LICENCE ?? "11526996000782",
} as const;

/**
 * Shown as a warning in the footer until the list is empty. Delete an entry
 * once it is genuinely settled — the point is that it is impossible to launch
 * without noticing.
 */
export const PRELAUNCH_TODO: readonly string[] = [
  "Confirm the FSSAI licence number and the phone number against the certificate",
  "Confirm hello@protatvanutrition.com receives mail",
];
