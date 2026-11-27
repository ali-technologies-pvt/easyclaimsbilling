"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => undefined;

/** Shows a time in the viewer's own time zone. The server renders UTC first, then the browser swaps it. */
export function LocalTime({ seconds, relative = false }: { seconds: number; relative?: boolean }) {
  const date = new Date(seconds * 1000);
  const text = useSyncExternalStore(
    subscribe,
    () =>
      date.toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }),
    () => date.toISOString().slice(0, 16).replace("T", " ") + " UTC",
  );
  return (
    <time
      dateTime={date.toISOString()}
      suppressHydrationWarning
      title={relative ? text : undefined}
    >
      {text}
    </time>
  );
}
