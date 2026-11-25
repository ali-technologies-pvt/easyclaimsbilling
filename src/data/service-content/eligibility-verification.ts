import type { ServiceContent } from "./types";

export const eligibilityVerification: ServiceContent = {
  slug: "eligibility-verification",
  seoTitle: "Insurance Eligibility Verification | Easyclaims Billing",
  seoDescription:
    "Confirm coverage and patient costs before every visit. Easyclaims Billing verifies insurance eligibility so you avoid denied claims and surprise bills.",
  heroIntro:
    "Many denials start before the patient walks in. We confirm coverage and benefits ahead of every visit, so you know what will be paid and what the patient owes.",
  heroImage: "aboutHero",
  overviewImage: "megaMenuFeatured",
  overviewHeading: "Know the coverage before the visit begins",
  overview: [
    "Eligibility verification is a simple question: is this patient's insurance active, and what does it cover? Insurance changes often. Plans end, employers switch carriers and deductibles reset.",
    "If you find out after the visit, the claim may be denied and the patient surprised by a bill. Both are avoidable with a quick check in advance.",
    "We verify each appointment a few days ahead, record the benefits in your system, and tell your front desk when something needs a conversation with the patient.",
  ],
  features: [
    {
      title: "Coverage status check",
      text: "We confirm the plan is active on the visit date and that the details match the patient's record.",
    },
    {
      title: "Benefit breakdown",
      text: "Copay, deductible, coinsurance and out-of-pocket maximums, written down clearly.",
    },
    {
      title: "Referral and approval flags",
      text: "We note when a plan needs a referral or prior approval for the planned service.",
    },
    {
      title: "In-network confirmation",
      text: "We check that your provider is in the patient's network, so there are no billing surprises.",
    },
    {
      title: "Secondary insurance",
      text: "We find and record other coverage so the right payer is billed first.",
    },
    {
      title: "Front desk alerts",
      text: "Quick notes for your team when a patient will owe more or coverage has lapsed.",
    },
  ],
  steps: [
    {
      title: "Get the schedule",
      text: "We pull the next few days of appointments from your system each morning.",
    },
    {
      title: "Check each plan",
      text: "We verify coverage through payer portals and, when needed, by phone.",
    },
    {
      title: "Update the record",
      text: "Benefits and flags are written into the patient's account, where your team can see them.",
    },
    {
      title: "Alert the front desk",
      text: "Anything unusual goes to your staff early, so they can call the patient before the visit.",
    },
  ],
  stats: [
    { value: 100, suffix: "%", label: "Scheduled visits checked in advance", isSample: true },
    { value: 3, suffix: " days", label: "Typical lead time before the visit", isSample: true },
    { value: 40, suffix: "%", label: "Fewer eligibility-related denials", isSample: true },
  ],
  whoFor: [
    {
      title: "Busy front desks",
      text: "Checking every plan by hand is slow, and mistakes slip through at the end of the day.",
    },
    {
      title: "Practices with many payers",
      text: "Each insurer has a different portal and different rules.",
    },
    {
      title: "Practices with coverage denials",
      text: "Claims keep bouncing for inactive or incorrect insurance.",
    },
    {
      title: "Providers who want upfront collections",
      text: "Knowing the copay and deductible helps you collect at the visit.",
    },
  ],
  faqs: [
    {
      question: "Why verify insurance if the patient has a card?",
      answer:
        "A card only shows that a plan existed at some point. It does not show whether coverage is active today or what the patient still owes toward the deductible.",
    },
    {
      question: "How far ahead do you verify?",
      answer:
        "Usually two to three days before the visit, with a quick recheck for same-day or walk-in appointments.",
    },
    {
      question: "What do you do when coverage has ended?",
      answer:
        "We alert your front desk right away, so they can ask the patient for updated information before the visit.",
    },
    {
      question: "Does this help collect copays?",
      answer:
        "Yes. When benefits are recorded in advance, your team can tell patients what to expect and collect at check-in.",
    },
    {
      question: "Can you verify mental health or dental benefits?",
      answer:
        "Yes. Some plans separate those benefits, so we check them on their own and record them clearly.",
    },
  ],
  related: ["prior-authorization", "medical-billing-and-coding", "provider-credentialing"],
};
