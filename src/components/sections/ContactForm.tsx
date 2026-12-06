"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Field, inputClass } from "@/components/ui/form";
import { Turnstile, turnstileSiteKey } from "@/components/ui/Turnstile";
import { formNotice } from "@/data/site";
import { specialties } from "@/data/specialties";
import { contactSchema, type ContactInput } from "@/lib/validators/contact";
import { getVisitorId } from "@/lib/visitor-client";

type Status = "idle" | "done" | "error";

export function ContactForm({ endpoint = "/api/contact" }: { endpoint?: string }) {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<Status>("idle");
  const [firstName, setFirstName] = useState("");
  const [token, setToken] = useState("");
  const [checks, setChecks] = useState(0);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(values: ContactInput) {
    setStatus("idle");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, visitorId: getVisitorId(), turnstileToken: token }),
      });
      if (!response.ok) throw new Error("request failed");
      setFirstName(values.name.split(" ")[0]);
      reset();
      setStatus("done");
    } catch {
      setStatus("error");
    } finally {
      setChecks((n) => n + 1);
    }
  }

  const motionProps = {
    initial: reduce ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4 },
  } as const;

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "done" ? (
        <motion.div key="done" {...motionProps} role="status" className="py-8 text-center">
          <CircleCheck
            aria-hidden="true"
            className="text-accent mx-auto size-14"
            strokeWidth={1.5}
          />
          <h3 className="text-h3 text-primary mt-5 font-semibold">Thank you, {firstName}!</h3>
          <p className="text-text-muted mx-auto mt-3 max-w-sm">
            We received your request. A billing expert will be in touch soon to talk through your
            free analysis.
          </p>
          <Button variant="secondary" className="mt-7" onClick={() => setStatus("idle")}>
            Send another request
          </Button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          {...motionProps}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          aria-label="Request a free billing analysis"
        >
          <div className="grid gap-x-5 sm:grid-cols-2">
            <Field id="cf-name" required label="Your name" error={errors.name?.message}>
              <input
                id="cf-name"
                aria-required="true"
                autoComplete="name"
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={`cf-name-error`}
                className={inputClass}
                {...register("name")}
              />
            </Field>
            <Field id="cf-email" required label="Work email" error={errors.email?.message}>
              <input
                id="cf-email"
                aria-required="true"
                type="email"
                autoComplete="email"
                aria-invalid={errors.email ? true : undefined}
                aria-describedby="cf-email-error"
                className={inputClass}
                {...register("email")}
              />
            </Field>
            <Field id="cf-phone" label="Phone" optional error={errors.phone?.message}>
              <input
                id="cf-phone"
                type="tel"
                autoComplete="tel"
                aria-invalid={errors.phone ? true : undefined}
                aria-describedby="cf-phone-error"
                className={inputClass}
                {...register("phone")}
              />
            </Field>
            <Field id="cf-practice" required label="Practice name" error={errors.practice?.message}>
              <input
                id="cf-practice"
                aria-required="true"
                autoComplete="organization"
                aria-invalid={errors.practice ? true : undefined}
                aria-describedby="cf-practice-error"
                className={inputClass}
                {...register("practice")}
              />
            </Field>
            <Field
              id="cf-specialty"
              label="Specialty"
              optional
              className="sm:col-span-2"
              error={errors.specialty?.message}
            >
              <select
                id="cf-specialty"
                className={inputClass}
                defaultValue=""
                {...register("specialty")}
              >
                <option value="">Choose your specialty</option>
                {specialties.map((s) => (
                  <option key={s.slug} value={s.name}>
                    {s.name}
                  </option>
                ))}
                <option value="Other">Other</option>
              </select>
            </Field>
            <Field
              id="cf-message"
              label="How can we help?"
              optional
              className="sm:col-span-2"
              error={errors.message?.message}
            >
              <textarea
                id="cf-message"
                rows={4}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby="cf-message-error"
                className={`${inputClass} resize-y py-3`}
                {...register("message")}
              />
            </Field>
          </div>

          {/* Honeypot: hidden from people and screen readers. Bots fill it in. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="cf-website">Leave this field empty</label>
            <input
              id="cf-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("website")}
            />
          </div>

          <p className="text-text-muted text-small mb-4">
            <span aria-hidden="true" className="text-danger">
              *
            </span>{" "}
            Required field
          </p>

          <Turnstile onToken={setToken} resetKey={checks} />

          {status === "error" && (
            <p role="alert" className="text-small text-danger mb-4 flex items-center gap-1.5">
              <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
              Something went wrong. Please try again in a moment.
            </p>
          )}

          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting || (Boolean(turnstileSiteKey) && !token)}
            arrow={!isSubmitting}
            className="w-full"
          >
            {isSubmitting ? (
              <>
                <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
                Sending
              </>
            ) : (
              "Request my free analysis"
            )}
          </Button>
          <p className="text-small text-text-muted mt-4 text-center">{formNotice}</p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
