import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Access denied" },
  robots: { index: false, follow: false },
};

export default function Forbidden() {
  return (
    <main className="bg-surface grid min-h-dvh place-items-center px-5">
      <div className="border-border bg-background rounded-panel shadow-soft max-w-md border p-8 text-center">
        <h1 className="text-primary text-2xl font-semibold">Access denied</h1>
        <p className="text-text-muted mt-3 text-base">
          This area is only for the Easyclaims team. Sign in through your team link and try again.
        </p>
      </div>
    </main>
  );
}
