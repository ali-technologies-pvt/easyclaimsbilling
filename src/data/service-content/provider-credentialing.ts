import type { ServiceContent } from "./types";

export const providerCredentialing: ServiceContent = {
  slug: "provider-credentialing",
  seoTitle: "Provider Credentialing and Payer Enrollment | Easyclaims",
  seoDescription:
    "We handle provider credentialing and payer enrollment from application to approval, so your providers start seeing insured patients without long delays.",
  heroIntro:
    "A new provider cannot bill an insurer until that insurer approves them. We manage the paperwork and the follow-up, so approval comes sooner and nobody loses income waiting.",
  heroImage: "aboutTeam",
  overviewImage: "homeWhy",
  overviewHeading: "Get providers approved without the paperwork stress",
  overview: [
    "Credentialing is how an insurance company checks a provider's license, training and history before allowing them into its network. Enrollment is the step that sets up billing under that contract.",
    "Each payer has its own forms, portals and waiting times. Missing one signature can restart the clock, and weeks of delay mean weeks of unpaid visits.",
    "We gather your documents once, fill out each application, and follow up with every payer on a schedule. You get status updates in plain language, not silence.",
  ],
  features: [
    {
      title: "Document collection",
      text: "We build a checklist of licenses, certificates and work history, and keep it organized and current.",
    },
    {
      title: "CAQH profile care",
      text: "We set up and maintain your CAQH profile, which most payers use as their main source of truth.",
    },
    {
      title: "Payer applications",
      text: "We complete and submit applications for commercial plans, Medicare and Medicaid.",
    },
    {
      title: "Status follow-up",
      text: "We contact each payer regularly and push applications forward instead of waiting for replies.",
    },
    {
      title: "Contract review",
      text: "We check rates and terms in new contracts and point out anything that looks unusual.",
    },
    {
      title: "Re-credentialing alerts",
      text: "We track renewal dates, so no provider drops out of a network by accident.",
    },
    {
      title: "Group and location updates",
      text: "We handle changes when a provider moves, joins a group or opens a new office.",
    },
  ],
  steps: [
    {
      title: "Kickoff and checklist",
      text: "We list the payers you want, collect your documents and spot gaps early.",
    },
    {
      title: "Applications go out",
      text: "We submit each application and log the date, the contact and the expected timeline.",
    },
    {
      title: "We follow up",
      text: "Regular calls and portal checks keep every application moving until it is approved.",
    },
    {
      title: "Approval and setup",
      text: "Once approved, we confirm the effective date and load the provider into your billing system.",
    },
  ],
  stats: [
    { value: 60, suffix: "%", label: "Less staff time spent on enrollment", isSample: true },
    { value: 1, suffix: " place", label: "Where every application is tracked", isSample: true },
    { value: 100, suffix: "%", label: "Renewals tracked ahead of due dates", isSample: true },
  ],
  whoFor: [
    {
      title: "New practices",
      text: "You are opening and need your providers in-network before the first patient arrives.",
    },
    {
      title: "Groups adding providers",
      text: "Each new hire needs approvals, and your office manager is already stretched.",
    },
    {
      title: "Providers changing locations",
      text: "Moves and new addresses must be updated with every payer you work with.",
    },
    {
      title: "Practices with lapsed enrollments",
      text: "A missed renewal cost you payments, and you want a tracker that prevents it.",
    },
  ],
  faqs: [
    {
      question: "How long does credentialing take?",
      answer:
        "It varies by payer, often from a few weeks to a few months. Starting early and keeping documents complete is the best way to shorten the wait.",
    },
    {
      question: "What is the difference between credentialing and enrollment?",
      answer:
        "Credentialing verifies the provider's background. Enrollment sets up the provider to bill under the payer's contract. Both need to be finished before you can be paid.",
    },
    {
      question: "What documents do you need?",
      answer:
        "Typically a license, DEA and board certificates, malpractice insurance, work history and a few identifiers. We give you an exact checklist at the start.",
    },
    {
      question: "Can you help with Medicare and Medicaid?",
      answer:
        "Yes. We prepare and submit those applications along with commercial plans, and track each one separately.",
    },
    {
      question: "Do you handle renewals?",
      answer:
        "We track renewal and re-attestation dates, and start the process well before the deadline.",
    },
    {
      question: "Can providers see where things stand?",
      answer:
        "Yes. You get a simple status list showing every payer, what was sent, and what we are waiting for.",
    },
  ],
  related: ["eligibility-verification", "revenue-cycle-management", "oon-reimbursement-solutions"],
};
