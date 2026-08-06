import Link from "next/link";
import { ContactCta } from "@/components/contact-cta";
import {
  IconArrowRight,
  IconCalendar,
  IconCode,
  IconFlag,
  IconLayers,
  IconPuzzle,
  IconShield,
  IconUsers,
  IconWrench,
} from "@/components/icons";
import { Collage, Drift, HeroArt } from "@/components/kandinsky";
import {
  Badge,
  BlockButton,
  Kicker,
  Paper,
  pick,
  Shard,
  V,
} from "@/components/kit";
import { Reveal } from "@/components/reveal";
import { Container } from "@/components/ui";
import { curriculum, phases } from "@/lib/curriculum";
import { programFacts, site } from "@/lib/site";

/* -------------------------------------------------------------------------- */
/* Section content                                                             */
/* -------------------------------------------------------------------------- */

const factIcons = [IconUsers, IconCalendar, IconWrench, IconFlag];
const factColors = [V.cobalt, V.gold, V.teal, V.vermilion];

const outcomes = [
  {
    icon: <IconCode className="h-5 w-5" />,
    color: V.cobalt,
    title: "Learn programming fundamentals",
    body: "Variables, loops, conditions and functions — first with Scratch blocks, then written out in Python and JavaScript.",
  },
  {
    icon: <IconLayers className="h-5 w-5" />,
    color: V.vermilion,
    title: "Build AI-powered applications",
    body: "Train a model, connect it to a camera or an interface, and turn it into something a friend can actually open and use.",
  },
  {
    icon: <IconUsers className="h-5 w-5" />,
    color: V.teal,
    title: "Develop teamwork and problem solving",
    body: "Break a big idea into pieces, split the work, get unstuck together, and present what the team built.",
  },
  {
    icon: <IconShield className="h-5 w-5" />,
    color: V.violet,
    title: "Learn responsible AI practices",
    body: "Where models get things wrong, what data should stay private, and why a person stays accountable for what they build.",
  },
];

