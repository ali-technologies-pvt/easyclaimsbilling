/**
 * PLACEHOLDER legal text. Written in plain language as a starting point only.
 * It must be reviewed and approved by a qualified lawyer before launch.
 */
export type LegalSection = { heading: string; body: string[] };
export type LegalDoc = {
  slug: "privacy-policy" | "terms" | "hipaa-notice";
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export const legalDocs: LegalDoc[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    description:
      "How Easyclaims Billing collects, uses and protects the information you share through this website.",
    updated: "2026-01-01",
    intro:
      "This policy explains what information we collect through this website, why we collect it and how we look after it. We keep it short and plain on purpose.",
    sections: [
      {
        heading: "What we collect",
        body: [
          "When you use a form on this site, we collect the details you type in: your name, email address, phone number, practice name, specialty and any message you choose to write. We also collect basic technical information, such as your browser type and the pages you visit, to keep the site working well.",
          "To see how the site is used, we record which pages are viewed during a visit, your approximate location (city and country), your device type and the website that sent you here. We do this without cookies and without storing your IP address. If your browser sends a Do Not Track or Global Privacy Control signal, we respect it and record nothing.",
          "Please do not send patient information through any form on this website. Our forms are not designed to receive it.",
        ],
      },
      {
        heading: "How we use it",
        body: [
          "We use your details to reply to your request, to share the information you asked for and to improve our website and services. If you subscribe to our newsletter, we use your email address to send it, and you can unsubscribe at any time.",
        ],
      },
      {
        heading: "Who we share it with",
        body: [
          "We do not sell your personal information. We share it only with service providers who help us run the website and send email, and only as needed for those tasks. We may also share information when the law requires it.",
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "We keep form submissions for as long as needed to answer your request and manage our relationship with you, and then delete or anonymize them.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "You can ask us to see, correct or delete the personal information we hold about you. Contact us using the details on our contact page and we will respond within a reasonable time.",
        ],
      },
      {
        heading: "Changes to this policy",
        body: [
          "We may update this policy from time to time. The date at the top of the page shows when it was last changed.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Service",
    description:
      "The terms that apply when you use the Easyclaims Billing website and request information about our services.",
    updated: "2026-01-01",
    intro:
      "By using this website, you agree to these terms. If you do not agree, please do not use the site.",
    sections: [
      {
        heading: "Using this website",
        body: [
          "This website gives general information about our billing services. You may use it for lawful purposes only. Please do not try to disrupt it, copy it in bulk or access areas you are not meant to reach.",
        ],
      },
      {
        heading: "No professional advice",
        body: [
          "The articles and guides on this site are for general information. They are not legal, financial, coding or medical advice, and they do not replace advice from a qualified professional who knows your situation.",
        ],
      },
      {
        heading: "Services are agreed separately",
        body: [
          "Information on this site is not an offer or a contract. Any billing services we provide are governed by a separate written agreement signed by both parties.",
        ],
      },
      {
        heading: "Our content",
        body: [
          "The text, design and images on this site belong to Easyclaims Billing or its licensors. You may view and share pages for personal or internal business use, but you may not republish them as your own.",
        ],
      },
      {
        heading: "Limits on our responsibility",
        body: [
          "We work hard to keep the site accurate and available, but we cannot promise that it will always be free of errors or interruptions. To the extent the law allows, we are not liable for losses that result from using the site.",
        ],
      },
      {
        heading: "Changes and contact",
        body: [
          "We may update these terms at any time. Continued use of the site means you accept the updated version. Questions are welcome through our contact page.",
        ],
      },
    ],
  },
  {
    slug: "hipaa-notice",
    title: "HIPAA Notice",
    description:
      "How Easyclaims Billing approaches protected health information, and why you should never send patient details through this website.",
    updated: "2026-01-01",
    intro:
      "Protecting patient information is central to medical billing. This notice explains how we handle it, and how you can help keep it safe.",
    sections: [
      {
        heading: "Do not send patient information through this website",
        body: [
          "The forms and email addresses on this website are for general business inquiries only. Please do not include patient names, dates of birth, diagnoses, insurance numbers or any other protected health information in them.",
        ],
      },
      {
        heading: "How we handle protected health information",
        body: [
          "When we work with a practice, we receive patient information only through the secure channels we agree with that practice. Before we handle any of it, we sign the agreements the law requires, including a business associate agreement.",
          "Access is limited to team members who need it to do their work, and we follow safeguards for administrative, technical and physical security.",
        ],
      },
      {
        heading: "If you send something by mistake",
        body: [
          "If you accidentally include patient information in a message to us, tell us as soon as you can through our contact page, without repeating the details. We will take steps to remove it.",
        ],
      },
      {
        heading: "Questions",
        body: [
          "If you have questions about how we handle protected health information, contact us and we will connect you with the right person.",
        ],
      },
    ],
  },
];

export const getLegalDoc = (slug: LegalDoc["slug"]) => legalDocs.find((d) => d.slug === slug)!;
