---
name: stock-images
description: Find, download, optimize and credit free stock photos (Unsplash and Pexels) for the Easyclaims Billing site and wire them into the image data map. Use whenever a section or page needs images.
---

# Stock images

Follow `IMAGES.md`. Use this workflow whenever images are needed.

## Steps
1. List which sections or cards need images (hero of each page, services, specialties, process, about, blog, testimonials, CTA).
2. Search Unsplash and Pexels by keyword. Prefer real-people healthcare photos: doctors, nurses, billing and coding staff at computers, practice managers, patient consultations, clinics, dental offices, labs, laptops with dashboards. Avoid cheesy, fake or watermarked images.
3. Download into the correct folder under `/public/images/<section>/` with a clear lowercase name, e.g. `hero/home-hero.jpg`, `specialties/cardiology.jpg`. Never hotlink.
4. Optimize: resize to the largest size needed (hero max 2400 px wide, cards about 1200 px), compress, keep a consistent aspect ratio per card type.
5. Add an entry to `/src/data/images.ts` (path, alt text, width, height). Components must read from this map.
6. Append to `credits.md`: file, photographer, source site, URL, license.
7. Use `next/image` with correct `sizes`. `priority` only on the hero.

## Rules
- Do not reuse the same image on more than one section or card.
- Keep a consistent look (similar tone, natural light).
- No images of identifiable real patients' medical records or screens with visible private data.
- If a download fails, use a neutral solid-color placeholder and add it to "Images to replace" in the README.
- Logos for payers and EHRs are neutral placeholders only. Never use real companies' trademarked logos.
