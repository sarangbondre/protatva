import { config } from "../config";

export type Message = {
  to: string;
  subject?: string;
  body: string;
};

export interface MessageDriver {
  readonly name: string;
  send(message: Message): Promise<void>;
}

/** Prints the message. The default, so the stack runs with no credentials. */
class LogDriver implements MessageDriver {
  readonly name = "log";
  constructor(private readonly channel: string) {}
  async send(message: Message): Promise<void> {
    console.log(
      "\n[" +
        this.channel +
        ":log] to " +
        message.to +
        (message.subject ? "\n  subject: " + message.subject : "") +
        "\n  " +
        message.body.replace(/\n/g, "\n  ") +
        "\n",
    );
  }
}

/**
 * MSG91 — transactional SMS in India. A carrier relationship and a DLT-
 * registered template are required; this cannot be self-hosted.
 */
class Msg91Driver implements MessageDriver {
  readonly name = "msg91";
  async send(message: Message): Promise<void> {
    if (!config.msg91.authKey) throw new Error("MSG91_AUTH_KEY is not set");
    const res = await fetch("https://control.msg91.com/api/v5/flow/", {
      method: "POST",
      headers: { "Content-Type": "application/json", authkey: config.msg91.authKey },
      body: JSON.stringify({
        template_id: config.msg91.otpTemplateId,
        sender: config.msg91.senderId,
        recipients: [{ mobiles: message.to.replace("+", ""), body: message.body }],
      }),
    });
    if (!res.ok) throw new Error("msg91 responded " + res.status + ": " + (await res.text()));
  }
}

/** SMTP over nodemailer. Imported lazily so the dependency stays optional. */
class SmtpDriver implements MessageDriver {
  readonly name = "smtp";
  async send(message: Message): Promise<void> {
    if (!config.smtpUrl) throw new Error("SMTP_URL is not set");
    const { createTransport } = await import("nodemailer");
    const transport = createTransport(config.smtpUrl);
    await transport.sendMail({
      from: config.fromEmail,
      to: message.to,
      subject: message.subject ?? "Protatva",
      text: message.body,
    });
  }
}

export function driverFor(channel: "sms" | "email" | "whatsapp"): MessageDriver {
  if (channel === "email") {
    return config.drivers.email === "smtp" ? new SmtpDriver() : new LogDriver("email");
  }
  if (channel === "sms") {
    return config.drivers.sms === "msg91" ? new Msg91Driver() : new LogDriver("sms");
  }
  // WhatsApp needs a Meta Business Solution Provider; log until one is wired.
  return new LogDriver("whatsapp");
}
