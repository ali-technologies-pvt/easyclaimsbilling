import type { ServiceContent } from "./types";

export const priorAuthorization: ServiceContent = {
  slug: "prior-authorization",
  seoTitle: "Prior Authorization Services for Medical Practices",
  seoDescription:
    "We handle prior authorization requests, follow-ups and appeals so your patients get care without delays and your claims are not denied for missing approval.",
  heroIntro:
    "Waiting on an insurer's approval should not hold up a patient's care. We manage prior authorizations from request to answer, so your team can get back to patients.",
  heroImage: "aboutTeam",
  overviewImage: "blogDefault",
  overviewHeading: "Approvals handled, so care is never delayed",
  overview: [
    "A prior authorization is permission from the insurer before a service, test or medicine is provided. Without it, the claim can be denied, even when the care was needed.",
    "The process often means long phone holds, faxed forms and portal logins that differ for every payer. It takes hours your staff do not have.",
    "We gather the clinical details, submit the request in the format each payer wants, and chase the answer. If a request is denied, we help prepare the appeal.",
  ],
  features: [
    {
      title: "Requirement lookup",
      text: "We check whether a service needs approval under the patient's plan before it is scheduled.",
    },
    {
      title: "Request preparation",
      text: "We collect the notes, codes and supporting documents each payer asks for.",
    },
    {
      title: "Portal and phone submission",
      text: "We submit through the payer's portal, fax or phone line, whichever is fastest for that plan.",
    },
    {
      title: "Status tracking",
      text: "Every request is logged with a reference number and checked until a decision arrives.",
    },
    {
      title: "Urgent case handling",
      text: "Time-sensitive requests are flagged and pushed to the front of the line.",
    },
    {
      title: "Denial appeals",
      text: "If a request is denied, we prepare a clear appeal with the clinical reasons behind it.",
    },
    {
      title: "Approval records",
      text: "Authorization numbers and dates are saved against the visit, so claims match the approval.",
    },
  ],
  steps: [
    {
      title: "Check what is needed",
      text: "Before the visit or procedure is booked, we confirm whether an authorization is required.",
    },
    {
      title: "Build the request",
      text: "We gather the clinical notes and forms, and ask your provider for anything missing.",
    },
    {
      title: "Submit and follow up",
      text: "We send it the right way and follow up until the payer gives a decision.",
    },
    {
      title: "Record and appeal",
      text: "We save the approval to the patient record, or start an appeal if it was denied.",
    },
  ],
  stats: [
    { value: 70, suffix: "%", label: "Less staff time on payer phone calls", isSample: true },
    { value: 1, suffix: " day", label: "Typical time to submit a request", isSample: true },
    { value: 0, label: "Claims sent without a required approval", isSample: true },
  ],
  whoFor: [
    {
      title: "Imaging and surgical practices",
      text: "Many of your services need approval before they are scheduled.",
    },
    {
      title: "Specialists with costly treatments",
      text: "Infusions, therapies and devices often need clear clinical justification.",
    },
    {
      title: "Small front office teams",
      text: "Authorization calls take hours that your staff would rather spend with patients.",
    },
    {
      title: "Practices with frequent denials",
      text: "Missing approvals keep turning into denied claims and write-offs.",
    },
  ],
  faqs: [
    {
      question: "What is a prior authorization?",
      answer:
        "It is advance approval from a patient's insurer for a specific service, test or medicine. The insurer decides whether it is medically necessary under the plan.",
    },
    {
      question: "How long does an authorization usually take?",
      answer:
        "Standard requests can take a few days, while urgent ones are faster. Each payer sets its own timeline, so we track the deadline for every request.",
    },
    {
      question: "What if the request is denied?",
      answer:
        "We review the reason, gather stronger clinical support and file an appeal. Your provider only needs to confirm the clinical details.",
    },
    {
      question: "Do you need access to our EHR?",
      answer:
        "We work with whatever access your practice is comfortable with. It is usually limited to the notes and details needed for authorizations.",
    },
    {
      question: "Can you check requirements before we schedule?",
      answer:
        "Yes. A quick check at scheduling time prevents the most common problem: a service performed without a required approval.",
    },
  ],
  related: ["eligibility-verification", "medical-billing-and-coding", "ar-management"],
};
