import { z } from "zod";

/** Shared by the browser form and the API route. No patient information is collected. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(100),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254)
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[0-9+()\-.\s]*$/, "Please use numbers only for your phone.")
    .optional(),
  practice: z.string().trim().min(2, "Please enter your practice name.").max(120),
  specialty: z.string().trim().max(80).optional(),
  message: z
    .string()
    .trim()
    .max(1000, "Please keep your message under 1,000 characters.")
    .optional(),
  /** Random id of this browsing session, so the admin app can show which pages led to the form. */
  visitorId: z
    .string()
    .regex(/^[a-z0-9]{16,40}$/)
    .optional(),
  /** Honeypot. Real people never see or fill this. */
  website: z.string().max(0).optional(),
  /** Cloudflare Turnstile response token. */
  turnstileToken: z.string().max(2048).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
