/**
 * Central place for the details that appear all over the site.
 * Edit here and every page picks the change up.
 */

export const site = {
  name: "Hack the Future",
  tagline: "Learn to code. Build with AI. Create something real.",
  description:
    "A 10-week AI coding and hackathon program for students ages 10–13. Start from the first line of code, build a project every week, and finish with a team hackathon.",
  email: "ackshat.tiwari@gmail.com",
  ageRange: "10–13",
  weeks: 10,
} as const;

export const mailto = `mailto:${site.email}`;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/curriculum", label: "Curriculum" },
  { href: "/why", label: "Why Join" },
  { href: "/team", label: "Who We Are" },
  { href: "/contact", label: "Contact" },
] as const;

/** The four facts we repeat in the hero and the footer. */
export const programFacts = [
  {
    label: "Who it's for",
    value: `Ages ${site.ageRange}`,
    detail: "No prior coding experience needed.",
  },
  {
    label: "Length",
    value: `${site.weeks} weeks`,
    detail: "One topic and one build each week.",
  },
  {
    label: "How it works",
    value: "Hands-on projects",
    detail: "Students write code from week one.",
  },
  {
    label: "Finale",
    value: "Team hackathon",
    detail: "Two weeks of building, then a showcase.",
  },
] as const;
