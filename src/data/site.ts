/**
 * Company details used by the header, footer and (later) the contact page.
 * Items with `isPlaceholder: true` are NOT real. Replace them before launch.
 */
export const site = {
  name: "Easyclaims Billing",
  legalName: "Easyclaims Billing LLC",
  shortName: "Easyclaims",
  tagline: "Simplify your revenue",
  description:
    "Medical billing and revenue cycle support that helps US practices get paid faster, with less denials.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.NODE_ENV === "production"
      ? "https://easyclaimsbilling.com"
      : "http://localhost:3000"),
  phone: {
    display: "(719) 398-6268",
    href: "tel:+17193986268",
    isPlaceholder: false,
  },
  email: { address: "Info@easyclaimsbilling.com", isPlaceholder: false },
  address: {
    lines: ["1500 N Grant St, Suite R", "Denver, CO 80203"],
    isPlaceholder: false,
  },
  hours: { text: "Monday to Friday, 9:00 am to 6:00 pm", isPlaceholder: true },
  cta: {
    primary: { label: "Get a Free Billing Analysis", href: "/free-billing-analysis" },
    secondary: { label: "Talk to a billing expert", href: "/contact" },
  },
} as const;

export type NavItem = { label: string; href: string; hasMenu?: boolean };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasMenu: true },
  { label: "Specialties", href: "/specialties", hasMenu: true },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const quickLinks: NavItem[] = [
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Specialties", href: "/specialties" },
  { label: "Blog", href: "/blog" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
  { label: "Request a demo", href: "/free-billing-analysis" },
];

export const footerSpecialties: NavItem[] = [
  "Cardiology",
  "Dermatology",
  "Family Medicine",
  "Orthopedic",
  "Pediatrics",
  "Psychiatry",
  "Urgent Care",
].map((name) => ({ label: name, href: `/specialties?search=${encodeURIComponent(name)}` }));

export const legalLinks: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "HIPAA Notice", href: "/hipaa-notice" },
];

/**
 * Social profiles. The installed lucide-react has no brand icons and we never
 * draw custom ones, so these render as text links. Links with an empty href
 * stay hidden until the owner supplies the real profile URL.
 */
export const socials: readonly { label: string; href: string }[] = [
  { label: "Instagram", href: "" },
  { label: "TikTok", href: "" },
  { label: "LinkedIn", href: "" },
  { label: "Facebook", href: "" },
  { label: "X", href: "" },
];

export const visibleSocials = socials.filter((social) => social.href);

export const formNotice = "Please do not include patient information in this form.";
