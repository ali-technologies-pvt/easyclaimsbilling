export type Faq = { question: string; answer: string };

/** Homepage FAQ. Answers cover the most common objections from practice owners. */
export const homeFaqs: Faq[] = [
  {
    question: "How much does medical billing cost?",
    answer:
      "Pricing depends on your claim volume and the services you need. Many practices pay a small percentage of what we collect, so our success is tied to yours. Start with the free billing analysis and we will give you a clear quote with no surprises.",
  },
  {
    question: "How long does onboarding take?",
    answer:
      "Most practices are set up within a few weeks. We connect to your EHR, learn your payers and fee schedules, and review open claims before we take over. Your team only needs to answer a few questions along the way.",
  },
  {
    question: "Is my data safe with you?",
    answer:
      "Protecting patient and practice information is part of how we work. Access is limited to the people who need it, and our website forms never ask for patient details. We will walk you through our security practices and sign the agreements your practice requires.",
  },
  {
    question: "Can I keep my current EHR?",
    answer:
      "Yes. We work inside the EHR or practice management system you already use. There is nothing to replace and no new software for your staff to learn.",
  },
  {
    question: "What happens if I want to leave?",
    answer:
      "You own your data and your payer relationships. If you decide to leave, we hand over your records and open claims in an organized way so billing continues without a gap. We will explain the exact terms before you sign.",
  },
  {
    question: "How will I see results?",
    answer:
      "You get a clear monthly report that shows what was billed, what was paid, how long payments take and which claims are still open. We also schedule regular check-ins to talk through what the numbers mean.",
  },
  {
    question: "Who will I talk to?",
    answer:
      "You get a named billing expert for your practice. You can call or email that person directly, and they know your providers, payers and history, so you never start from zero.",
  },
  {
    question: "We already have a billing company. Can we still switch?",
    answer:
      "Yes, and it is more common than you might think. We plan the move around your current claims so nothing falls through, and we can start with a free analysis to show what a change could mean for your revenue.",
  },
];

/** FAQ for the /services listing page. Wording differs from the homepage and service pages. */
export const servicesFaqs: Faq[] = [
  {
    question: "Do I have to buy every service?",
    answer:
      "No. Pick only what your practice needs. Some clients hire us for one task, such as credentialing or A/R cleanup, and add more later once they see how we work.",
  },
  {
    question: "Which service should I start with?",
    answer:
      "If you are unsure, begin with the no cost billing analysis. It shows where money is leaking and points to the service that would help most.",
  },
  {
    question: "Can services be combined into one package?",
    answer:
      "Yes. Eligibility checks, coding, claims and follow-up fit together naturally, and bundling them means one team knows your whole picture.",
  },
  {
    question: "Do you serve practices of every size?",
    answer:
      "We work with solo providers, small groups and larger multi-location practices. The scope and price are shaped around your volume and your goals.",
  },
  {
    question: "Will my staff still be involved?",
    answer:
      "A little, and only where it helps. Your team keeps the patient relationship while we handle the billing work. You choose how closely you want to be involved.",
  },
];
