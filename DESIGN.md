# DESIGN: Easyclaims Billing

## 1. Color palette
> Source: the Easyclaims Billing logo (navy "Easy", teal "Claims", blue icon). Colors were sampled from the logo file. Use only these colors across the site.

| Token | Hex | Use |
|-------|-----|-----|
| `--color-primary` | `#052259` | Logo navy. Main brand, primary buttons, key headings, dark sections |
| `--color-secondary` | `#0A5AA4` | Logo blue. Secondary actions, hover states, tinted sections |
| `--color-accent` | `#047570` | Logo teal, darkened to pass WCAG AA as text. Links, highlights, small emphasis |
| `--color-accent-bright` | `#069791` | Exact logo teal. Large shapes, icons and decoration only, never small text (3.6:1 on white) |
| `--color-background` | `#FFFFFF` | Page background |
| `--color-surface` | `#F2F8FA` | Cards, alternate sections (very light teal-blue tint) |
| `--color-text` | `#0F1F3D` | Body text |
| `--color-text-muted` | `#4A5871` | Secondary text |
| `--color-border` | `#D8E4EA` | Dividers, card borders |
| `--color-danger` | `#9B1C1C` | Functional only: form error text and borders. Not a brand color |

Contrast checks (WCAG ratio): primary on background 15.2, secondary on background 7.0, accent on background 5.6, accent on surface 5.2, text on background 16.4, muted on background 7.2, muted on surface 6.7, white on primary 15.2, white on secondary 7.0, white on accent 5.6. All pass AA. Logo tagline grey is `#585F6A`, close to muted.

Define as CSS variables in `globals.css` and map them in the Tailwind theme. Never hardcode hex values in components. Check WCAG AA contrast for every text/background pair.

### Logo
- Original file: `brand/logo-original.png` (full lockup: icon, "EasyClaims", "BILLING", tagline "Simplify your revenue").
- The logo is the owner's own artwork, so it is the one place a gradient is allowed. Do not recreate it with gradients elsewhere.
- Header and footer should use a clean vector or cropped version of this logo. Until the owner supplies an SVG, use the PNG cropped on a transparent background, and list it under "Images to replace" in the README.

## 2. Typography
- **Figtree only** (variable, replaced Inter on the owner's request), self-hosted with `next/font`, `display: swap`, latin subset
- Weights: 400, 500, 600
- Scale: display, h1, h2, h3, h4, body, small. Fluid sizes with `clamp()`.
- Line length 60 to 75 characters for body. Tight, confident headings.

## 3. Layout and spacing
- 8px spacing scale, one container width and one grid across the site
- Consistent corner radius and image aspect ratios
- Generous whitespace. Alternate section backgrounds (background / surface / primary tint) for visual rhythm.
- Mobile first. Test at 360, 390, 768, 1024, 1280, 1440 px.

## 4. Style
Clean, spacious, modern, premium, editorial. Soft shadows. Human feel: real-people photography, warm conversational copy, clear human CTAs ("Talk to a billing expert").

## 5. Glass effects (use tastefully)
Allowed on: header, mega menu, floating stat cards, footer CTA.
- `backdrop-filter: blur()`, translucent surface color, subtle 1px translucent border
- Always keep text contrast accessible, with a solid fallback when blur is unsupported

## 6. Strict "not AI-looking" rules
Never use:
- Rainbow or unusual gradients (flat colors, or at most a very subtle single-hue tint)
- Glowing orbs, blobs, mesh backgrounds
- Pulsing "hot spot" dots
- Floating decorative badges or tags ("New", "AI-powered")
- Sparkle emojis or emoji as icons
- Random decorative shapes
- Custom or AI-generated icons (use lucide-react only)

## 7. Animations (ultra-premium but fast)
- Smooth route transitions (fade / slide)
- Scroll-triggered reveals: fade-up, staggered cards and lists, line-by-line heading reveal
- Lenis smooth scrolling, subtle parallax on hero and section images
- Sliders: drag, inertia, autoplay (pause on hover), arrows and dots
- Hover: card lift, image zoom, button fill/slide, link underline slide, arrow-nudge icons, mega menu item transitions
- Animated number counters, header shrink + blur on scroll, scroll progress line
- Button press feedback, focus rings, image fade-in loading
- Only animate `transform` and `opacity`. 60fps. No layout shift. Respect `prefers-reduced-motion`.

## 8. Components checklist
Header, MegaMenu, MobileDrawer, Footer, Button (primary / secondary / ghost), SectionHeading, ServiceCard, SpecialtyCard, SpecialtiesSlider, SpecialtiesGrid, LogoMarquee, StatCounter, TestimonialSlider, FAQAccordion, ProcessSteps, CTABanner, ContactForm, Breadcrumb, Pagination, BlogCard.

## 9. Accessibility
Semantic HTML, visible focus states, keyboard navigation for menu, accordion and slider, `aria` attributes, alt text, minimum 44px touch targets, WCAG AA contrast.
