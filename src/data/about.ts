import type { LucideIcon } from "lucide-react";
import { HeartHandshake, Eye, ShieldCheck, Sparkles } from "lucide-react";

export const aboutStory = {
  heading: "Billing built around people, not paperwork",
  paragraphs: [
    "Easyclaims Billing started with a simple frustration. Good practices were spending too much of their day on claims, phone calls and follow-up that never seemed to end, and too little with the people they care for.",
    "We set out to be the billing team practices wish they had in-house: responsive, careful and easy to reach. We learn how your practice works, we use the systems you already have, and we tell you plainly what is happening with your money.",
    "Today we support practices across the US, in dozens of specialties. The tools change, but the approach stays the same: every claim gets a person who cares about it.",
  ],
};

export const mission = {
  heading: "Our mission",
  text: "To take billing off your plate, so you can give patients your full attention and your practice can grow with confidence.",
};

export type Value = { title: string; text: string; icon: LucideIcon };

export const values: Value[] = [
  {
    title: "Clear and honest",
    text: "We explain things in plain words and share the numbers, including the ones we would rather not.",
    icon: Eye,
  },
  {
    title: "Careful with details",
    text: "Small mistakes cost real money. We check, then check again, before anything is sent.",
    icon: ShieldCheck,
  },
  {
    title: "Part of your team",
    text: "You get a named contact who knows your practice and picks up when you call.",
    icon: HeartHandshake,
  },
  {
    title: "Always improving",
    text: "We study every denial and share what we learn, so the same problem does not return.",
    icon: Sparkles,
  },
];

/** Sample people. Replace with the real team before launch. */
export type TeamMember = { name: string; role: string; bio: string; isSample: boolean };

export const team: TeamMember[] = [
  {
    name: "Amelia Hart",
    role: "Head of Client Success",
    bio: "Amelia makes sure every practice has a clear plan, a named contact and a monthly report that makes sense.",
    isSample: true,
  },
  {
    name: "Daniel Okoye",
    role: "Director of Billing Operations",
    bio: "Daniel leads the claims teams and keeps a close eye on denial trends across payers and specialties.",
    isSample: true,
  },
  {
    name: "Priya Nair",
    role: "Lead Certified Coder",
    bio: "Priya reviews coding for accuracy and trains the team on yearly code and payer policy changes.",
    isSample: true,
  },
  {
    name: "Samuel Brooks",
    role: "Credentialing Manager",
    bio: "Samuel guides providers through payer enrollment and keeps renewals from slipping through the cracks.",
    isSample: true,
  },
];
