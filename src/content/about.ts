/**
 * About page content.
 *
 * PLACEHOLDER: leadership profiles. Fill in real, verifiable details and
 * the profile renders automatically. While `leaders` is empty, visitors see
 * a general leadership statement and the dev build shows a reminder box.
 */

export interface Leader {
  name: string;
  role: string;
  /** Keep claims accurate and verifiable, e.g. years of experience */
  bio: string;
  /** Path under /public, e.g. "/team/founder.jpg" (optional) */
  photo?: string;
  linkedin?: string;
}

export const leaders: Leader[] = [
  // Example — replace with real details before uncommenting:
  // {
  //   name: "Full name",
  //   role: "Founder and Technical Lead",
  //   bio: "Software engineer with about 10 years of experience building and leading ...",
  //   photo: "/team/founder.jpg",
  //   linkedin: "https://www.linkedin.com/in/...",
  // },
];

export const mission =
  "To make technology practical, accessible and valuable for the businesses we work with.";

export const vision =
  "To be a trusted engineering partner for companies around the world, known for reliability, clear communication and software that lasts.";

export const principles = [
  {
    title: "Understand the problem first",
    copy: "We ask about the business goal before the feature list. The best solution is often smaller than the first idea.",
  },
  {
    title: "Simple beats clever",
    copy: "We choose proven tools and clear designs that your team, or any future team, can understand and maintain.",
  },
  {
    title: "Quality is part of the work",
    copy: "Code review, automated tests and documentation happen every sprint, not at the end when time runs out.",
  },
  {
    title: "Security from day one",
    copy: "Access control, secrets management and dependency checks are built in from the first commit.",
  },
];

export const values = [
  {
    title: "Integrity",
    copy: "Honest estimates, clear scope and no surprises. If something is at risk, you hear it from us first.",
  },
  {
    title: "Ownership",
    copy: "We treat your product as if it were ours and take responsibility for the outcome, not just the tasks.",
  },
  {
    title: "Collaboration",
    copy: "We work alongside your team, share context openly and make decisions together.",
  },
  {
    title: "Craft",
    copy: "We care about the details users notice and the ones only engineers see.",
  },
  {
    title: "Continuous learning",
    copy: "Technology moves quickly. We keep learning so your product benefits from what's proven, not what's hyped.",
  },
];

export const reasons = [
  {
    title: "Engineering-led from the first call",
    copy: "You speak with engineers who understand both the technology and the business problem, so decisions are fast and well informed.",
  },
  {
    title: "Working across time zones",
    copy: "We plan daily overlap with your working hours and use written updates and recorded demos so progress continues while you're offline.",
  },
  {
    title: "Transparent delivery",
    copy: "Shared task boards, regular demos and honest status reports mean you always know where the project stands.",
  },
  {
    title: "Cost-effective, not cheap",
    copy: "Delivering from Nepal lets us offer senior engineering at a sustainable cost, without compromising on standards or communication.",
  },
];
