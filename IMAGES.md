# IMAGES: Easyclaims Billing

## Sourcing
- Find and use free, commercial-license stock photos from **Unsplash** and **Pexels**. You choose the image that fits each section. The owner will replace them later.
- Download every image to `/public/images` and serve via `next/image`. **Never hotlink.**
- Keep `credits.md` listing photographer, source and URL for every image.
- If an image cannot be downloaded, use a neutral solid-color placeholder and list it in the README under "Images to replace".

## Folders
```
/public/images/hero
/public/images/services
/public/images/specialties
/public/images/about
/public/images/blog
/public/images/team
/public/images/process
/public/images/testimonials
/public/images/cta
```

## Use images broadly
Every section that can carry a visual should have one:
- Hero of **every** page, each with its own relevant image
- Service cards, and single service pages (hero, overview, process, benefits)
- Why Choose Us, process steps, results band
- CTA banners (as background image with a clean solid overlay, **no gradients**)
- About page (team, office, story), Contact page
- Blog cards and posts
- Testimonials (portraits)
- Specialty cards: a unique, relevant thumbnail per specialty (generic is fine for now)

## Style
- Prefer real-people healthcare photography: doctors, nurses, billing and coding staff at computers, practice managers, patient consultations, clinics, dental offices, labs, documents and laptops with dashboards
- Consistent look: similar color tone, natural lighting
- Avoid cheesy, obviously fake or watermarked photos
- Do not reuse the same image in more than one section or card

## Technical
- Formats: AVIF/WebP via `next/image`, correct `sizes`, lazy loading. `priority` only for the hero image.
- Fixed aspect ratios per card type to avoid layout shift
- Descriptive alt text on every image
- Central map in `/src/data/images.ts` so any image can be swapped by changing one path
- Logos: neutral placeholders in `/public/logos/payers` and `/public/logos/ehrs`. Never use real companies' trademarked logos until the owner provides authorized files.
