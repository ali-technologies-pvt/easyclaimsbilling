const KEY = "ec_sid";

/** True when the browser asks not to be tracked. We respect it. */
export function trackingDisallowed(): boolean {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.doNotTrack === "1" || nav.globalPrivacyControl === true;
}

/** A random id kept for this browser tab only (sessionStorage). It is not a cookie and holds no personal data. */
export function getVisitorId(): string | undefined {
  try {
    if (trackingDisallowed()) return undefined;
    let id = sessionStorage.getItem(KEY);
    if (!id) {
      const bytes = crypto.getRandomValues(new Uint8Array(12));
      id = Array.from(bytes, (b) => b.toString(36).padStart(2, "0"))
        .join("")
        .slice(0, 24);
      sessionStorage.setItem(KEY, id);
    }
    return id;
  } catch {
    return undefined;
  }
}
