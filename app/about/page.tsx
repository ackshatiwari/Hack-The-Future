import type { Metadata } from "next";
import { ContactCta } from "@/components/contact-cta";
import {
  IconBook,
  IconCheck,
  IconCompass,
  IconSpark,
  IconShield,
  IconWrench,
} from "@/components/icons";
import { Reveal } from "@/components/reveal";
import {
  ArrowLink,
  Card,
  Chip,
  Container,
  Eyebrow,
  FeatureCard,
  PageHeader,
  Section,
  SectionHeading,
} from "@/components/ui";
import { phases } from "@/lib/curriculum";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Hack the Future teaches students ages 10–13 to go from beginner coding concepts to building their own AI projects — with creativity and responsible technology use at the center.",
};

const focusAreas = [
  {
    icon: <IconBook className="h-5 w-5" />,
    title: "Coding education",
    body: "Real programming, taught in order. Logic and structure first, then Python, then the languages that run the web.",
  },
  {
    icon: <IconCompass className="h-5 w-5" />,
    title: "Artificial intelligence fundamentals",
    body: "What a model is, how it learns from examples, and why the data it sees decides what it can and can't do.",
  },
  {
    icon: <IconSpark className="h-5 w-5" />,
    title: "Creativity and experimentation",
    body: "Students pick their own subjects, try things that might not work, and change direction when a better idea shows up.",
  },
  {
    icon: <IconShield className="h-5 w-5" />,
    title: "Responsible technology use",
    body: "Privacy, bias, and honesty about what a project can do — discussed in week one and revisited in every build after it.",
  },
  {
    icon: <IconWrench className="h-5 w-5" />,
    title: "Building real projects",
    body: "Not exercises that get thrown away. Work that runs, that other people can use, and that students can explain themselves.",
  },
];

const practice = [
  "Students explain how their own code works, not just run it.",
  "We look at what a model gets wrong as closely as what it gets right.",
  "Every project starts from a human question worth answering.",
  "Private data stays private — we practice that from the first session.",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title="A first step into coding and AI — taken carefully, and taken together."
        lead={`Hack the Future is a ${site.weeks}-week program that takes students ages ${site.ageRange} from their very first line of code to a finished, AI-powered project of their own.`}
      />

      {/* ------------------------------------------------------------- Mission */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Our mission</Eyebrow>
              <p className="mt-5 font-serif text-2xl leading-snug tracking-tight text-ink text-balance sm:text-[1.75rem]">
                To give young students a genuine, unhurried introduction to
                computer science and artificial intelligence — so that the
                technology shaping their world is something they can understand,
                question, and build with.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <div className="space-y-5 text-lg leading-relaxed text-ink-2">
                <p>
                  Most students meet artificial intelligence as a finished
                  product: something that answers, draws, or recommends. Very
                  few get to look inside. Hack the Future exists to close that
                  gap while curiosity is still at its highest.
                </p>
                <p>
                  Over ten weeks, students move from beginner coding concepts to
                  creating their own AI-based projects. They start with the
                  ideas behind the technology, learn to program properly, train
                  models of their own, and finish by building and presenting
                  something complete with a team.
                </p>
                <p>
                  Nothing here depends on prior experience. What it depends on
                  is showing up curious and being willing to try things that
                  don&apos;t work the first time.
                </p>
              </div>
              <div className="mt-8">
                <ArrowLink href="/curriculum">
                  Look at the {site.weeks}-week plan
                </ArrowLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* -------------------------------------------------------- Focus areas */}
      <Section tone="cream" bordered>
        <Reveal>
          <SectionHeading
            eyebrow="What we focus on"
            title="Five things every week is built around"
            lead="However different the topics look week to week, each session comes back to the same set of priorities."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area, i) => (
            <Reveal key={area.title} delay={i * 60}>
              <FeatureCard icon={area.icon} title={area.title}>
                {area.body}
              </FeatureCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ----------------------------------------------------------- The arc */}
      <Section>
        <Reveal>
          <SectionHeading
            eyebrow="How the program moves"
            title="From beginner concepts to a project that's genuinely theirs"
            lead="The ten weeks are grouped into five stages. Each one assumes only what came before it."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {phases.map((phase, i) => (
            <Reveal key={phase.name} delay={i * 60}>
              <Card className="flex h-full flex-col">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-sage-200 bg-sage-50 font-serif text-base font-semibold text-forest-700">
                    {i + 1}
                  </span>
                  <Chip tone="outline">{phase.weeks}</Chip>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
                  {phase.name}
                </h3>
                <p className="mt-2.5 leading-relaxed text-muted">
                  {phase.blurb}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ------------------------------------------------------- AI philosophy */}
      <section className="bg-forest-800">
        <Container className="py-16 sm:py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal>
                <Eyebrow onDark>Where we stand on AI</Eyebrow>
                <h2 className="mt-4 font-serif text-3xl leading-[1.15] tracking-tight text-white text-balance sm:text-4xl">
                  A tool that extends human thinking — never one that replaces
                  it.
                </h2>
                <div className="mt-6 space-y-4 text-lg leading-relaxed text-sage-200">
                  <p>
                    We teach AI the way you&apos;d teach any powerful
                    instrument: learn what it does, learn what it can&apos;t do,
                    and stay in charge of it. A model can classify an image or
                    generate a suggestion. Deciding whether that suggestion is
                    any good is still a human job.
                  </p>
                  <p>
                    So students are asked to do the thinking. They choose the
                    problem, judge the output, and answer for the result. AI
                    speeds up the parts that should be fast; it never stands in
                    for the parts that should be theirs.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={80}>
                <div className="rounded-2xl border border-white/15 bg-white/5 p-7 sm:p-8">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-sage-300">
                    What that looks like in class
                  </h3>
                  <ul className="mt-6 space-y-4">
                    {practice.map((item) => (
                      <li key={item} className="flex gap-3.5">
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest-400/25 text-sage-100">
                          <IconCheck className="h-3.5 w-3.5" />
                        </span>
                        <span className="leading-relaxed text-sage-100">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <ContactCta
        title="Want to know more about the program?"
        lead="We're happy to talk through the curriculum, the format, or whether it's the right fit for your student."
      />
    </>
  );
}
