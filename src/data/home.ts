import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  ClipboardCheck,
  FileSearch,
  Handshake,
  LayoutDashboard,
  UserRound,
} from "lucide-react";

/** Sample numbers. Replace with the company's real results before launch. */
export type Stat = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  isSample: boolean;
};

export const heroStats: Stat[] = [
  { value: 98, suffix: "%", label: "Claims accepted on first submission", isSample: true },
  { value: 30, suffix: "%", label: "Fewer days waiting on payment", isSample: true },
  { value: 24, suffix: " hrs", label: "From visit to claim sent", isSample: true },
];

export const resultStats: Stat[] = [
  { value: 150, suffix: "+", label: "Practices supported", isSample: true },
  { value: 55, label: "Medical specialties covered", isSample: false },
  { value: 12, label: "Billing and growth services", isSample: false },
  { value: 98, suffix: "%", label: "Claims accepted on first submission", isSample: true },
];

export type Benefit = { title: string; text: string; icon: LucideIcon };

export const whyUs: { heading: string; description: string; benefits: Benefit[] } = {
  heading: "A billing team that feels like part of your practice",
  description:
    "Most practices do not need more software. They need people who care about every claim. Here is how we work.",
  benefits: [
    {
      title: "One expert who knows your name",
      text: "You get a named billing contact who learns your practice and answers your calls.",
      icon: UserRound,
    },
    {
      title: "Works inside your current EHR",
      text: "Keep the tools your team already uses. We adapt to you, not the other way around.",
      icon: LayoutDashboard,
    },
    {
      title: "Denials get chased, not ignored",
      text: "Every rejected or underpaid claim is reviewed, fixed and sent again until it is resolved.",
      icon: FileSearch,
    },
    {
      title: "Reports you can read",
      text: "A clear monthly summary shows what was billed, what was paid and what is still open.",
      icon: BarChart3,
    },
  ],
};

export type ProcessStep = { title: string; text: string; icon: LucideIcon };

export const process: { heading: string; description: string; steps: ProcessStep[] } = {
  heading: "Getting started is simple",
  description: "Four steps, and most of the work is ours.",
  steps: [
    {
      title: "Free billing analysis",
      text: "Share a few numbers and we show you where claims are slipping through. No cost, no obligation.",
      icon: ClipboardCheck,
    },
    {
      title: "Easy onboarding",
      text: "We connect to your EHR, learn your payers and set up a plan that fits how you work.",
      icon: Handshake,
    },
    {
      title: "We bill and follow up",
      text: "Claims go out clean, denials are fixed and unpaid balances are chased until they close.",
      icon: FileSearch,
    },
    {
      title: "You see the results",
      text: "Monthly reports and regular check-ins keep you in the picture, with no surprises.",
      icon: BarChart3,
    },
  ],
};

export const comparison: {
  heading: string;
  description: string;
  rows: { topic: string; inHouse: string; us: string }[];
} = {
  heading: "In-house billing or Easyclaims: what actually changes",
  description:
    "Hiring, training and covering a billing desk is a big job for a small practice. Here is how the two options compare day to day.",
  rows: [
    {
      topic: "Cost",
      inHouse: "Salaries, benefits, software and training",
      us: "One clear monthly fee tied to what you collect",
    },
    {
      topic: "Coverage",
      inHouse: "Billing stops when someone is sick or leaves",
      us: "A team that covers every day, including busy weeks",
    },
    {
      topic: "Coding know-how",
      inHouse: "One or two people keeping up with every change",
      us: "Certified coders who work with your specialty daily",
    },
    {
      topic: "Denials",
      inHouse: "Worked when there is time",
      us: "Reviewed, corrected and resent within 24 hours",
    },
    {
      topic: "Reporting",
      inHouse: "Spreadsheets pulled together by hand",
      us: "A plain monthly summary of billed, paid and open claims",
    },
    {
      topic: "Your time",
      inHouse: "Front desk juggles billing and patients",
      us: "Your team stays focused on patient care",
    },
  ],
};

export const keyBenefits: { title: string; text: string }[] = [
  {
    title: "More of every visit gets paid",
    text: "Clean claims and careful follow-up mean fewer write-offs and less money left on the table.",
  },
  {
    title: "Faster payments",
    text: "Claims go out within 24 hours of the visit, so cash reaches your account sooner.",
  },
  {
    title: "Lower overhead",
    text: "No extra hires, billing software licenses or training days to pay for.",
  },
  {
    title: "Fewer errors",
    text: "Every claim is checked for codes, modifiers and payer rules before it is sent.",
  },
  {
    title: "Rules kept up to date",
    text: "We track payer and coding changes so you do not have to read the bulletins.",
  },
  {
    title: "Room to grow",
    text: "Add providers or locations and the billing keeps pace without a new hiring round.",
  },
];

/** Second row of number tiles. Sample figures, replace with real results before launch. */
export const moreStats: Stat[] = [
  { value: 24, suffix: " hrs", label: "From visit to claim sent", isSample: true },
  { value: 30, suffix: "%", label: "Fewer days waiting on payment", isSample: true },
  { value: 24, suffix: " hrs", label: "To answer a client message", isSample: true },
  { value: 99, suffix: "%", label: "Of clients stay with us year after year", isSample: true },
];

export const fullService: { heading: string; text: string[]; items: string[] } = {
  heading: "One billing partner from the first visit to the final payment",
  text: [
    "Running a practice means a hundred small decisions a day. Billing should not be one of them. We take the whole revenue cycle off your hands and keep you informed along the way.",
    "You keep your EHR, your payers and your way of working. We add a careful team that checks every claim and follows up until it is paid.",
  ],
  items: [
    "Eligibility and benefit checks",
    "Coding review by certified coders",
    "Claim scrubbing and submission",
    "Payment posting and reconciliation",
    "Denial and appeal management",
    "Patient statements and balance follow-up",
  ],
};

export const platform: { heading: string; text: string; items: string[]; tools: string[] } = {
  heading: "Everything in one place, working with the tools you already have",
  text: "You should not need five logins to know where your money is. We bring your billing work together and report on it in plain language.",
  items: [
    "Real-time claim status",
    "Denial tracking by payer",
    "Payment and deposit reconciliation",
    "Aging reports by insurer and patient",
    "Provider and location reports",
    "Secure messaging with your billing contact",
    "Credentialing and enrollment tracking",
    "Weekly review call with your team",
  ],
  tools: [
    "Practice management",
    "EHR and EMR",
    "Clearinghouses",
    "Patient portals",
    "E-prescribing",
    "Eligibility tools",
    "ERA and EFT posting",
    "Reporting dashboards",
  ],
};
