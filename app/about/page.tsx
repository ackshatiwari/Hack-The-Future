import type { Metadata } from "next";
import { ContactCta } from "@/components/contact-cta";
import {
  IconBook,
  IconCheck,
  IconCompass,
  IconShield,
  IconSpark,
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
    color: V.cobalt,
    title: "Coding education",
    body: "Real programming, taught in order. Logic and structure first, then Python, then the languages that run the web.",
  },
  {
    icon: <IconCompass className="h-5 w-5" />,
    color: V.vermilion,
    title: "Artificial intelligence fundamentals",
    body: "What a model is, how it learns from examples, and why the data it sees decides what it can and can't do.",
  },
  {
    icon: <IconSpark className="h-5 w-5" />,
    color: V.gold,
    title: "Creativity and experimentation",
    body: "Students pick their own subjects, try things that might not work, and change direction when a better idea shows up.",
  },
  {
    icon: <IconShield className="h-5 w-5" />,
    color: V.teal,
    title: "Responsible technology use",
    body: "Privacy, bias, and honesty about what a project can do — discussed in week one and revisited in every build after it.",
  },
  {
    icon: <IconWrench className="h-5 w-5" />,
    color: V.violet,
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
      <PageHero
        variant="prism"
        eyebrow="What we do"
        title="A first step into coding and AI — taken carefully, and taken together."
        lead={`Hack the Future is a ${site.weeks}-week program that takes students ages ${site.ageRange} from their very first line of code to a finished, AI-powered project of their own.`}
      />

      {/* ------------------------------------------------------------- Mission */}
      <section className="relative overflow-hidden bg-canvas">
        <Collage variant="prism" tone="light" />
        <Drift seed={1} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <Reveal>
                <Shard color={V.gold} clip="clip-notch-l">
                  <div className="p-7 sm:p-8">
                    <Kicker>Our mission</Kicker>
                    <p className="mt-5 font-display text-2xl font-bold leading-[1.3] text-noir text-balance sm:text-3xl">
                      To give young students a genuine, unhurried introduction to
                      computer science and artificial intelligence — so the
                      technology shaping their world is something they can
                      understand, question, and build with.
                    </p>
                  </div>
                </Shard>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={80}>
                <Paper clip="clip-flag" className="p-7 sm:p-8">
                  <div className="space-y-5 text-xl leading-relaxed text-noir-2">
                    <p>
                      Most students meet artificial intelligence as a finished
                      product: something that answers, draws, or recommends. Very
                      few get to look inside. Hack the Future exists to close that
                      gap while curiosity is still at its highest.
                    </p>
                    <p>
                      Over ten weeks, students move from beginner coding concepts
                      to creating their own AI-based projects. They start with the
                      ideas behind the technology, learn to program properly,
                      train models of their own, and finish by building and
                      presenting something complete with a team.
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
                </Paper>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* -------------------------------------------------------- Focus areas */}
      <section className="relative overflow-hidden border-y-2 border-noir bg-canvas-2">
        <Collage variant="prism" tone="light" mirror />
        <Drift seed={3} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <Reveal>
            <Paper clip="clip-flag" className="inline-block max-w-2xl p-6 sm:p-7">
              <Kicker>What we focus on</Kicker>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.25] text-noir text-balance sm:text-5xl lg:text-[3.4rem]">
                Five things every week is built around
              </h2>
              <p className="mt-5 text-xl leading-relaxed text-noir-2">
                However different the topics look week to week, each session comes
                back to the same set of priorities.
              </p>
            </Paper>
          </Reveal>

          <div className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map((area, i) => (
              <Reveal key={area.title} delay={i * 60}>
                <Shard
                  color={area.color}
                  clip={i % 2 === 0 ? "clip-notch" : "clip-flag"}
                >
                  <div className="p-6">
                    <Badge color={area.color}>{area.icon}</Badge>
                    <h3 className="mt-5 font-display text-xl font-bold leading-snug text-noir">
                      {area.title}
                    </h3>
                    <p className="mt-2.5 text-[1.05rem] leading-relaxed text-noir-2">
                      {area.body}
                    </p>
                  </div>
                </Shard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ----------------------------------------------------------- The arc */}
      <section className="relative overflow-hidden bg-canvas">
        <Collage variant="prism" tone="light" />
        <Drift seed={1} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <Reveal>
            <Paper clip="clip-flag" className="inline-block max-w-2xl p-6 sm:p-7">
              <Kicker>How the program moves</Kicker>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.25] text-noir text-balance sm:text-5xl lg:text-[3.4rem]">
                From beginner concepts to a project that&apos;s genuinely theirs
              </h2>
              <p className="mt-5 text-xl leading-relaxed text-noir-2">
                The ten weeks are grouped into five stages. Each one assumes only
                what came before it.
              </p>
            </Paper>
          </Reveal>

          <div className="mt-14 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-5">
            {phases.map((phase, i) => (
              <Reveal key={phase.name} delay={i * 60}>
                <Shard color={pick(i)} clip="clip-notch">
                  <div className="p-6">
                    <div className="flex items-center gap-3">
                      <span
                        className="inline-flex h-10 w-10 items-center justify-center border-2 border-noir font-display text-lg font-bold text-chalk"
                        style={{ backgroundColor: pick(i) }}
                      >
                        {i + 1}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.12em] text-noir-2/70">
                        {phase.weeks}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold leading-snug text-noir">
                      {phase.name}
                    </h3>
                    <p className="mt-2.5 text-[1.05rem] leading-relaxed text-noir-2">
                      {phase.blurb}
                    </p>
                  </div>
                </Shard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------- AI philosophy */}
      <section className="relative overflow-hidden bg-noir">
        <Collage variant="prism" tone="dark" />
        <Drift seed={2} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <Reveal>
                <Paper dark clip="clip-shard" className="p-7 sm:p-9">
                  <Kicker onDark>Where we stand on AI</Kicker>
                  <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.25] text-canvas text-balance sm:text-5xl lg:text-[3.4rem]">
                    A tool that extends human thinking — never one that replaces
                    it.
                  </h2>
                  <div className="mt-6 space-y-4 text-lg leading-relaxed text-canvas/75">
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
                </Paper>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={80}>
                <Shard color={V.gold} clip="clip-notch-l">
                  <div className="p-7 sm:p-8">
                    <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-vermilion">
                      What that looks like in class
                    </h3>
                    <ul className="mt-6 space-y-4">
                      {practice.map((item) => (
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
