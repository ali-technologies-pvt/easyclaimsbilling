import type { ServiceContent } from "./types";

export const dentalBilling: ServiceContent = {
  slug: "dental-billing",
  seoTitle: "Dental Billing Services for US Dental Practices | Easyclaims",
  seoDescription:
    "Dental billing built around CDT codes, insurance estimates and treatment plans. Easyclaims Billing helps dental offices collect more with less paperwork.",
  heroIntro:
    "Dental billing has its own codes, its own insurance rules and its own patient conversations. We handle it all, so your team can stay chairside.",
  heroImage: "aboutHero",
  overviewImage: "megaMenuFeatured",
  overviewHeading: "Billing that speaks fluent dentistry",
  overview: [
    "Dental offices work differently from medical offices. Plans have annual maximums, waiting periods and frequency limits, and treatment is often paid in part by insurance and in part by the patient.",
    "Our team knows CDT codes, how to attach X-rays and narratives, and how to explain benefits so patients accept treatment with confidence.",
    "We verify benefits, submit claims, post payments and follow up on balances, all inside your current dental practice software.",
  ],
  features: [
    {
      title: "Benefit verification",
      text: "We confirm annual maximums, deductibles, waiting periods and frequency limits before treatment.",
    },
    {
      title: "CDT coding review",
      text: "Dental procedure codes are checked for accuracy and matched to your treatment notes.",
    },
    {
      title: "Claims with attachments",
      text: "We send claims with the X-rays, charts and narratives payers need to approve them.",
    },
    {
      title: "Pre-treatment estimates",
      text: "We request estimates for larger cases, so patients know their share before they commit.",
    },
    {
      title: "Payment posting",
      text: "Insurance payments and patient payments are posted and balanced each day.",
    },
    {
      title: "Denial and downgrade appeals",
      text: "We challenge denials and reduced payments, for example when a payer downgrades a material.",
    },
    {
      title: "Patient balance follow-up",
      text: "Courteous statements and reminders for patient portions after insurance pays.",
    },
  ],
  steps: [
    {
      title: "Set up your office",
      text: "We learn your fee schedule, plans and software, and agree on a daily routine.",
    },
    {
      title: "Verify before treatment",
      text: "Benefits are checked ahead of each appointment, and estimates are prepared for bigger cases.",
    },
    {
      title: "Submit and track",
      text: "Claims go out with the right attachments, and we follow them until payment.",
    },
    {
      title: "Collect and report",
      text: "We post payments, follow up on patient balances and share a monthly summary.",
    },
  ],
  stats: [
    {
      value: 95,
      suffix: "%",
      label: "Claims with the right attachments on first send",
      isSample: true,
    },
    { value: 1, suffix: " day", label: "To turn around benefit checks", isSample: true },
    { value: 20, suffix: "%", label: "Fewer unpaid patient balances", isSample: true },
  ],
  whoFor: [
    {
      title: "General dentists",
      text: "You want routine claims to flow without taking over the front desk.",
    },
    {
      title: "Orthodontic and oral surgery offices",
      text: "Long treatment plans and multiple payers need careful tracking.",
    },
    {
      title: "Multi-location dental groups",
      text: "You need the same standards across every office.",
    },
    {
      title: "Practices with low insurance collections",
      text: "Downgrades, denials or missing attachments keep reducing payments.",
    },
  ],
  faqs: [
    {
      question: "Do you work with dental practice software?",
      answer:
        "Yes. We work inside the dental software you already use. During setup we confirm access and the reports we need.",
    },
    {
      question: "What are CDT codes?",
      answer:
        "CDT stands for Current Dental Terminology. These are the standard codes used to describe dental procedures on a claim.",
    },
    {
      question: "Can you handle both dental and medical insurance?",
      answer:
        "Yes. Some procedures, such as oral surgery, can be billed to medical insurance. We check which route pays better and submit accordingly.",
    },
    {
      question: "How do you handle patient balances?",
      answer:
        "We send clear statements and gentle reminders in a tone you approve, and we flag any accounts that need a personal call from your office.",
    },
    {
      question: "Do you help with pre-treatment estimates?",
      answer:
        "Yes. Estimates help patients plan, and they help your office avoid awkward billing conversations after treatment.",
    },
    {
      question: "Is there a minimum practice size?",
      answer:
        "No. We support solo dentists as well as larger groups, and the service is sized to fit your office.",
    },
  ],
  related: ["eligibility-verification", "medical-billing-and-coding", "digital-marketing"],
};
