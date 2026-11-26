import { z } from "zod";

/** Shared by the browser form and the API route. */
export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "That email address is too long.")
    .email("Please enter a valid email address."),
  /** Honeypot. Real people never see or fill this. */
  website: z.string().max(0).optional(),
  /** Cloudflare Turnstile response token. */
  turnstileToken: z.string().max(2048).optional(),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
