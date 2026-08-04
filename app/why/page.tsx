import type { Metadata } from "next";
import { ContactCta } from "@/components/contact-cta";
import {
  IconCheck,
  IconCompass,
  IconGitBranch,
  IconGraduation,
  IconLayers,
  IconPresent,
  IconPuzzle,
  IconShield,
  IconWrench,
} from "@/components/icons";
import { Reveal } from "@/components/reveal";
import {
  ArrowLink,
  Card,
  Chip,
  Eyebrow,
  FeatureCard,
  PageHeader,
  Section,
  SectionHeading,
} from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Why Join",
  description:
    "A beginner-friendly program where students ages 10–13 learn by building — real programming skills, complete projects, and responsible AI practices.",
};

const reasons = [
  {
    icon: <IconPuzzle className="h-5 w-5" />,
    title: "A real beginner's starting point",
    body: "Week one assumes no experience at all. Students who have never opened a code editor begin exactly where the program begins.",
  },
  {
    icon: <IconWrench className="h-5 w-5" />,
    title: "Learning by building, not only listening",
    body: "Sessions are workshops. New ideas arrive because a project needs them, and every week ends with something that runs.",
  },
  {
    icon: <IconGitBranch className="h-5 w-5" />,
    title: "Skills that carry outside the classroom",
    body: "Python, HTML, CSS, JavaScript, APIs, version control — the same tools working developers use, introduced at a pace that fits.",
  },
  {
    icon: <IconLayers className="h-5 w-5" />,
    title: "Complete projects, not fragments",
    body: "Students finish the program with work they can open, run, explain to someone else, and keep building on afterwards.",
  },
  {
    icon: <IconCompass className="h-5 w-5" />,
    title: "A look inside modern technology",
    body: "How a model learns, why it makes mistakes, what an API really is — the things that turn everyday apps from magic into machinery.",
  },
  {
    icon: <IconShield className="h-5 w-5" />,
    title: "Responsible and ethical practice",
    body: "Privacy, bias, honesty about what a project can do, and keeping secrets out of public code — treated as part of the craft, not an add-on.",
  },
  {
    icon: <IconGraduation className="h-5 w-5" />,
    title: "A confident next step",
    body: "Students leave with the vocabulary, habits and portfolio piece that make the next class, club or competition far less intimidating.",
  },
  {
    icon: <IconPresent className="h-5 w-5" />,
    title: "Practice standing up and presenting",
    body: "The final showcase asks every team to demonstrate their project and answer questions about how it works.",
  },
];

const expect = [
  `${site.weeks} structured sessions, each one building on the last`,
  "Time to write and debug code in every single session",
  "Small projects that are meant to be finished, not abandoned",
  "Honest feedback on what works and what doesn't yet",
  "A complete team project and a demo at the end",
];

const dontClaim = [
  "That ten weeks turns a beginner into a professional engineer",
  "Any promise about jobs, admissions or competition results",
  "That AI does the hard thinking for students",
  "Ready-made code to copy instead of code to understand",
];

const goodFit = [
  "Curious about how apps and games actually work",
  "Likes making things — even messy first versions",
  "Comfortable being stuck for a few minutes",
  "New to coding, or has tried a little and wants more",
];

export default function WhyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Why Hack the Future"
        title="Why a student should spend ten weeks with us"
        lead="No hype and no promises we can't keep — here is exactly what the program offers, and what it asks in return."
      />

      {/* ------------------------------------------------------------ Reasons */}
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={Math.min(i, 3) * 70}>
              <FeatureCard icon={reason.icon} title={reason.title}>
                {reason.body}
              </FeatureCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* -------------------------------------------------- Expectations table */}
      <Section tone="cream" bordered>
        <Reveal>
          <SectionHeading
            eyebrow="Straight answers"
            title="What we offer — and what we won't claim"
            lead="Programs for young students are easy to oversell. We'd rather be specific."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <Card hover={false} className="h-full">
              <Eyebrow>What you can expect</Eyebrow>
              <ul className="mt-6 space-y-4">
                {expect.map((item) => (
                  <li key={item} className="flex gap-3.5">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-100 text-forest-700">
                      <IconCheck className="h-3.5 w-3.5" />
                    </span>
                    <span className="leading-relaxed text-ink-2">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>

          <Reveal delay={80}>
            <Card hover={false} className="h-full bg-cream">
              <Eyebrow>What we don&apos;t claim</Eyebrow>
              <ul className="mt-6 space-y-4">
                {dontClaim.map((item) => (
                  <li key={item} className="flex gap-3.5">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line-strong text-muted">
                      <span className="h-2 w-2 rounded-full bg-sage-400" />
                    </span>
                    <span className="leading-relaxed text-muted">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 border-t border-line pt-5 text-sm leading-relaxed text-muted">
                What ten weeks can do is give a student a real foundation, a
                finished project, and a much clearer idea of whether they want
                to keep going.
              </p>
            </Card>
          </Reveal>
        </div>
      </Section>

      {/* ----------------------------------------------------------- Good fit */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Is it a good fit?</Eyebrow>
              <h2 className="mt-4 font-serif text-3xl leading-[1.15] tracking-tight text-ink text-balance sm:text-4xl">
                It suits students who like figuring things out.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-2">
                Ages {site.ageRange} is the sweet spot: old enough to follow
                real code, young enough to experiment without worrying about
                getting it perfect.
              </p>
              <div className="mt-7">
                <ArrowLink href="/curriculum">
                  See what each week covers
                </ArrowLink>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <div className="grid gap-4 sm:grid-cols-2">
                {goodFit.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-line bg-cream px-6 py-5 leading-relaxed text-ink-2"
                  >
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-muted">
                <span className="mr-1">Prior experience needed:</span>
                <Chip>None</Chip>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <ContactCta
        title="Still deciding? Ask us."
        lead="Tell us a little about the student and we'll give you an honest answer about whether this cohort is a good match."
      />
    </>
  );
}
