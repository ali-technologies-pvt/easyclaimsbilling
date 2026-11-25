# SPEC: Easyclaims Billing Website

Complete functional specification. Follow together with `DESIGN.md`, `CONTENT.md`, `IMAGES.md` and `SECURITY.md`.

## 1. Global layout

### Header (premium, glass, sticky)
- SVG wordmark logo for Easyclaims Billing, navigation, phone number, "Get a Free Billing Analysis" button
- Nav: Home | Services (mega menu) | Specialties | About | Blog | Contact
- **Services mega menu**: wide glass panel, all 12 services in a 3 to 4 column grid. Each item has a lucide icon, title and one-line description. A featured side card (image + CTA) sits on the side. Opens on hover (desktop) with a smooth animation. Keyboard accessible (focus, ESC, arrow keys).
- Mobile and tablet: animated accordion drawer.
- Shrinks and gains glass blur on scroll. Thin scroll progress indicator.

### Footer (premium, glass)
Brand blurb, social icons, Quick Links, Services list, Specialties links, contact details (phone, email, address, hours), newsletter signup (stored in D1), copyright and legal links.

## 2. Services (12)
Routes: `/services` (listing) and `/services/[slug]`

| # | Service |
|---|---------|
| 1 | Revenue Cycle Management |
| 2 | Medical Billing and Coding |
| 3 | No Cost Billing Analysis |
| 4 | Provider Credentialing |
| 5 | Digital Marketing |
| 6 | Prior Authorization |
| 7 | Eligibility Verification |
| 8 | AR Management |
| 9 | Healthcare BI |
| 10 | Dental Billing |
| 11 | OON Reimbursement Solutions |
| 12 | MIPS Reporting Services |

### /services listing page
Hero, grid of 12 service cards (icon, title, short description, "Learn more"), specialties slider, CTA, FAQ.

### Single service page template (data-driven from `/src/data/services.ts`)
1. Hero with breadcrumb, H1, short intro, 2 CTAs, human stock image
2. Overview in simple words, with image
3. What's included (6 to 8 feature cards)
4. How it works (step-by-step timeline)
5. Benefits and results (stats)
6. Who it's for
7. Specialties slider (reusable component)
8. Testimonial strip
9. Service-specific FAQ accordion (5 to 6 questions)
10. Related services cards
11. Final CTA banner + short contact form

Add per-page SEO metadata, OpenGraph and JSON-LD (`Service` schema).

## 3. Specialties (55)
Data file entries: slug, name, 1 to 2 line unique description, thumbnail.

Acupuncture, Allergy & Immunology, Ambulance, Ambulatory, Anesthesia, Behavioral Health, Cardiology, Cardiovascular, Chiropractic, Dentistry, Dermatology, Emergency Medicine, Endocrinology, Family Medicine, Gastroenterology, General Surgery, Geriatrics, Gynecology, Hematology, Home Health, Hospitalists, Infectious Disease, Internal Medicine, Laboratory, Mental Health, Neonatology, Nephrology, Neurology, Nursing Home, Oncology, Ophthalmology, Optometry, Orthopedic, Osteopathy, Otolaryngology, Pain Management, Pathology, Pediatrics, Physical Medicine, Plastic Surgery, Podiatry, Prostheses, Psychiatry, Pulmonology, Radiology, Rheumatology, Sleep Medicine, Telemedicine, Thoracic Surgery, Toxicology, Traumatology, Urgent Care, Urology, Vein Center, Wound Care

Shown in three places, all using the same card component:
1. **Homepage**: premium slider (drag, autoplay, responsive 1 / 2 / 3 / 4 cards per view)
2. **Every service page**: the same reusable slider component
3. **`/specialties`**: responsive grid of all cards with a search box

Card: thumbnail, name, short description, "Learn more". Thumbnails swappable by editing the data file only.

## 4. Homepage sections (in order)
1. Hero: human photo, warm H1, supporting line, 2 CTAs, 3 to 4 trust stats (counters in glass cards)
2. Services overview (grid of 12)
3. Why Easyclaims Billing (3 to 4 benefits with icons + image)
4. Specialties slider
5. Our process (4 simple steps)
6. **"Top Insurance Payers We Work With"**: logo carousel/marquee. Neutral placeholder logos in `/public/logos/payers`, driven by a data file.
7. **"We Know the Ins and Outs of All Major EHRs/EMRs"**: logo marquee. Neutral placeholder logos in `/public/logos/ehrs`, data-driven.
8. Results / stats band
9. Testimonials slider (photo, name, role, quote; sample content marked as sample)
10. FAQ accordion (8 questions, FAQPage JSON-LD)
11. Final CTA banner + short contact form

Placeholder logos are neutral text or shapes. Do not use real companies' trademarked logos.

## 5. Other pages
- **About**: story, mission, values, team grid, process
- **Contact**: form, phone, email, address, map, hours
- **Request Demo / Free Billing Analysis**: form
- **FAQs**: grouped accordion with search
- **Blog**: listing with categories, post template, 4 sample articles
- **Privacy Policy**, **Terms**, **HIPAA notice**
- Custom **404**

## 6. SEO and technical
- Unique title and description per page, sitemap.xml, robots.txt, canonical URLs, OpenGraph images per page
- JSON-LD: Organization, Service, FAQPage, BreadcrumbList
- Custom favicon and app icons

## 7. Performance
- Lighthouse 95+ (mobile) in all categories
- `next/image` with AVIF/WebP, correct `sizes`, lazy loading (priority only for hero)
- Self-hosted Inter, minimal client JS, no layout shift, proper caching headers
