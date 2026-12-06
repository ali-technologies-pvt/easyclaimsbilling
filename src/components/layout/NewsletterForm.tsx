"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Turnstile, turnstileSiteKey } from "@/components/ui/Turnstile";
import { Button } from "@/components/ui/Button";
import { formNotice } from "@/data/site";
import { newsletterSchema, type NewsletterInput } from "@/lib/validators/newsletter";

type Status = "idle" | "done" | "error";

export function NewsletterForm() {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<Status>("idle");
  const [token, setToken] = useState("");
  const [checks, setChecks] = useState(0);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterInput>({ resolver: zodResolver(newsletterSchema) });

  async function onSubmit(values: NewsletterInput) {
    setStatus("idle");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, turnstileToken: token }),
      });
      if (!response.ok) throw new Error("request failed");
      reset();
      setStatus("done");
    } catch {
      setStatus("error");
    } finally {
      setChecks((n) => n + 1);
    }
  }

  const fade = {
    initial: reduce ? false : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
  } as const;

  return (
    <div>
      <AnimatePresence mode="wait" initial={false}>
        {status === "done" ? (
          <motion.div
            key="done"
            {...fade}
            role="status"
            className="rounded-card border-border bg-background flex items-start gap-3 border p-4"
          >
            <CircleCheck aria-hidden="true" className="text-accent mt-0.5 size-6 shrink-0" />
            <div>
              <p className="text-primary font-semibold">You are on the list. Thank you!</p>
              <p className="text-small text-text-muted mt-1">
                Watch your inbox for practical billing tips. You can unsubscribe at any time.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            {...fade}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            aria-label="Newsletter signup"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex-1">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address (required)
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  autoComplete="email"
                  aria-required="true"
                  placeholder="Your work email *"
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "newsletter-email-error" : undefined}
                  className="border-border bg-background text-text placeholder:text-text-muted hover:border-secondary/60 focus-visible:border-secondary focus-visible:ring-secondary/25 aria-[invalid=true]:border-danger min-h-12 w-full rounded-full border px-5 transition-[border-color,box-shadow] duration-200 focus-visible:ring-2 focus-visible:outline-none"
                  {...register("email")}
                />
              </div>
              {/* Honeypot: hidden from people and screen readers. Bots fill it in. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="newsletter-website">Leave this field empty</label>
                <input
                  id="newsletter-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("website")}
                />
              </div>
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting || (Boolean(turnstileSiteKey) && !token)}
                className="sm:min-w-36"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
                    Sending
                  </>
                ) : (
                  "Subscribe"
                )}
              </Button>
            </div>
            <Turnstile onToken={setToken} resetKey={checks} />
            <div aria-live="polite" className="min-h-6">
              {errors.email && (
                <p
                  id="newsletter-email-error"
                  className="text-small text-danger mt-2 flex items-center gap-1.5"
                >
                  <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
                  {errors.email.message}
                </p>
              )}
              {status === "error" && !errors.email && (
                <p className="text-small text-danger mt-2 flex items-center gap-1.5">
                  <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
                  Something went wrong. Please try again in a moment.
                </p>
              )}
            </div>
            <p className="text-small text-text-muted">{formNotice}</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
