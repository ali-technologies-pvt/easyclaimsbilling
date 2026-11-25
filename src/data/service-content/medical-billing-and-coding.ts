import type { ServiceContent } from "./types";

export const medicalBillingAndCoding: ServiceContent = {
  slug: "medical-billing-and-coding",
  seoTitle: "Medical Billing and Coding Services | Easyclaims Billing",
  seoDescription:
    "Accurate coding and careful claim submission that cut rejections and speed up payment. Learn how Easyclaims Billing keeps your claims clean.",
  heroIntro:
    "Every claim starts with the right codes. We turn your visit notes into accurate codes and clean claims, so payers say yes the first time.",
  heroImage: "megaMenuFeatured",
  overviewImage: "blogDefault",
  overviewHeading: "Right codes in, faster payments out",
  overview: [
    "Medical coding is the translation of what happened in the exam room into short codes that insurers understand. One wrong digit can mean a rejected claim or a lower payment.",
    "Our coders read the documentation, pick the codes that match the care your provider gave, and flag anything that is unclear before the claim leaves your office.",
    "Then our billers send the claim to the right payer in the right format, and track it until it is paid. You see fewer rejections and fewer surprises.",
  ],
  features: [
    {
      title: "Procedure and diagnosis coding",
      text: "We assign CPT and ICD-10 codes that match the visit notes, in plain terms: what was done and why.",
    },
    {
      title: "Modifier checks",
      text: "Small add-on codes called modifiers decide whether a payer pays. We apply them carefully.",
    },
    {
      title: "Documentation queries",
      text: "When a note is vague, we ask the provider a short, specific question instead of guessing.",
    },
    {
      title: "Claim scrubbing",
      text: "Every claim runs through automated and manual checks for common errors before it is sent.",
    },
    {
      title: "Electronic submission",
      text: "Claims go straight to the payer or clearinghouse, with confirmation that they were received.",
    },
    {
      title: "Rejection fixes",
      text: "If a claim bounces back for a simple error, we correct and resend it within a day.",
    },
    {
      title: "Coding updates",
      text: "Code sets change every year. We keep up so your claims never use retired codes.",
    },
  ],
  steps: [
    {
      title: "Receive the visit notes",
      text: "Your team sends encounters through your EHR or a secure upload, usually the same day.",
    },
    {
      title: "Code with care",
      text: "A coder reviews each note, assigns the codes, and sends questions to the provider if needed.",
    },
    {
      title: "Scrub and submit",
      text: "The claim is checked for errors, then submitted electronically to the payer.",
    },
    {
      title: "Track to payment",
      text: "We watch each claim until payment is posted, and correct anything that comes back.",
    },
  ],
  stats: [
    { value: 98, suffix: "%", label: "Claims accepted on first submission", isSample: true },
    { value: 24, suffix: " hrs", label: "To resolve a simple rejection", isSample: true },
    { value: 2, suffix: " days", label: "From visit to claim sent", isSample: true },
  ],
  whoFor: [
    {
      title: "Practices with rising rejections",
      text: "You see the same denial reasons repeat month after month.",
    },
    {
      title: "Providers who code their own notes",
      text: "You would rather spend evenings with family than with code books.",
    },
    {
      title: "Teams without a certified coder",
      text: "You need coding quality without hiring and training another employee.",
    },
    {
      title: "New practices",
      text: "You are opening your doors and want billing set up correctly from day one.",
    },
  ],
  faqs: [
    {
      question: "What is the difference between billing and coding?",
      answer:
        "Coding turns the care a provider gave into standard codes. Billing takes those codes, builds a claim, sends it to the insurer and follows it until payment. They work together, and we do both.",
    },
    {
      question: "Who does the coding?",
      answer:
        "Trained coders who work in your specialty. They know the common procedures and the payer rules that apply to them.",
    },
    {
      question: "What happens if a note is unclear?",
      answer:
        "We send the provider a quick question, never an assumption. The answer is added to the record, so the claim is supported if the payer asks.",
    },
    {
      question: "How quickly do you send claims?",
      answer:
        "Most clean claims go out within two business days of receiving the visit notes. Faster is possible for urgent cases.",
    },
    {
      question: "Do you handle rejected claims too?",
      answer:
        "Yes. A rejection usually means a small error, and we fix and resend it fast. Denials that need an appeal are handled as part of our follow-up work.",
    },
    {
      question: "Can you code for more than one provider?",
      answer:
        "Of course. We code for solo providers and for multi-provider groups, and we keep each provider's habits and preferences in mind.",
    },
  ],
  related: ["revenue-cycle-management", "prior-authorization", "eligibility-verification"],
};
