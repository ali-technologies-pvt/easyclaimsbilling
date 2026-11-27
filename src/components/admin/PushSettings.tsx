"use client";

import { BellOff, BellRing, Download, LoaderCircle, Send } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

function toKey(base64: string): Uint8Array<ArrayBuffer> {
  const padded = (base64 + "=".repeat((4 - (base64.length % 4)) % 4))
    .replace(/-/g, "+")
    .replace(/_/g, "/");
  const raw = atob(padded);
  const out = new Uint8Array(new ArrayBuffer(raw.length));
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

const subscribeNone = () => () => undefined;

/** What this browser can do, as one stable string: unsupported, ios-browser (needs Home Screen), or ok. */
function readEnv(): string {
  if (!("serviceWorker" in navigator && "PushManager" in window && "Notification" in window)) {
    // iPhone Safari only exposes push to apps added to the Home Screen.
    return /iphone|ipad|ipod/i.test(navigator.userAgent) &&
      !(navigator as Navigator & { standalone?: boolean }).standalone
      ? "ios-browser"
      : "unsupported";
  }
  return "ok";
}

type Installable = Event & { prompt: () => Promise<void> };

export function PushSettings({ initialVisitorAlerts }: { initialVisitorAlerts: boolean }) {
  const env = useSyncExternalStore(subscribeNone, readEnv, () => "server");
  const supported = env === "ok";
  const needsHomeScreen = env === "ios-browser";
  const [subscribed, setSubscribed] = useState(false);
  const [permission, setPermission] = useState<NotificationPermission>("default");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [visitorAlerts, setVisitorAlerts] = useState(initialVisitorAlerts);
  const [canInstall, setCanInstall] = useState(false);

  useEffect(() => {
    if (!("serviceWorker" in navigator && "PushManager" in window && "Notification" in window))
      return;
    navigator.serviceWorker.ready
      .then((reg) => reg.pushManager.getSubscription())
      .then((sub) => {
        setSubscribed(Boolean(sub));
        setPermission(Notification.permission);
      })
      .catch(() => undefined);

    const ready = () =>
      setCanInstall(Boolean((window as unknown as { __installPrompt?: Event }).__installPrompt));
    window.addEventListener("admin-install-ready", ready);
    queueMicrotask(ready);
    return () => window.removeEventListener("admin-install-ready", ready);
  }, []);

  async function enable() {
    setBusy(true);
    setNote(null);
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      if (result !== "granted") {
        setNote(
          "Notifications are blocked. Allow them for this site in your browser settings, then try again.",
        );
        return;
      }
      const keyResponse = await fetch("/admin/api/push", { cache: "no-store" });
      const { publicKey } = (await keyResponse.json()) as { publicKey: string | null };
      if (!publicKey) {
        setNote(
          "Alerts are not set up on the server yet. Run the admin setup script, then try again.",
        );
        return;
      }
      const reg = await navigator.serviceWorker.ready;
      const sub =
        (await reg.pushManager.getSubscription()) ??
        (await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: toKey(publicKey),
        }));
      const saved = await fetch("/admin/api/push", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sub.toJSON()),
      });
      if (!saved.ok) throw new Error("save failed");
      setSubscribed(true);
      setNote("Alerts are on for this device.");
    } catch {
      setNote("Could not turn alerts on. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function disable() {
    setBusy(true);
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (sub) {
        await fetch("/admin/api/push", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ endpoint: sub.endpoint }),
        });
        await sub.unsubscribe();
      }
      setSubscribed(false);
      setNote("Alerts are off for this device.");
    } catch {
      setNote("Could not turn alerts off. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function sendTest() {
    setBusy(true);
    setNote(null);
    try {
      const response = await fetch("/admin/api/push/test", { method: "POST" });
      setNote(
        response.ok ? "Test sent. It should arrive in a few seconds." : "Could not send the test.",
      );
    } catch {
      setNote("Could not send the test.");
    } finally {
      setBusy(false);
    }
  }

  async function toggleVisitors(next: boolean) {
    setVisitorAlerts(next);
    const response = await fetch("/admin/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visitorAlerts: next }),
    }).catch(() => null);
    if (!response?.ok) {
      setVisitorAlerts(!next);
      setNote("Could not save that setting.");
    }
  }

  async function install() {
    const event = (window as unknown as { __installPrompt?: Installable }).__installPrompt;
    if (!event) return;
    await event.prompt();
    (window as unknown as { __installPrompt?: Installable }).__installPrompt = undefined;
    setCanInstall(false);
  }

  const button =
    "inline-flex min-h-11 items-center gap-2 rounded-control px-5 text-sm font-semibold transition-colors disabled:opacity-50";

  return (
    <div className="space-y-8">
      <section aria-labelledby="install-title">
        <h2 id="install-title" className="text-primary text-lg font-semibold">
          Install the app
        </h2>
        <p className="text-text-muted mt-1 text-sm">
          Add this admin to your phone or computer so it opens like an app and can send alerts.
        </p>
        <div className="mt-3 space-y-2 text-sm">
          {canInstall && (
            <button
              type="button"
              onClick={install}
              className={cn(button, "bg-primary text-background hover:bg-secondary")}
            >
              <Download aria-hidden className="size-4" /> Install app
            </button>
          )}
          <ul className="text-text-muted list-disc space-y-1 pl-5">
            <li>
              <b className="text-text">iPhone:</b> open this page in Safari, tap Share, then Add to
              Home Screen.
            </li>
            <li>
              <b className="text-text">Android:</b> tap the browser menu, then Install app.
            </li>
            <li>
              <b className="text-text">Computer:</b> use the install icon in the address bar (Chrome
              or Edge).
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="alerts-title">
        <h2 id="alerts-title" className="text-primary text-lg font-semibold">
          Alerts on this device
        </h2>
        <p className="text-text-muted mt-1 text-sm">
          Get a notification the moment a new lead or subscriber arrives.
        </p>

        {env === "unsupported" && (
          <p className="text-text-muted mt-3 text-sm">
            This browser does not support push alerts. Try Chrome, Edge, Firefox or Safari.
          </p>
        )}
        {needsHomeScreen && (
          <p className="bg-sky text-primary rounded-control mt-3 p-3 text-sm">
            On iPhone, alerts only work after you add this app to your Home Screen and open it from
            there.
          </p>
        )}
        {supported && (
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {subscribed ? (
              <>
                <button
                  type="button"
                  disabled={busy}
                  onClick={disable}
                  className={cn(button, "border-border text-text hover:border-primary/40 border")}
                >
                  <BellOff aria-hidden className="size-4" /> Turn off
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={sendTest}
                  className={cn(button, "bg-primary text-background hover:bg-secondary")}
                >
                  {busy ? (
                    <LoaderCircle aria-hidden className="size-4 animate-spin" />
                  ) : (
                    <Send aria-hidden className="size-4" />
                  )}
                  Send a test
                </button>
              </>
            ) : (
              <button
                type="button"
                disabled={busy || permission === "denied"}
                onClick={enable}
                className={cn(button, "bg-primary text-background hover:bg-secondary")}
              >
                {busy ? (
                  <LoaderCircle aria-hidden className="size-4 animate-spin" />
                ) : (
                  <BellRing aria-hidden className="size-4" />
                )}
                Turn on alerts
              </button>
            )}
          </div>
        )}
        {permission === "denied" && (
          <p className="text-danger mt-2 text-sm">
            Alerts are blocked in your browser settings for this site.
          </p>
        )}
        <p role="status" className="text-text-muted mt-2 min-h-5 text-sm">
          {note}
        </p>
      </section>

      <section aria-labelledby="visitor-title">
        <h2 id="visitor-title" className="text-primary text-lg font-semibold">
          New visitor alerts
        </h2>
        <p className="text-text-muted mt-1 text-sm">
          Also notify when someone opens the website. At most one alert every 5 minutes, so a busy
          day does not flood your phone.
        </p>
        <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={visitorAlerts}
            onChange={(event) => void toggleVisitors(event.target.checked)}
            className="accent-accent size-5"
          />
          <span className="text-text text-sm font-medium">Alert me about new visitors</span>
        </label>
      </section>
    </div>
  );
}
