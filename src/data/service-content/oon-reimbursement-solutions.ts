import type { ServiceContent } from "./types";

export const oonReimbursementSolutions: ServiceContent = {
  slug: "oon-reimbursement-solutions",
  seoTitle: "Out-of-Network Reimbursement Solutions | Easyclaims",
  seoDescription:
    "Recover fair payment for out-of-network care. We handle OON claims, negotiation and appeals, including No Surprises Act disputes, for US providers.",
  heroIntro:
    "Out-of-network care often gets paid at a fraction of its value. We help you file stronger claims, negotiate and appeal, so you receive fair payment for the work you did.",
  heroImage: "homeCta",
  overviewImage: "aboutHero",
  overviewHeading: "Fair payment for care outside the network",
  overview: [
    "When a provider is not in a patient's insurance network, the insurer often pays less, delays payment or denies the claim. The patient may then receive a bill they did not expect.",
    "We prepare claims with the evidence that supports a higher payment: your usual charges, typical rates in your area and the clinical need for the care.",
    "When the first payment is too low, we negotiate directly and, where it applies, use the dispute processes created by federal and state laws for out-of-network billing.",
  ],
  features: [
    {
      title: "Out-of-network benefit checks",
      text: "We find out what the patient's plan pays for out-of-network care before treatment.",
    },
    {
      title: "Claim preparation",
      text: "Claims are built with the documents that make payers more likely to pay a fair amount.",
    },
    {
      title: "Rate benchmarking",
      text: "We compare your charges with typical rates in your region to support your request.",
    },
    {
      title: "Payer negotiation",
      text: "We contact payers to discuss underpaid claims and seek a better settlement.",
    },
    {
      title: "Formal appeals",
      text: "When talking is not enough, we file written appeals with clinical and financial support.",
    },
    {
      title: "Dispute resolution support",
      text: "Where the law allows, we help you use the federal independent dispute process.",
    },
    {
      title: "Patient communication",
      text: "Clear, kind explanations for patients who are worried about out-of-network costs.",
    },
  ],
  steps: [
    {
      title: "Review the claims",
      text: "We look at your out-of-network claims and find the ones paid below a fair level.",
    },
    {
      title: "Build the case",
      text: "We gather rate data, records and policy language to support each request.",
    },
    {
      title: "Negotiate or appeal",
      text: "We contact the payer, file appeals and use formal dispute steps where they apply.",
    },
    {
      title: "Collect and learn",
      text: "We post the recovered payment and share what worked, so future claims start stronger.",
    },
  ],
  stats: [
    {
      value: 2,
      suffix: "x",
      label: "Typical lift on successfully appealed claims",
      isSample: true,
    },
    { value: 1, suffix: " file", label: "Per claim, with all supporting evidence", isSample: true },
    { value: 100, suffix: "%", label: "Deadlines tracked for every dispute", isSample: true },
  ],
  whoFor: [
    {
      title: "Out-of-network practices",
      text: "You choose not to join networks, and you need reliable reimbursement.",
    },
    {
      title: "Specialists with high charges",
      text: "Surgery, anesthesia and imaging claims are often paid below their value.",
    },
    {
      title: "Providers leaving a network",
      text: "You are changing your network status and want a plan for payments.",
    },
    {
      title: "Practices with underpaid claims",
      text: "Payers keep paying less than expected, with little explanation.",
    },
  ],
  faqs: [
    {
      question: "What is out-of-network billing?",
      answer:
        "It is billing an insurer when your practice has no contract with that plan. Payment is usually set by the patient's out-of-network benefits rather than an agreed fee schedule.",
    },
    {
      question: "Can you get my claims paid at a higher amount?",
      answer:
        "We cannot promise a specific result, because every payer and plan is different. We do build the strongest case we can, and we keep you informed at each step.",
    },
    {
      question: "What is the No Surprises Act?",
      answer:
        "It is a federal law that limits unexpected out-of-network bills in certain situations and sets up a dispute process for payment. We explain where it applies to your claims.",
    },
    {
      question: "Will this affect my patients?",
      answer:
        "We handle conversations with care and aim to protect your patients from confusion. Your preferences guide how we speak with them.",
    },
    {
      question: "Do you charge for this service?",
      answer:
        "Fees are agreed in advance and are commonly based on a share of the additional amount recovered. We explain the details before you commit.",
    },
  ],
  related: ["ar-management", "provider-credentialing", "revenue-cycle-management"],
};
