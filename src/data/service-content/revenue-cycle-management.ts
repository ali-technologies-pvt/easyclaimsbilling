import type { ServiceContent } from "./types";

export const revenueCycleManagement: ServiceContent = {
  slug: "revenue-cycle-management",
  seoTitle: "Revenue Cycle Management for US Practices | Easyclaims",
  seoDescription:
    "One team handles your whole revenue cycle, from patient registration to final payment. See how Easyclaims Billing keeps cash flowing and denials low.",
  heroIntro:
    "Revenue cycle management is everything between a patient booking a visit and your practice receiving the last dollar. We run that whole journey for you, so no step falls through the cracks.",
  heroImage: "aboutHero",
  overviewImage: "homeWhy",
  overviewHeading: "One team from the first call to the final payment",
  overview: [
    "Most practices split billing across several people or vendors. One person checks insurance, another sends claims, a third chases late payments. Things get lost between hands.",
    "We take the full cycle and keep it in one place. A named account lead knows your payers, your providers and your history, and watches every claim until it is paid or properly appealed.",
    "You get a simple monthly picture of what was billed, what was collected and what is still open, so you always know where the money stands.",
  ],
  features: [
    {
      title: "Patient registration checks",
      text: "We catch typos in names, dates of birth and policy numbers before they turn into rejected claims.",
    },
    {
      title: "Charge capture review",
      text: "We compare the visit notes with what was billed, so services your providers performed do not go unpaid.",
    },
    {
      title: "Claim submission",
      text: "Claims are scrubbed for errors and sent electronically to the right payer, usually within two days of the visit.",
    },
    {
      title: "Payment posting",
      text: "Every insurance and patient payment is matched to the right claim and balance, with no guesswork.",
    },
    {
      title: "Denial follow-up",
      text: "Each denial gets a reason, an owner and a next step, from a quick fix to a full appeal.",
    },
    {
      title: "Patient statements",
      text: "Clear, friendly statements and payment reminders that explain what is owed and why.",
    },
    {
      title: "Monthly reporting",
      text: "A short report with the numbers that matter: collections, days in A/R, denial rate and open balances.",
    },
  ],
  steps: [
    {
      title: "We learn your practice",
      text: "We review your payers, fee schedules and current workflow, then agree on who does what.",
    },
    {
      title: "We connect to your system",
      text: "We work inside your current EHR and practice management software, so your team keeps its tools.",
    },
    {
      title: "We run the cycle daily",
      text: "Claims, payments and denials are worked every business day, not in a monthly batch.",
    },
    {
      title: "We report and improve",
      text: "Each month we show the results, point out patterns, and fix the causes behind repeat problems.",
    },
  ],
  stats: [
    { value: 30, suffix: "%", label: "Fewer days waiting on payment", isSample: true },
    { value: 98, suffix: "%", label: "Claims accepted on first submission", isSample: true },
    { value: 2, suffix: " days", label: "Typical time to send a clean claim", isSample: true },
  ],
  whoFor: [
    {
      title: "Growing practices",
      text: "Your volume is climbing faster than your front office can handle.",
    },
    {
      title: "Owners tired of chasing money",
      text: "You want billing handled so you can focus on patients and the team.",
    },
    {
      title: "Practices with many payers",
      text: "Each insurer has its own rules, and you need someone who tracks all of them.",
    },
    {
      title: "Groups changing systems",
      text: "You are moving to a new EHR and need billing to stay steady during the switch.",
    },
  ],
  faqs: [
    {
      question: "What does revenue cycle management include?",
      answer:
        "It covers every step that touches money: checking insurance, capturing charges, sending claims, posting payments, working denials and billing patients. We can take the full cycle or just the parts you need help with.",
    },
    {
      question: "Do we have to change our EHR?",
      answer:
        "No. We work inside the system you already use. If you ever decide to switch, we help you keep billing steady through the move.",
    },
    {
      question: "How will I know how the practice is doing?",
      answer:
        "You receive a monthly report in plain language, and your account lead is available to walk you through it. Numbers like days in A/R and denial rate are explained, not just listed.",
    },
    {
      question: "Who will I talk to?",
      answer:
        "You get a named account lead who knows your practice. When you call or write, you reach a person who already understands your payers and your open claims.",
    },
    {
      question: "Can we start with just one part of the cycle?",
      answer:
        "Yes. Many practices begin with denial follow-up or A/R cleanup, see the results, and then hand over more. There is no pressure to take everything at once.",
    },
  ],
  related: ["medical-billing-and-coding", "ar-management", "healthcare-bi"],
};
