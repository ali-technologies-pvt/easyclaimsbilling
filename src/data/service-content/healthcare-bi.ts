import type { ServiceContent } from "./types";

export const healthcareBi: ServiceContent = {
  slug: "healthcare-bi",
  seoTitle: "Healthcare Business Intelligence Reporting | Easyclaims",
  seoDescription:
    "Turn billing data into clear dashboards and simple reports. Easyclaims Billing helps practice owners see collections, denials and trends at a glance.",
  heroIntro:
    "Your billing system holds the answers to most business questions, but they are buried in reports. We turn that data into clear pictures you can act on.",
  heroImage: "aboutTeam",
  overviewImage: "blogDefault",
  overviewHeading: "See your practice's numbers without digging for them",
  overview: [
    "Business intelligence, or BI, simply means using data to make better decisions. For a practice, that could be spotting which payer pays slowest or which service earns the most.",
    "We pull data from your billing and practice management systems, clean it up, and build dashboards that update on a schedule. No spreadsheets to merge by hand.",
    "Each dashboard comes with a short walkthrough in plain language, so you and your managers know what to look at and what to do next.",
  ],
  features: [
    {
      title: "Collections dashboard",
      text: "Charges, payments and adjustments by month, provider and location in one view.",
    },
    {
      title: "Denial analysis",
      text: "Denials grouped by reason, payer and provider, so patterns are easy to spot.",
    },
    {
      title: "Payer performance",
      text: "How fast and how fully each insurer pays, compared with your contract rates.",
    },
    {
      title: "Provider productivity",
      text: "Visits, charges and collections per provider, shown fairly and clearly.",
    },
    {
      title: "Service line profit",
      text: "Which services bring in the most, and which take more effort than they return.",
    },
    {
      title: "Forecasts and goals",
      text: "Simple projections based on your history, with targets your team can follow.",
    },
    {
      title: "Scheduled summaries",
      text: "A short report in your inbox each week or month, so you never need to ask for one.",
    },
  ],
  steps: [
    {
      title: "Agree on the questions",
      text: "We start with what you want to know, not with what the software can show.",
    },
    {
      title: "Connect and clean data",
      text: "We link your systems, fix gaps and make the numbers match what you expect.",
    },
    {
      title: "Build your dashboards",
      text: "We design a small set of views that answer your questions and nothing more.",
    },
    {
      title: "Train and refine",
      text: "We walk your team through each view and adjust it as your needs change.",
    },
  ],
  stats: [
    { value: 1, suffix: " view", label: "For your most important numbers", isSample: true },
    { value: 10, suffix: " mins", label: "To review the weekly summary", isSample: true },
    { value: 0, label: "Spreadsheets to merge by hand", isSample: true },
  ],
  whoFor: [
    {
      title: "Practice owners",
      text: "You want a clear picture of the business without learning a data tool.",
    },
    {
      title: "Multi-location groups",
      text: "You need to compare locations and providers fairly in one place.",
    },
    {
      title: "Practice managers",
      text: "You spend hours each month assembling reports for leadership.",
    },
    {
      title: "Practices planning growth",
      text: "You are deciding on a new provider, service or site and want facts to guide you.",
    },
  ],
  faqs: [
    {
      question: "What data do you need?",
      answer:
        "Usually standard billing and scheduling exports, without patient names. We tell you exactly what to send and help you set up a regular, secure feed.",
    },
    {
      question: "Do dashboards include patient details?",
      answer:
        "No. Our dashboards show totals and trends by provider, payer, service and date, not individual patient records.",
    },
    {
      question: "Do I need special software?",
      answer: "No. Dashboards open in a web browser and also come as a short summary by email.",
    },
    {
      question: "Can you work with my existing reports?",
      answer:
        "Yes. If you already track a few numbers in a spreadsheet, we can build from there and automate the work.",
    },
    {
      question: "How often does the data update?",
      answer:
        "It depends on your systems. Most practices choose a daily or weekly refresh, which is plenty for day-to-day decisions.",
    },
  ],
  related: ["revenue-cycle-management", "no-cost-billing-analysis", "mips-reporting-services"],
};
