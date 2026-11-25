import type { ServiceContent } from "./types";

export const mipsReportingServices: ServiceContent = {
  slug: "mips-reporting-services",
  seoTitle: "MIPS Reporting Services for Medicare Providers | Easyclaims",
  seoDescription:
    "Meet MIPS requirements without the stress. Easyclaims Billing tracks measures, submits your data and helps you avoid Medicare payment penalties.",
  heroIntro:
    "Medicare's quality program can raise or lower your payments each year. We track the measures, submit your data on time, and help you protect your reimbursement.",
  heroImage: "aboutTeam",
  overviewImage: "homeWhy",
  overviewHeading: "Stay on top of MIPS without losing your weekends",
  overview: [
    "MIPS, the Merit-based Incentive Payment System, is a Medicare program that scores providers on quality, cost, improvement activities and technology use. The score affects future Medicare payments.",
    "The rules change every year and the deadlines are strict. Many practices only realize something is missing after it is too late to fix.",
    "We check which measures fit your specialty, track your performance during the year and file your submission. You hear from us early if a measure is off track.",
  ],
  features: [
    {
      title: "Eligibility check",
      text: "We confirm whether each provider must report under MIPS for the current year.",
    },
    {
      title: "Measure selection",
      text: "We pick quality measures that suit your specialty and your patients, and that you can realistically meet.",
    },
    {
      title: "Ongoing tracking",
      text: "We watch performance through the year, so there are no surprises at the end.",
    },
    {
      title: "Improvement activities",
      text: "We help you choose and document activities that count toward your score.",
    },
    {
      title: "Promoting interoperability",
      text: "We support the technology and security requirements tied to your EHR.",
    },
    {
      title: "Data submission",
      text: "We prepare and file your data with the program before the deadline.",
    },
    {
      title: "Score review",
      text: "When the results come back, we explain your score and plan the next year.",
    },
  ],
  steps: [
    {
      title: "Check your status",
      text: "We review who needs to report and which reporting option fits each provider.",
    },
    {
      title: "Choose your measures",
      text: "Together we pick the measures and activities that give you the best chance of a strong score.",
    },
    {
      title: "Track through the year",
      text: "We review progress regularly and tell you early if a measure needs attention.",
    },
    {
      title: "Submit and review",
      text: "We file your data on time and explain the final score in plain language.",
    },
  ],
  stats: [
    { value: 4, suffix: " checks", label: "During the year, not only at deadline", isSample: true },
    { value: 100, suffix: "%", label: "Providers confirmed for eligibility", isSample: true },
    { value: 1, suffix: " plan", label: "For the next reporting year", isSample: true },
  ],
  whoFor: [
    {
      title: "Medicare providers",
      text: "You bill Medicare Part B and need to meet program requirements.",
    },
    {
      title: "Practices with small teams",
      text: "Nobody on staff has the time to track measures during the year.",
    },
    {
      title: "Groups with penalties last year",
      text: "You want a plan to improve your score and protect future payments.",
    },
    {
      title: "Specialists with unusual measures",
      text: "Your specialty has few obvious measures and needs careful selection.",
    },
  ],
  faqs: [
    {
      question: "Who has to report MIPS?",
      answer:
        "Eligible clinicians who bill Medicare Part B above certain thresholds. The thresholds and rules can change each year, so we confirm your status annually.",
    },
    {
      question: "What happens if I do not report?",
      answer:
        "Providers who are required to report but do not may receive a negative payment adjustment on future Medicare payments. Reporting protects your income.",
    },
    {
      question: "Do you need access to my EHR?",
      answer:
        "Often, yes, to pull the data that supports your measures. We work with the access level your practice is comfortable with.",
    },
    {
      question: "When is the submission deadline?",
      answer:
        "Data is generally submitted in the first quarter after the performance year ends. We track the exact date set by the program each year.",
    },
    {
      question: "Can you help with a hardship exception?",
      answer:
        "Yes. In some situations providers can apply for an exception. We help you see if you qualify and prepare the application.",
    },
    {
      question: "Do you work with groups and solo providers?",
      answer:
        "Yes. We support individual clinicians, groups and virtual groups, and choose the reporting option that suits you.",
    },
  ],
  related: ["healthcare-bi", "revenue-cycle-management", "medical-billing-and-coding"],
};
