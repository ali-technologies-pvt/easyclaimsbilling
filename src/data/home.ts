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
  { value: 48, suffix: " hrs", label: "From visit to claim sent", isSample: true },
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
