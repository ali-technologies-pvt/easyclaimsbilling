import type { ImageEntry } from "@/data/images";
import { pageImage } from "@/data/page-images";

/**
 * Blog articles. Written for practice owners in plain language.
 * Set `isSample` to false once the owner has reviewed an article.
 */
export type BlogSection = { heading: string; body: string[]; list?: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  /** ISO date, for example 2026-03-12. */
  date: string;
  readingMinutes: number;
  image: ImageEntry;
  excerpt: string;
  intro: string;
  sections: BlogSection[];
  isSample: boolean;
};

export const blogCategories = ["Denials", "Credentialing", "Revenue", "Eligibility"] as const;

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-reduce-claim-denials",
    title: "How to reduce claim denials in your practice",
    description:
      "Most denials come from a handful of fixable mistakes. Learn the common causes and the daily habits that keep your claims paid on the first try.",
    category: "Denials",
    date: "2026-02-10",
    readingMinutes: 5,
    image: pageImage("/blog/how-to-reduce-claim-denials"),
    excerpt:
      "Most denials come from a handful of fixable mistakes. Here are the causes to look for first and the habits that prevent them.",
    intro:
      "A denied claim is not the end of the road, but every one of them costs your practice time and money. The good news is that most denials follow patterns. Once you know where yours come from, you can stop many of them before the claim is ever sent.",
    sections: [
      {
        heading: "Start by finding your top denial reasons",
        body: [
          "You cannot fix what you cannot see. Pull a report of denied claims from the last three months and group them by reason code. In most practices, three or four reasons account for the majority of the denied dollars.",
          "Write those reasons down in plain words, next to the payer and the provider involved. A pattern such as one payer denying one procedure code is far easier to solve than a vague feeling that denials are too high.",
        ],
      },
      {
        heading: "The usual suspects",
        body: [
          "Across specialties, the same small mistakes show up again and again. They are boring, which is exactly why they get missed.",
        ],
        list: [
          "Registration errors, such as a misspelled name, a wrong date of birth or an old policy number",
          "Coverage that ended or changed before the visit",
          "Missing or expired prior authorization",
          "Codes that do not match the documentation, or missing modifiers",
          "Claims sent after the payer's filing deadline",
          "Duplicate submissions of the same service",
        ],
      },
      {
        heading: "Fix the front desk before you fix the claim",
        body: [
          "A surprising number of denials are born at check-in. Ask patients to confirm their insurance card and personal details at every visit, not just the first one. Scan the card each time, because plans change more often than people expect.",
          "Verify coverage before the appointment, not after it. A short eligibility check on the day before takes a minute and tells you whether the plan is active, what the copay is and whether the service needs approval.",
        ],
      },
      {
        heading: "Scrub claims before they go out",
        body: [
          "A claim scrubber, or a careful human review, catches errors that payers would otherwise reject. Look at diagnosis and procedure pairings, modifiers, place of service and provider identifiers. Matching the note to the code is the most valuable check of all, and the one that software handles least well.",
        ],
      },
      {
        heading: "Work every denial, and work it fast",
        body: [
          "When a denial does come back, treat it as a to-do item with a deadline. Read the reason, correct the claim or gather the missing record, and resubmit or appeal before the window closes. Keep a simple log of what was wrong and what fixed it.",
          "Over a few months, that log becomes your training guide. Share the top three lessons with your front desk and clinical staff at your next team meeting, and watch the same mistakes fade away.",
        ],
      },
      {
        heading: "A realistic goal",
        body: [
          "No practice reaches zero denials, and chasing perfection is not the point. A steady drop in your denial rate, along with faster resubmission of the ones that remain, will do more for your cash flow than almost any other change you can make this quarter.",
        ],
      },
      {
        heading: "Build a simple weekly denial review",
        body: [
          "Set aside thirty minutes each week for one short meeting. Bring the list of new denials, the reason for each and who is fixing it. Decide on the spot who owns each item and when it will be done. The meeting works because it is small, regular and focused on action rather than blame.",
          "Add one standing question: what could we have caught earlier? Sometimes the answer is a missing field at check-in. Sometimes it is a payer rule nobody had written down. Either way, the answer goes into a shared checklist that new team members can learn from.",
        ],
      },
      {
        heading: "Know when to ask for help",
        body: [
          "If denials stay high even after you have fixed the basics, look for a deeper cause. It may be a coding habit, a payer contract issue or a workflow that spans several people. A fresh pair of eyes, whether a colleague or a billing partner, often spots patterns that are invisible from the inside.",
        ],
      },
    ],
    isSample: true,
  },
  {
    slug: "how-provider-credentialing-works",
    title: "How provider credentialing works, step by step",
    description:
      "Credentialing is slow and detailed, but it does not have to be confusing. Follow the steps, avoid the common delays and get new providers enrolled sooner.",
    category: "Credentialing",
    date: "2026-03-04",
    readingMinutes: 5,
    image: pageImage("/blog/how-provider-credentialing-works"),
    excerpt:
      "Credentialing takes weeks, sometimes months. See what happens at each step and how to avoid the delays that hold providers back.",
    intro:
      "Until a provider is credentialed with a payer, claims for that provider's work may not be paid. That makes credentialing one of the most important jobs in a practice, and one of the easiest to leave until too late.",
    sections: [
      {
        heading: "What credentialing actually is",
        body: [
          "Credentialing is the process insurance companies use to confirm that a provider is who they say they are. The payer checks education, training, licenses and work history. Enrollment, which often happens alongside it, links the provider to the payer's network and fee schedule.",
          "The two terms are often used as one. In practice, you need both before claims for a new provider flow smoothly.",
        ],
      },
      {
        heading: "Step 1: Gather your documents",
        body: [
          "Most delays start here. Collect everything in one place before you submit anything.",
        ],
        list: [
          "State license and DEA registration, if used",
          "Board certifications and proof of education and training",
          "Work history for the last five years, with no unexplained gaps",
          "Malpractice insurance certificate",
          "NPI number and tax identification details",
          "A complete CAQH profile, kept up to date",
        ],
      },
      {
        heading: "Step 2: Complete and attest the CAQH profile",
        body: [
          "Many payers pull provider data from CAQH, a shared database. A profile with missing items or an expired attestation is a common reason applications stall. Re-attest on schedule, and make sure the payer is authorized to view your profile.",
        ],
      },
      {
        heading: "Step 3: Submit applications to each payer",
        body: [
          "Every payer has its own forms, portals and timelines. Keep a tracking sheet that lists the payer, the date submitted, the contact person and the next follow-up date. A polite follow-up every two weeks keeps applications from sitting unseen.",
        ],
      },
      {
        heading: "Step 4: Wait, follow up and respond fast",
        body: [
          "Approval can take anywhere from a few weeks to several months, depending on the payer. During that time, answer any request for information the same day. A payer's question left unanswered for a week can add a month to the process.",
        ],
      },
      {
        heading: "Step 5: Confirm the effective date and load the provider",
        body: [
          "When approval arrives, check the effective date carefully. It decides which visits can be billed to that payer. Then update your billing system with the new provider and payer details so claims go out correctly from day one.",
          "Finally, set reminders for re-credentialing. Most payers ask for it every two to three years, and a lapse can pause payments without warning.",
        ],
      },
      {
        heading: "Common reasons applications get delayed",
        body: [
          "Most delays are small and avoidable. A license that expires during review, a gap in work history without an explanation, or a signature on the wrong line can send an application back to the start. Read each form twice and ask a second person to check it before you submit.",
          "Another frequent cause is a mismatch between documents. The practice name, address and tax number should be identical everywhere, down to the abbreviations. If a payer finds two versions, it will pause the file until you clarify.",
        ],
      },
      {
        heading: "Plan ahead for new providers",
        body: [
          "Start credentialing the moment a new provider accepts the job, not on their first day. Because approval can take months, a late start means either unpaid visits or a provider who cannot see that payer's patients. Many practices begin the paperwork before the contract start date and keep a standing checklist to make it routine.",
          "If you are growing quickly, consider keeping a single owner for credentialing. One person who tracks every application, deadline and renewal prevents the quiet gaps that cost the most.",
        ],
      },
    ],
    isSample: true,
  },
  {
    slug: "understanding-days-in-accounts-receivable",
    title: "Understanding days in A/R and why it matters",
    description:
      "Days in accounts receivable shows how long it takes to get paid. Learn how to calculate it, what a healthy number looks like and how to bring it down.",
    category: "Revenue",
    date: "2026-04-15",
    readingMinutes: 4,
    image: pageImage("/blog/understanding-days-in-accounts-receivable"),
    excerpt:
      "One number tells you how quickly your practice gets paid. Here is how to calculate it and what to do when it creeps up.",
    intro:
      "If you only track one number about your billing, make it days in accounts receivable, often shortened to A/R days. It tells you, on average, how long it takes to turn a service into money in your bank account.",
    sections: [
      {
        heading: "What A/R days measure",
        body: [
          "Accounts receivable is the money owed to your practice for care already delivered. A/R days translates that balance into time: the average number of days between providing a service and getting paid for it.",
          "A lower number means faster payment. A rising number is an early warning that claims are being held up somewhere between your front desk and the payer.",
        ],
      },
      {
        heading: "How to calculate it",
        body: [
          "Divide your total accounts receivable by your average daily charges. For the average daily charges, take the charges from the last three months and divide by the number of days in that period.",
          "For example, if your practice has 240,000 dollars outstanding and averages 6,000 dollars in charges per day, your A/R days are 40. Use your own figures, and measure the same way every month so the trend is meaningful.",
        ],
      },
      {
        heading: "What is a healthy number?",
        body: [
          "Many practices aim to stay under 40 days, and plenty of well-run ones sit lower. The right target depends on your specialty and payer mix, so compare yourself with your own history first. The direction of travel matters more than a single reading.",
        ],
      },
      {
        heading: "Look at the aging buckets",
        body: [
          "A single average can hide problems. Break your receivables into buckets by age, such as 0 to 30, 31 to 60, 61 to 90 and over 90 days. Claims older than 90 days are much harder to collect, so even a small share there deserves attention.",
        ],
      },
      {
        heading: "Ways to bring it down",
        body: ["Small, steady habits do the most work."],
        list: [
          "Send claims within a day or two of the visit",
          "Collect copays and known balances at the time of service",
          "Follow up on unpaid claims at 30 days, not 60",
          "Resubmit denied claims quickly, with the corrections made",
          "Bill patients promptly and make paying simple",
          "Review the aging report every week with the person who owns billing",
        ],
      },
      {
        heading: "Make it part of your routine",
        body: [
          "Put A/R days on a one-page monthly report and look at it the way you look at your schedule. When everyone on the team can see the number, small delays get noticed and fixed long before they become a cash flow problem.",
        ],
      },
      {
        heading: "Common mistakes when reading the number",
        body: [
          "The most common mistake is comparing numbers that were calculated in different ways. If one month uses three months of charges and the next uses six, the trend means nothing. Pick a method and keep it.",
          "Another is treating the average as the whole story. A practice with a good overall number can still have a pile of old claims hiding behind many fresh ones. That is why the aging buckets matter, and why a quick look at the oldest claims each week is time well spent.",
        ],
      },
      {
        heading: "A simple weekly routine",
        body: [
          "Once a week, review the claims that have been unpaid for more than 30 days. Check whether each was received, whether it is pending or denied, and what the next step is. Assign each one to a person with a date. Ten focused minutes on a regular schedule beats a large cleanup once a quarter, because older claims get harder to collect with every passing week.",
        ],
      },
    ],
    isSample: true,
  },
  {
    slug: "why-eligibility-checks-matter",
    title: "Why eligibility checks matter before every visit",
    description:
      "A two-minute insurance check before the appointment can prevent denials, surprise bills and awkward conversations. See what to verify and when.",
    category: "Eligibility",
    date: "2026-05-20",
    readingMinutes: 4,
    image: pageImage("/blog/why-eligibility-checks-matter"),
    excerpt:
      "A quick insurance check before the appointment prevents denials and surprise bills. Here is what to confirm and when to do it.",
    intro:
      "Insurance coverage changes more often than most people realize. Jobs change, plans renew and policies lapse. If you only find out at billing time, you are already behind. A short eligibility check before the visit is the cheapest way to avoid that.",
    sections: [
      {
        heading: "What an eligibility check confirms",
        body: [
          "At its simplest, the check tells you whether the patient's plan is active on the date of service. A good one goes further and answers the questions that decide whether you get paid.",
        ],
        list: [
          "Is the policy active, and who is the primary payer?",
          "What are the copay, deductible and coinsurance, and how much has been met?",
          "Is the service covered under this plan?",
          "Does the visit need a referral or prior authorization?",
          "Are visit limits in play, for example for therapy or chiropractic care?",
        ],
      },
      {
        heading: "When to check",
        body: [
          "Verify coverage one to two days before a scheduled appointment, so there is still time to reach the patient if something is wrong. For walk-ins and urgent visits, do it at check-in. For patients on a recurring schedule, re-check at the start of each month or plan year.",
        ],
      },
      {
        heading: "Why it saves money",
        body: [
          "Many denials trace back to coverage problems, such as inactive plans, wrong payers or missing approvals. Each one means rework, delays and sometimes a write-off. Catching the issue before the visit lets you fix it, ask the patient for updated details or set clear expectations about cost.",
          "It also improves collections at the front desk. When you know the copay and the remaining deductible, you can collect the right amount at check-in instead of chasing the balance for weeks.",
        ],
      },
      {
        heading: "A better patient experience",
        body: [
          "Nobody enjoys a surprise bill. Telling patients up front what their plan covers and what they will owe builds trust, and it reduces the number of angry calls your team handles after the visit. Be kind and clear, and offer to help if coverage turns out to be a problem.",
        ],
      },
      {
        heading: "Make it a habit",
        body: [
          "Whether your staff does it by hand or you hand the task to a billing partner, set a standard routine, write down the steps and record the result in the patient's account. Consistency matters more than any tool. After a month of doing it every time, you will wonder how you managed without it.",
        ],
      },
      {
        heading: "What can go wrong without a check",
        body: [
          "Imagine a patient arrives for a procedure that needs approval. The visit goes ahead, the claim is sent and the payer denies it because no authorization was on file. By then, the care has been delivered, the patient is surprised by a bill and your team is stuck choosing between an appeal and a write-off. A short check a few days earlier would have caught it.",
          "Smaller issues add up as well. A changed employer, a new plan year or a second insurance that nobody mentioned can all change who pays first. Each one is easy to fix before the visit and slow to fix afterward.",
        ],
      },
      {
        heading: "Tips for a smooth process",
        body: [
          "Keep a short script for the front desk, so every patient is asked the same questions in the same friendly way. Record who completed each check and what they found, so a colleague can pick it up if you are out. When something looks wrong, call the patient early and give them time to sort it out with their plan.",
        ],
      },
    ],
    isSample: true,
  },
];

export const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);
