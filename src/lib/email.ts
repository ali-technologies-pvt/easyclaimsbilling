import { getEnv } from "@/lib/db";
import { escapeHtml } from "@/lib/security";

type Notification = { subject: string; fields: Array<[label: string, value: string | undefined]> };

/**
 * Sends a plain notification through Resend. Never throws, so a mail problem
 * can never stop a visitor's form from being saved.
 */
export async function sendNotification({ subject, fields }: Notification): Promise<void> {
  const apiKey = getEnv("RESEND_API_KEY");
  const to = getEnv("NOTIFY_EMAIL_TO");
  const from = getEnv("EMAIL_FROM");
  if (!apiKey || !to || !from) return;

  const rows = fields
    .filter(([, value]) => value)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#4A5871"><b>${escapeHtml(label)}</b></td><td style="padding:4px 0">${escapeHtml(value ?? "")}</td></tr>`,
    )
    .join("");

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((address) => address.trim()),
        subject,
        html: `<table style="font-family:Arial,sans-serif;font-size:15px">${rows}</table>`,
      }),
    });
  } catch {
    /* ignore: email is best effort */
  }
}
