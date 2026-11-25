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
