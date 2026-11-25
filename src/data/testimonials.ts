/**
 * SAMPLE testimonials. Names and quotes are placeholders (`isSample: true`).
 * Replace with real client feedback, with permission, before launch.
 */
export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  isSample: boolean;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Dana Whitfield",
    role: "Practice Manager, Family Medicine",
    quote:
      "We stopped dreading the end of the month. Claims go out on time, and when something is denied I hear about it with a plan already attached.",
    isSample: true,
  },
  {
    id: "t2",
    name: "Dr. Marcus Reyes",
    role: "Owner, Orthopedic Clinic",
    quote:
      "I used to spend my evenings on billing questions. Now I spend them with my family. The monthly report is the first one I have actually understood.",
    isSample: true,
  },
  {
    id: "t3",
    name: "Priya Natarajan",
    role: "Administrator, Behavioral Health Group",
    quote:
      "They learned our payers quickly and caught authorization problems before they became denials. It feels like having our own billing department.",
    isSample: true,
  },
  {
    id: "t4",
    name: "Dr. Samuel Brooks",
    role: "Founder, Pediatric Practice",
    quote:
      "Switching billing companies sounded scary. The team planned every step, and we never had a gap in payments.",
    isSample: true,
  },
];
