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
import { Collage, Drift } from "@/components/kandinsky";
import {
  ArrowLink,
  Badge,
  Kicker,
  PageHero,
  Paper,
  pick,
  Shard,
  V,
} from "@/components/kit";
import { Reveal } from "@/components/reveal";
import { Container } from "@/components/ui";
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
      <PageHero
        variant="wave"
        eyebrow="Why Hack the Future"
        title="Why a student should spend ten weeks with us"
        lead="No hype and no promises we can't keep — here is exactly what the program offers, and what it asks in return."
      />

      {/* ------------------------------------------------------------ Reasons */}
      <section className="relative overflow-hidden bg-canvas">
        <Collage variant="wave" tone="light" />
        <Drift seed={3} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason, i) => (
              <Reveal key={reason.title} delay={Math.min(i, 3) * 70}>
                <Shard
                  color={pick(i)}
                  clip={i % 2 === 0 ? "clip-notch" : "clip-flag"}
                >
                  <div className="p-6">
                    <Badge color={pick(i)}>{reason.icon}</Badge>
                    <h3 className="mt-5 font-display text-xl font-bold leading-snug text-noir">
                      {reason.title}
                    </h3>
                    <p className="mt-2.5 text-[1.05rem] leading-relaxed text-noir-2">
                      {reason.body}
                    </p>
                  </div>
                </Shard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* -------------------------------------------------- Expectations table */}
      <section className="relative overflow-hidden border-y-2 border-noir bg-canvas-2">
        <Collage variant="wave" tone="light" mirror />
        <Drift seed={0} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <Reveal>
            <Paper clip="clip-flag" className="inline-block max-w-2xl p-6 sm:p-7">
              <Kicker>Straight answers</Kicker>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.25] text-noir text-balance sm:text-5xl lg:text-[3.4rem]">
                What we offer — and what we won&apos;t claim
              </h2>
              <p className="mt-5 text-xl leading-relaxed text-noir-2">
                Programs for young students are easy to oversell. We&apos;d
                rather be specific.
              </p>
            </Paper>
          </Reveal>

          <div className="mt-14 grid gap-x-6 gap-y-8 lg:grid-cols-2">
            <Reveal>
              <Shard color={V.teal} clip="clip-notch">
                <div className="p-7 sm:p-8">
                  <Kicker>What you can expect</Kicker>
                  <ul className="mt-6 space-y-4">
                    {expect.map((item) => (
                      <li key={item} className="flex gap-3.5">
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-noir bg-teal text-chalk">
                          <IconCheck className="h-3.5 w-3.5" />
                        </span>
                        <span className="leading-relaxed text-noir-2">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Shard>
            </Reveal>

            <Reveal delay={80}>
              <Paper clip="clip-notch-l" className="h-full p-7 sm:p-8">
                <Kicker>What we don&apos;t claim</Kicker>
                <ul className="mt-6 space-y-4">
                  {dontClaim.map((item) => (
                    <li key={item} className="flex gap-3.5">
                      <span className="mt-1 h-4 w-4 shrink-0 rotate-45 border-2 border-noir" />
                      <span className="leading-relaxed text-noir-2">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-7 border-t-2 border-noir/15 pt-5 text-sm leading-relaxed text-noir-2">
                  What ten weeks can do is give a student a real foundation, a
                  finished project, and a much clearer idea of whether they want
                  to keep going.
                </p>
              </Paper>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ----------------------------------------------------------- Good fit */}
      <section className="relative overflow-hidden bg-canvas">
        <Collage variant="wave" tone="light" />
        <Drift seed={3} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <Reveal>
                <Paper clip="clip-shard" className="p-7 sm:p-8">
                  <Kicker>Is it a good fit?</Kicker>
                  <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.25] text-noir text-balance sm:text-5xl lg:text-[3.4rem]">
                    It suits students who like figuring things out.
                  </h2>
                  <p className="mt-5 text-xl leading-relaxed text-noir-2">
                    Ages {site.ageRange} is the sweet spot: old enough to follow
                    real code, young enough to experiment without worrying about
                    getting it perfect.
                  </p>
                  <div className="mt-7">
                    <ArrowLink href="/curriculum">
                      See what each week covers
                    </ArrowLink>
                  </div>
                </Paper>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={80}>
                <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
                  {goodFit.map((item, i) => (
                    <Shard key={item} color={pick(i + 2)} clip="clip-flag">
                      <div className="flex items-start gap-3 p-5 leading-relaxed text-noir-2">
                        <span
                          className="mt-1 h-3.5 w-3.5 shrink-0 rotate-45 border-2 border-noir"
                          style={{ backgroundColor: pick(i + 2) }}
                        />
                        {item}
                      </div>
                    </Shard>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-2 text-sm font-semibold text-noir-2">
                  <span className="mr-1">Prior experience needed:</span>
                  <span className="inline-flex items-center border-2 border-noir bg-gold px-3 py-1 text-xs font-bold text-noir">
                    None
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <ContactCta
        title="Still deciding? Ask us."
        lead="Tell us a little about the student and we'll give you an honest answer about whether this cohort is a good match."
      />
    </>
  );
}
