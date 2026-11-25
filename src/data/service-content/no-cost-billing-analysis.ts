import type { ServiceContent } from "./types";

export const noCostBillingAnalysis: ServiceContent = {
  slug: "no-cost-billing-analysis",
  seoTitle: "Free Medical Billing Analysis for Practices | Easyclaims",
  seoDescription:
    "Find out where your practice is losing revenue with a free billing analysis from Easyclaims Billing. No obligation, plain-language findings, clear next steps.",
  heroIntro:
    "Not sure how healthy your billing really is? Let us look. We review your claims and payments for free and show you what is slipping away.",
  heroImage: "homeCta",
  overviewImage: "aboutTeam",
  overviewHeading: "A free look under the hood, with no strings attached",
  overview: [
    "Many practices lose money quietly. A few underpaid claims here, some old balances there, a denial pattern nobody has time to study. Together, it adds up.",
    "In the analysis, we review a sample of your recent claims and payments, compare them with what payers should have paid, and list the gaps we find.",
    "You get a short, honest report. If we can help, we will say how. If you would rather fix things yourself, the report is still yours to keep.",
  ],
  features: [
    {
      title: "Claims sample review",
      text: "We check a recent set of claims for coding errors, missing charges and avoidable rejections.",
    },
    {
      title: "Denial pattern check",
      text: "We group your denials by reason, so you can see which problems repeat and which payers cause them.",
    },
    {
      title: "Underpayment scan",
      text: "We compare payments to your contracted rates and flag claims that were paid too little.",
    },
    {
      title: "Aging balance review",
      text: "We look at unpaid claims by age, to show how much money is at risk of never being collected.",
    },
    {
      title: "Workflow notes",
      text: "We point out small process changes in your office that would prevent common errors.",
    },
    {
      title: "Plain-language report",
      text: "Clear findings with estimated impact and a short list of priorities, no jargon.",
    },
  ],
  steps: [
    {
      title: "Share a few reports",
      text: "You send a claims and payments report from your system. Please remove patient names and details first.",
    },
    {
      title: "We analyze",
      text: "Our team reviews the data, looking for errors, underpayments and trends over time.",
    },
    {
      title: "We walk you through it",
      text: "A short call to explain what we found, answer questions and agree on priorities.",
    },
    {
      title: "You decide",
      text: "Use the report on your own, or ask us to help fix what it found. Both are fine.",
    },
  ],
  stats: [
    { value: 0, prefix: "$", label: "Cost to you for the analysis", isSample: false },
    { value: 5, suffix: " days", label: "Typical turnaround for your report", isSample: true },
    { value: 1, suffix: " call", label: "To walk through every finding", isSample: true },
  ],
  whoFor: [
    {
      title: "Practices that suspect leaks",
      text: "Collections feel lower than they should, but you cannot say why.",
    },
    {
      title: "Owners comparing billing options",
      text: "You want proof of value before you change anything.",
    },
    {
      title: "Practices with growing A/R",
      text: "Unpaid balances are piling up and nobody has the time to clear them.",
    },
    {
      title: "Teams preparing for growth",
      text: "You are adding providers or locations and want a clean baseline first.",
    },
  ],
  faqs: [
    {
      question: "Is the analysis really free?",
      answer:
        "Yes. There is no fee and no commitment. We do it because the report shows what we can do better than any sales pitch.",
    },
    {
      question: "What do you need from me?",
      answer:
        "A few standard reports from your billing system, such as a claims list and a payment summary. We tell you exactly which ones and how to export them.",
    },
    {
      question: "Do I send patient information?",
      answer:
        "Please remove patient names and identifying details before you send anything. Our website forms never ask for patient information, and we will explain any other secure steps.",
    },
    {
      question: "How long does it take?",
      answer:
        "Most reports are ready within about a week of receiving your data. Larger practices may need a little longer.",
    },
    {
      question: "What if I do not want to switch billing companies?",
      answer:
        "That is perfectly fine. The report belongs to you, and you can use it to coach your own team or talk to your current biller.",
    },
  ],
  related: ["revenue-cycle-management", "ar-management", "healthcare-bi"],
};
