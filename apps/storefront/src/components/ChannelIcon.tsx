type Channel = "whatsapp" | "instagram" | "phone" | "email";

/**
 * Marks for the ways to reach us. Drawn as line icons in currentColor rather
 * than the platforms' own full-colour badges: two saturated brand squares in a
 * cream footer pull harder than the brand itself, and these inherit whatever
 * colour the link already has, on paper and on bark alike.
 */
export function ChannelIcon({
  channel,
  className = "h-[1.05em] w-[1.05em]",
}: {
  channel: Channel;
  className?: string;
}) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
    focusable: "false" as const,
  };

  if (channel === "whatsapp") {
    return (
      <svg {...common}>
        {/* The bubble, with the tail that makes it read as WhatsApp. */}
        <path d="M20.5 11.6a8.4 8.4 0 0 1-12.4 7.4l-4.6 1.4 1.4-4.5A8.4 8.4 0 1 1 20.5 11.6Z" />
        {/* A handset inside it. */}
        <path d="M9.3 9.4c.2-.5.5-.5.8-.5h.4l.8 1.8-.7.8c.4.9 1.1 1.6 2 2l.8-.7 1.8.8v.4c0 .4-.2.7-.6.9-.5.3-1.2.2-2.6-.4a8 8 0 0 1-3.3-3c-.5-.9-.6-1.6-.4-2.1Z" />
      </svg>
    );
  }

  if (channel === "instagram") {
    return (
      <svg {...common}>
        <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
        <circle cx="12" cy="12" r="4.1" />
        <circle cx="17.1" cy="6.9" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (channel === "phone") {
    return (
      <svg {...common}>
        <path d="M6.3 3.8h3L11 8l-2 1.6a10.6 10.6 0 0 0 5.4 5.4L16 13l4.2 1.7v3a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 4.3 6 2 2 0 0 1 6.3 3.8Z" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <rect x="2.8" y="5" width="18.4" height="14" rx="2.4" />
      <path d="m3.4 6.6 8.6 6 8.6-6" />
    </svg>
  );
}