const reasons = [
  {
    icon: <IconPuzzle className="h-5 w-5" />,
    color: V.cobalt,
    title: "Made for beginners",
    body: "Week one assumes nothing. Students who have never written code start at the same place as everyone else.",
  },
  {
    icon: <IconWrench className="h-5 w-5" />,
    color: V.gold,
    title: "Learn by building",
    body: "Every session ends with something that runs. Concepts are introduced when a project needs them.",
  },
  {
    icon: <IconFlag className="h-5 w-5" />,
    color: V.vermilion,
    title: "Finish something real",
    body: "The last two weeks are a team hackathon — planning, prototyping, testing and presenting a complete project.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ============================================================= Hero */}
      <section className="grain relative overflow-hidden border-b-2 border-noir bg-canvas">
        <Collage tone="light" />
        <HeroArt />
        <Container className="relative py-20 sm:py-24 lg:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <Paper clip="clip-shard" className="p-7 sm:p-9">
                <span className="inline-flex items-center gap-2 border-2 border-noir bg-chalk px-4 py-1.5 text-[0.8rem] font-bold text-noir shadow-block-sm">
                  <span className="h-2 w-2 rounded-full bg-vermilion" />
                  Now forming our first cohort · Ages {site.ageRange}
                </span>

                <h1 className="mt-7 font-display text-6xl font-extrabold leading-[1.04] tracking-[-0.01em] text-noir sm:text-7xl lg:text-[5.5rem]">
                  Hack
                  <br />
                  the{" "}
                  <span className="relative inline-block">
                    <span
                      aria-hidden="true"
                      className="absolute -inset-x-2 bottom-1 top-2 -z-0 -rotate-2"
                      style={{ backgroundColor: "var(--color-gold)" }}
                    />
                    <span className="relative z-10">Future</span>
                  </span>
                </h1>

                <p className="mt-7 max-w-xl font-display text-xl font-bold leading-snug text-cobalt-deep sm:text-2xl">
                  {site.tagline}
                </p>

                <p className="mt-5 max-w-xl text-xl leading-relaxed text-noir-2">
                  A {site.weeks}-week AI coding and hackathon program for
                  students ages {site.ageRange}. Start from the very first line
                  of code, build something new every week, and finish by
                  creating an AI-powered project with your team.
                </p>

                <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                  <BlockButton href="/about" shape="arrow">
                    Learn more
                  </BlockButton>
                  <BlockButton href="/contact" tone="ghost" shape="para">
                    Contact us
                  </BlockButton>
                </div>

                <div className="mt-8">
                  <Link
                    href="/curriculum"
                    className="group inline-flex items-center gap-2 text-base font-bold text-noir underline decoration-cobalt decoration-2 underline-offset-4 transition-colors hover:text-cobalt"
                  >
                    See the {site.weeks}-week curriculum
                    <IconArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </Link>
                </div>
              </Paper>
            </div>

            {/* Program-at-a-glance panel */}
            <div className="lg:col-span-5">
              <Shard color={V.cobalt} clip="clip-notch-l">
                <div className="p-7 sm:p-8">
                  <Kicker>Program at a glance</Kicker>
                  <dl className="mt-6 space-y-5">
                    {programFacts.map((fact, i) => {
                      const Icon = factIcons[i];
                      return (
                        <div
                          key={fact.label}
                          className="flex items-start gap-4 border-t-2 border-noir/10 pt-5 first:border-t-0 first:pt-0"
                        >
                          <Badge color={factColors[i]}>
                            <Icon className="h-[18px] w-[18px]" />
                          </Badge>
                          <div>
                            <dt className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-noir-2/70">
                              {fact.label}
                            </dt>
                            <dd className="mt-0.5 font-display text-lg font-bold text-noir">
                              {fact.value}
                            </dd>
                            <dd className="mt-0.5 text-sm leading-relaxed text-noir-2">
                              {fact.detail}
                            </dd>
                          </div>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </Shard>
            </div>
          </div>
        </Container>
      </section>

      {/* ========================================================= Outcomes */}
      <section className="relative overflow-hidden bg-canvas">
        <Collage tone="light" mirror />
        <Drift seed={2} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <Reveal>
            <Paper clip="clip-flag" className="inline-block max-w-2xl p-6 sm:p-7">
              <Kicker>What students take away</Kicker>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.25] text-noir text-balance sm:text-5xl lg:text-[3.4rem]">
                Ten weeks of building, not just watching
              </h2>
              <p className="mt-5 text-xl leading-relaxed text-noir-2">
                Hack the Future is a hands-on program. Students spend most of
                each session writing code, testing it, fixing it, and showing it
                to the room.
              </p>
            </Paper>
          </Reveal>

          <div className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {outcomes.map((item, i) => (
              <Reveal key={item.title} delay={i * 70}>
                <Shard
                  color={item.color}
                  clip={i % 2 === 0 ? "clip-notch" : "clip-flag"}
                >
                  <div className="p-6">
                    <Badge color={item.color}>{item.icon}</Badge>
                    <h3 className="mt-5 font-display text-xl font-bold leading-snug text-noir">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[1.05rem] leading-relaxed text-noir-2">
                      {item.body}
                    </p>
                  </div>
                </Shard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* =============================================== Curriculum preview */}
      <section
        id="curriculum-preview"
        className="relative overflow-hidden border-y-2 border-noir bg-canvas-2"
      >
        <Collage tone="light" />
        <Drift seed={3} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <Paper clip="clip-flag" className="max-w-2xl p-6 sm:p-7">
                <Kicker>The curriculum</Kicker>
                <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.25] text-noir text-balance sm:text-5xl lg:text-[3.4rem]">
                  A clear path from first line of code to final demo
                </h2>
                <p className="mt-5 text-xl leading-relaxed text-noir-2">
                  Each week introduces one idea and one build. The last two weeks
                  bring it all together in a team hackathon.
                </p>
              </Paper>
              <Link
                href="/curriculum"
                className="group inline-flex shrink-0 items-center gap-2 text-base font-bold text-noir underline decoration-vermilion decoration-2 underline-offset-4 transition-colors hover:text-vermilion lg:pb-2"
              >
                See every week in detail
                <IconArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-10 flex flex-wrap gap-3">
              {phases.map((phase, i) => (
                <span
                  key={phase.name}
                  className="inline-flex items-center gap-2 border-2 border-noir bg-chalk px-3.5 py-1.5 text-[0.85rem] font-bold text-noir"
                >
                  <span
                    className="h-2.5 w-2.5"
                    style={{ backgroundColor: pick(i) }}
                  />
                  {phase.name}
                  <span className="text-noir-2/60">{phase.weeks}</span>
                </span>
              ))}
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {curriculum.map((week, i) => (
              <Reveal key={week.week} delay={Math.min(i, 5) * 45}>
                <Link
                  href="/curriculum"
                  className="group flex h-full items-center gap-4 border-2 border-noir bg-chalk px-5 py-4 transition-transform duration-150 hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[5px_5px_0_0_var(--color-noir)]"
                >
                  <span
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center border-2 border-noir font-display text-lg font-bold text-chalk"
                    style={{ backgroundColor: pick(week.week - 1) }}
                  >
                    {week.week}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.7rem] font-bold uppercase tracking-[0.12em] text-noir-2/60">
                      Week {week.week} · {week.phase}
                    </span>
                    <span className="mt-1 block font-semibold leading-snug text-noir">
                      {week.title}
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ======================================================= Pull quote */}
      <section className="edge-both relative -my-[3vw] overflow-hidden bg-noir py-[7vw]">
        <Collage tone="dark" />
        <Drift seed={1} />
        <Container className="relative py-8 sm:py-10">
          <Reveal>
            <Paper
              dark
              clip="clip-shard"
              className="mx-auto max-w-3xl p-8 text-center sm:p-10"
            >
              <figure>
                <Kicker onDark>Our approach</Kicker>
                <blockquote className="mt-6 font-display text-2xl font-bold leading-[1.25] text-canvas text-balance sm:text-3xl lg:text-[2.4rem]">
                  “AI is a tool for human creativity — not a replacement for it.
                  Students learn to{" "}
                  <span className="text-gold">direct the technology</span>,
                  understand where it falls short, and stay responsible for the
                  ideas behind their work.”
                </blockquote>
                <figcaption className="mt-8">
                  <Link
                    href="/about"
                    className="group inline-flex items-center gap-2 text-base font-bold text-canvas underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-gold"
                  >
                    Read what we do and why
                    <IconArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </Link>
                </figcaption>
              </figure>
            </Paper>
          </Reveal>
        </Container>
      </section>

      {/* ========================================================== Why join */}
      <section className="relative overflow-hidden bg-canvas">
        <Collage tone="light" mirror />
        <Drift seed={2} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <Reveal>
            <Paper clip="clip-flag" className="inline-block max-w-2xl p-6 sm:p-7">
              <Kicker>Why Hack the Future</Kicker>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.25] text-noir text-balance sm:text-5xl lg:text-[3.4rem]">
                Built for students who have never coded before
              </h2>
              <p className="mt-5 text-xl leading-relaxed text-noir-2">
                No experience is assumed and nothing is rushed. The goal is that
                every student leaves with a project they can open, explain, and
                keep working on.
              </p>
            </Paper>
          </Reveal>

          <div className="mt-14 grid gap-x-6 gap-y-10 md:grid-cols-3">
            {reasons.map((reason, i) => (
              <Reveal key={reason.title} delay={i * 70}>
                <Shard
                  color={reason.color}
                  clip={i === 1 ? "clip-flag" : "clip-notch"}
                >
                  <div className="p-6">
                    <Badge color={reason.color}>{reason.icon}</Badge>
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

          <Reveal>
            <div className="relative mt-12">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-[7px] translate-y-[7px] clip-shard"
                style={{ backgroundColor: "var(--color-gold)" }}
              />
              <div className="relative flex flex-col items-start justify-between gap-6 border-2 border-noir bg-chalk p-7 clip-shard sm:flex-row sm:items-center sm:p-8">
                <div>
                  <h3 className="font-display text-xl font-bold leading-snug text-noir">
                    Wondering whether it&apos;s the right fit?
                  </h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-noir-2">
                    We&apos;re clear about what this program is — and what it
                    isn&apos;t.
                  </p>
                </div>
                <BlockButton href="/why" tone="gold" shape="para">
                  See the full list of reasons
                </BlockButton>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
