import type { IconName } from "@/components/ui/Icon";

/**
 * The 12 services. Phase 3 extends each entry with the full page content
 * (overview, features, process, FAQs, SEO). Menus and cards read from here.
 */
export type ServiceSummary = {
  slug: string;
  title: string;
  /** One line, used in the mega menu and cards. */
  shortDescription: string;
  icon: IconName;
};

export const services: ServiceSummary[] = [
  {
    slug: "revenue-cycle-management",
    title: "Revenue Cycle Management",
    shortDescription: "One team for every step, from the visit to the payment.",
    icon: "trendingUp",
  },
  {
    slug: "medical-billing-and-coding",
    title: "Medical Billing and Coding",
    shortDescription: "Clean claims, coded right the first time.",
    icon: "receiptText",
  },
  {
    slug: "no-cost-billing-analysis",
    title: "No Cost Billing Analysis",
    shortDescription: "See where your practice is losing money. It is free.",
    icon: "scanSearch",
  },
  {
    slug: "provider-credentialing",
    title: "Provider Credentialing",
    shortDescription: "Get enrolled with payers without the paperwork stress.",
    icon: "badgeCheck",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortDescription: "Help new patients find and choose your practice.",
    icon: "megaphone",
  },
  {
    slug: "prior-authorization",
    title: "Prior Authorization",
    shortDescription: "Approvals handled before your patient arrives.",
    icon: "fileCheck",
  },
  {
    slug: "eligibility-verification",
    title: "Eligibility Verification",
    shortDescription: "Know coverage and copays before the visit.",
    icon: "userCheck",
  },
  {
    slug: "ar-management",
    title: "AR Management",
    shortDescription: "Follow up on unpaid claims until they are resolved.",
    icon: "handCoins",
  },
  {
    slug: "healthcare-bi",
    title: "Healthcare BI",
    shortDescription: "Simple dashboards that show how your practice is doing.",
    icon: "chartColumn",
  },
  {
    slug: "dental-billing",
    title: "Dental Billing",
    shortDescription: "Claims, treatment plans and payments for dental offices.",
    icon: "smile",
  },
  {
    slug: "oon-reimbursement-solutions",
    title: "OON Reimbursement Solutions",
    shortDescription: "Fair payment for out-of-network care.",
    icon: "network",
  },
  {
    slug: "mips-reporting-services",
    title: "MIPS Reporting Services",
    shortDescription: "Report quality measures and protect your Medicare payments.",
    icon: "target",
  },
];
