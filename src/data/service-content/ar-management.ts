import type { ServiceContent } from "./types";

export const arManagement: ServiceContent = {
  slug: "ar-management",
  seoTitle: "Accounts Receivable Management for Medical Practices",
  seoDescription:
    "Recover unpaid claims and bring A/R days down. Easyclaims Billing follows up on old balances, works denials and keeps your accounts receivable healthy.",
  heroIntro:
    "Unpaid claims do not fix themselves. We chase every open balance, find out why it is stuck, and bring money home that your practice has already earned.",
  heroImage: "homeCta",
  overviewImage: "homeWhy",
  overviewHeading: "Turn old, unpaid claims back into cash",
  overview: [
    "Accounts receivable, or A/R, is the money insurers and patients owe you for care already given. The longer a claim sits unpaid, the less likely it is to be collected.",
    "We sort your open claims by age and value, and start with the ones most likely to pay. Each one gets a call, a portal check or a corrected resubmission.",
    "Along the way we note why claims stalled. Fixing those causes is what keeps your A/R from growing back.",
  ],
  features: [
    {
      title: "A/R aging review",
      text: "Open claims are grouped by age, so the most urgent balances are worked first.",
    },
    {
      title: "Payer follow-up",
      text: "We call and check portals for claims that have not been answered within the expected time.",
    },
    {
      title: "Denial resolution",
      text: "Each denial is matched to a fix: correct and resend, send records, or appeal.",
    },
    {
      title: "Underpayment recovery",
      text: "We compare payments to your contracted rates and dispute any that fell short.",
    },
    {
      title: "Old balance cleanup",
      text: "We work through backlogs of aged claims that your team has not had time to touch.",
    },
    {
      title: "Patient balance outreach",
      text: "Polite reminders and payment options for what patients owe after insurance.",
    },
    {
      title: "Root cause notes",
      text: "A short list each month of the habits and errors that created the biggest delays.",
    },
  ],
  steps: [
    {
      title: "Count what is open",
      text: "We export your aging report and sort claims by age, payer and amount.",
    },
    {
      title: "Plan the work",
      text: "We pick the order that recovers the most money first, and agree on it with you.",
    },
    {
      title: "Work every claim",
      text: "Calls, appeals and corrected claims go out daily, with every action logged.",
    },
    {
      title: "Prevent the repeat",
      text: "We share what caused the delays, so your team can stop them at the source.",
    },
  ],
  stats: [
    { value: 25, suffix: "%", label: "Typical drop in days in A/R", isSample: true },
    { value: 90, suffix: "+", label: "Day-old claims reviewed individually", isSample: true },
    { value: 1, suffix: " list", label: "Of causes to fix each month", isSample: true },
  ],
  whoFor: [
    {
      title: "Practices with a growing backlog",
      text: "Old claims are piling up and nobody has time to work them.",
    },
    {
      title: "Offices after staff turnover",
      text: "Follow-up slipped during a transition and balances are aging.",
    },
    {
      title: "Practices switching billers",
      text: "You want to collect what the previous company left unfinished.",
    },
    {
      title: "Owners watching cash flow",
      text: "Collections feel slow, and you want a steady, trackable improvement.",
    },
  ],
  faqs: [
    {
      question: "What are A/R days?",
      answer:
        "It is the average number of days it takes to collect payment after a service. A lower number means cash reaches your account sooner.",
    },
    {
      question: "How old can the claims be?",
      answer:
        "That depends on each payer's filing deadline, often from several months to a year. We check the limits first so we focus where recovery is still possible.",
    },
    {
      question: "How do you charge for A/R cleanup?",
      answer:
        "Pricing is agreed up front, and is often tied to what we recover. We explain the structure clearly before we start.",
    },
    {
      question: "Will you contact my patients?",
      answer:
        "Only if you ask us to. Patient outreach is polite, follows your preferences and never includes sensitive details in unsecured messages.",
    },
    {
      question: "How soon will I see results?",
      answer:
        "Many practices see payments posting within the first few weeks, as the most recent and valuable claims are cleared first.",
    },
    {
      question: "Can you work claims from another billing system?",
      answer:
        "Yes. If you can export an aging report and give us access, we can work the claims where they are.",
    },
  ],
  related: ["revenue-cycle-management", "no-cost-billing-analysis", "oon-reimbursement-solutions"],
};
