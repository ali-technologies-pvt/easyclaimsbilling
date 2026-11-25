---
name: write-content
description: Write original website copy for Easyclaims Billing (services, specialties, FAQs, blog, About, CTAs, SEO) in a human, simple tone following CONTENT.md. Use whenever writing or rewriting any page text or data-file content.
---

# Write content

Follow `CONTENT.md`. Content lives in `/src/data/*.ts`, never hardcoded inside components.

## Voice
- Human, warm, clear. Short sentences, plain words. Speak to practice owners ("you", "your practice").
- Explain billing jargon the first time it appears.
- Outcome-driven headlines. Example: "Get paid faster, with fewer denials."

## Steps
1. Read the existing data file and nearby copy so you do not repeat sentences.
2. Write unique copy for the item (a service, a specialty, a blog post). Never reuse the same paragraph with the name swapped. Make each one specific to that service's or specialty's real billing problems and workflow.
3. For each page write: SEO title (50 to 60 chars), meta description (140 to 160 chars), H1, intro, sections, FAQs where required, and a closing CTA.
4. Mark sample content (stats, testimonials, team bios) with `isSample: true`.
5. Re-read your text: cut filler, remove jargon, check every claim.

## Never
- Lorem ipsum, "coming soon", empty sections.
- Invented certifications, fake client names, or unverifiable claims ("#1", "guaranteed", exact payer approval rates).
- Copied text from other websites.
- Patient information or examples that look like real patient cases.

## Sizes
- Specialty description: 1 to 2 lines.
- Service FAQ: 5 to 6 questions. Homepage FAQ: 8 questions.
- Blog post: 600 to 900 words, practical, with a short intro, clear subheadings and a CTA.
- Legal pages: clear placeholder text, flagged for legal review.
