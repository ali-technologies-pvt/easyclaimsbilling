import { eq } from "drizzle-orm";
import { pushSubscriptions } from "@/db/schema";
import { getDb, getEnv } from "@/lib/db";
import { buildPushRequest } from "@/lib/admin/webpush";

type Db = NonNullable<ReturnType<typeof getDb>>;

export type PushAlert = {
  title: string;
  body: string;
  /** Where the tap should lead, for example /admin/leads/contact-12. */
  url: string;
  /** Same tag replaces an older notification instead of stacking. */
  tag?: string;
};

export function vapidPublicKey(): string | undefined {
  return getEnv("VAPID_PUBLIC_KEY");
}

/**
 * Sends a push alert to every phone and browser that turned alerts on.
 * Best effort: it never throws, and dead subscriptions are removed.
 */
export async function notifyAdmins(alert: PushAlert, db: Db | null = getDb()): Promise<void> {
  const publicKey = getEnv("VAPID_PUBLIC_KEY");
  const privateKey = getEnv("VAPID_PRIVATE_KEY");
  const subject = getEnv("VAPID_SUBJECT") ?? getEnv("NOTIFY_EMAIL_TO")?.split(",")[0]?.trim();
  if (!db || !publicKey || !privateKey || !subject) return;

  try {
    const subs = await db.select().from(pushSubscriptions).all();
    const vapid = {
      subject: subject.includes(":") ? subject : `mailto:${subject}`,
      publicKey,
      privateKey,
    };

    await Promise.all(
      subs.map(async (sub) => {
        try {
          const init = await buildPushRequest(
            alert,
            { endpoint: sub.endpoint, p256dh: sub.p256dh, auth: sub.auth },
            vapid,
            { ttl: 3600, urgency: "high" },
          );
          const response = await fetch(sub.endpoint, init);
          if (response.status === 404 || response.status === 410) {
            await db.delete(pushSubscriptions).where(eq(pushSubscriptions.endpoint, sub.endpoint));
          }
        } catch {
          /* one bad subscription must not stop the others */
        }
      }),
    );
  } catch {
    /* ignore: alerts are best effort */
  }
}
