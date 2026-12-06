"use client";

import { LoaderCircle, LogIn } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

const field =
  "border-border bg-background text-text focus-visible:border-accent rounded-control min-h-12 w-full border px-3 text-base";

export function LoginForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/admin-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: String(form.get("username") ?? ""),
          password: String(form.get("password") ?? ""),
        }),
      });
      if (response.ok) {
        router.replace("/admin");
        router.refresh();
        return;
      }
      setError(
        response.status === 429
          ? "Too many attempts. Please wait a few minutes and try again."
          : "The username or password is not correct.",
      );
    } catch {
      setError("Could not sign in. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-6 space-y-4">
      <div>
        <label htmlFor="username" className="text-text mb-1.5 block text-sm font-semibold">
          Username{" "}
          <span aria-hidden className="text-danger">
            *
          </span>
        </label>
        <input
          id="username"
          name="username"
          autoComplete="username"
          required
          maxLength={100}
          className={field}
        />
      </div>
      <div>
        <label htmlFor="password" className="text-text mb-1.5 block text-sm font-semibold">
          Password{" "}
          <span aria-hidden className="text-danger">
            *
          </span>
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          maxLength={200}
          className={field}
        />
      </div>
      <p role="alert" className="text-danger min-h-5 text-sm">
        {error}
      </p>
      <button
        type="submit"
        disabled={busy}
        className="bg-primary text-background hover:bg-secondary rounded-control inline-flex min-h-12 w-full items-center justify-center gap-2 px-5 text-base font-semibold transition-colors disabled:opacity-60"
      >
        {busy ? (
          <LoaderCircle aria-hidden className="size-5 animate-spin" />
        ) : (
          <LogIn aria-hidden className="size-5" />
        )}
        Sign in
      </button>
    </form>
  );
}
