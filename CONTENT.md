# CONTENT: Easyclaims Billing

Write ALL website content yourself. No lorem ipsum, no "coming soon", no empty sections.

## 1. Voice and tone
- Human, warm, clear, simple. Short sentences. Plain words.
- Speak directly to practice owners and providers ("you", "your practice").
- Explain billing jargon in plain language the first time it appears.
- Benefit-focused headlines that state outcomes. Example: "Get paid faster, with fewer denials."
- Friendly and confident, never salesy or robotic.

## 2. Rules
1. Every service (12) and every specialty (55) gets **unique** copy. Never the same paragraph with the name swapped.
2. No repeated sentences across pages.
3. No invented legal or compliance certifications, no fake client names, no unverifiable claims ("#1", "guaranteed").
4. Stats and testimonials are **sample data**. Mark them in the data file with `isSample: true` so the owner can replace them.
5. Every page ends with a clear CTA.
6. Write SEO title (50 to 60 chars) and meta description (140 to 160 chars) for every page.
7. Do not copy text from any other website.

## 3. Content to write
- Homepage: all sections in `SPEC.md` section 4
- 12 service pages: hero intro, overview, 6 to 8 included features, process steps, benefits, who it's for, 5 to 6 FAQs
- 55 specialty descriptions (1 to 2 lines each, unique and specific to the specialty's billing needs)
- About: story, mission, values, team bios (sample), process
- Contact, Demo / Free Billing Analysis page text
- FAQs: general (pricing, onboarding time, data security, switching billing companies, reporting, contracts) plus service-specific
- 8 homepage FAQs
- 4+ blog articles, 600 to 900 words each, on practical medical billing topics (for example: reducing claim denials, how credentialing works, understanding AR days, why eligibility checks matter)
- Sample testimonials (marked as sample)
- All CTA text, button labels, form labels and success/error messages
- Privacy Policy, Terms, HIPAA notice (clear placeholder legal text, flagged for legal review)

## 4. Objections to answer on the site
How much does it cost? How long does onboarding take? Is my data safe? Can I keep my current EHR? What happens if I want to leave? How do I see results? Who will I talk to?

## 5. Form notice (show near every form)
"Please do not include patient information in this form."

## 6. Where data lives
`/src/data/services.ts`, `specialties.ts`, `faqs.ts`, `testimonials.ts`, `payers.ts`, `ehrs.ts`, `blog.ts`. Components read from these files. Content changes should never require editing components.
