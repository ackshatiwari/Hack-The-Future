import Link from "next/link";
import { ContactCta } from "@/components/contact-cta";
import {
  IconCalendar,
  IconCode,
  IconFlag,
  IconLayers,
  IconPuzzle,
  IconShield,
  IconUsers,
  IconWrench,
} from "@/components/icons";
import { Reveal } from "@/components/reveal";
import {
  ArrowLink,
  ButtonLink,
  Card,
  Chip,
  Container,
  Eyebrow,
  FeatureCard,
  Section,
  SectionHeading,
} from "@/components/ui";
import { curriculum, phases } from "@/lib/curriculum";
import { programFacts, site } from "@/lib/site";

const factIcons = [IconUsers, IconCalendar, IconWrench, IconFlag];

const outcomes = [
  {
    icon: <IconCode className="h-5 w-5" />,
    title: "Learn programming fundamentals",
    body: "Variables, loops, conditions and functions — first with Scratch blocks, then written out in Python and JavaScript.",
  },
  {
    icon: <IconLayers className="h-5 w-5" />,
    title: "Build AI-powered applications",
    body: "Train a model, connect it to a camera or an interface, and turn it into something a friend can actually open and use.",
  },
  {
    icon: <IconUsers className="h-5 w-5" />,
    title: "Develop teamwork and problem solving",
    body: "Break a big idea into pieces, split the work, get unstuck together, and present what the team built.",
  },
  {
    icon: <IconShield className="h-5 w-5" />,
    title: "Learn responsible AI practices",
    body: "Where models get things wrong, what data should stay private, and why a person stays accountable for what they build.",
  },
];

const reasons = [
  {
    icon: <IconPuzzle className="h-5 w-5" />,
    title: "Made for beginners",
    body: "Week one assumes nothing. Students who have never written code start at the same place as everyone else.",
  },
  {
    icon: <IconWrench className="h-5 w-5" />,
    title: "Learn by building",
    body: "Every session ends with something that runs. Concepts are introduced when a project needs them.",
  },
  {
    icon: <IconFlag className="h-5 w-5" />,
    title: "Finish something real",
    body: "The last two weeks are a team hackathon — planning, prototyping, testing and presenting a complete project.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="border-b border-line bg-cream">
        <Container className="py-16 sm:py-20 lg:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-sage-200 bg-paper px-3.5 py-1.5 text-[0.8rem] font-medium text-forest-700">
                <span className="h-1.5 w-1.5 rounded-full bg-forest-500" />
                Now forming our first cohort · Ages {site.ageRange}
              </span>

              <h1 className="mt-6 font-serif text-5xl leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
                Hack the Future
              </h1>

              <p className="mt-5 max-w-xl font-serif text-xl leading-snug text-forest-700 sm:text-2xl">
                {site.tagline}
              </p>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
                A {site.weeks}-week AI coding and hackathon program for students
                ages {site.ageRange}. Start from the very first line of code,
                build something new every week, and finish by creating an
                AI-powered project with your team.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/about">Learn more</ButtonLink>
                <ButtonLink href="/contact" variant="secondary">
                  Contact us
                </ButtonLink>
              </div>

              <div className="mt-8">
                <ArrowLink href="/curriculum">
                  See the {site.weeks}-week curriculum
                </ArrowLink>
              </div>
            </div>

            {/* Program-at-a-glance panel */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="dot-grid absolute -right-3 -top-3 hidden h-full w-full rounded-3xl border border-sage-200 sm:block"
                />
                <div className="relative rounded-3xl border border-line bg-paper p-7 shadow-[0_24px_60px_-38px_rgba(20,71,48,0.5)] sm:p-8">
                  <Eyebrow>Program at a glance</Eyebrow>
                  <dl className="mt-5 divide-y divide-line">
                    {programFacts.map((fact, i) => {
                      const Icon = factIcons[i];
                      return (
                        <div
                          key={fact.label}
                          className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                        >
                          <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sage-100 text-forest-700">
                            <Icon className="h-[18px] w-[18px]" />
                          </span>
                          <div>
                            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                              {fact.label}
                            </dt>
                            <dd className="mt-1 font-semibold text-ink">
                              {fact.value}
                            </dd>
                            <dd className="mt-0.5 text-sm leading-relaxed text-muted">
                              {fact.detail}
                            </dd>
                          </div>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------ Outcomes */}
      <Section>
        <Reveal>
          <SectionHeading
            eyebrow="What students take away"
            title="Ten weeks of building, not just watching"
            lead="Hack the Future is a hands-on program. Students spend most of each session writing code, testing it, fixing it, and showing it to the room."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map((item, i) => (
            <Reveal key={item.title} delay={i * 70}>
              <FeatureCard icon={item.icon} title={item.title}>
                {item.body}
              </FeatureCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------------------------------------------------- Curriculum preview */}
      <Section tone="cream" bordered id="curriculum-preview">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="The curriculum"
              title="A clear path from first line of code to final demo"
              lead="Each week introduces one idea and one build. The last two weeks bring it all together in a team hackathon."
            />
            <div className="shrink-0 lg:pb-2">
              <ArrowLink href="/curriculum">See every week in detail</ArrowLink>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-10 flex flex-wrap gap-2">
            {phases.map((phase) => (
              <Chip key={phase.name}>
                <span className="font-semibold">{phase.name}</span>
                <span className="ml-2 text-forest-600">{phase.weeks}</span>
              </Chip>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {curriculum.map((week, i) => (
            <Reveal key={week.week} delay={Math.min(i, 5) * 50}>
              <Link
                href="/curriculum"
                className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-paper px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-sage-300 hover:shadow-[0_8px_28px_-16px_rgba(20,71,48,0.35)]"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-100 font-serif text-lg font-semibold text-forest-700 transition-colors duration-200 group-hover:bg-forest-700 group-hover:text-white">
                  {week.week}
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                    Week {week.week} · {week.phase}
                  </span>
                  <span className="mt-1 block font-semibold leading-snug text-ink">
                    {week.title}
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* -------------------------------------------------------- Pull quote */}
      <section className="bg-forest-800">
        <Container className="py-16 sm:py-20 lg:py-24">
          <Reveal>
            <figure className="mx-auto max-w-3xl text-center">
              <Eyebrow onDark>Our approach</Eyebrow>
              <blockquote className="mt-6 font-serif text-2xl leading-snug text-white text-balance sm:text-3xl lg:text-[2.1rem]">
                “AI is a tool for human creativity — not a replacement for it.
                Students learn to direct the technology, understand where it
                falls short, and stay responsible for the ideas behind their
                work.”
              </blockquote>
              <figcaption className="mt-8">
                <ArrowLink href="/about" onDark>
                  Read what we do and why
                </ArrowLink>
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </section>

      {/* ------------------------------------------------------------ Why join */}
      <Section>
        <Reveal>
          <SectionHeading
            eyebrow="Why Hack the Future"
            title="Built for students who have never coded before"
            lead="No experience is assumed and nothing is rushed. The goal is that every student leaves with a project they can open, explain, and keep working on."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 70}>
              <FeatureCard icon={reason.icon} title={reason.title}>
                {reason.body}
              </FeatureCard>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <Card
            hover={false}
            className="mt-10 flex flex-col items-start justify-between gap-6 bg-sage-50 sm:flex-row sm:items-center"
          >
            <div>
              <h3 className="font-serif text-xl tracking-tight text-ink">
                Wondering whether it&apos;s the right fit?
              </h3>
              <p className="mt-2 max-w-xl leading-relaxed text-muted">
                We&apos;re clear about what this program is — and what it
                isn&apos;t.
              </p>
            </div>
            <ButtonLink href="/why" variant="secondary" className="shrink-0">
              See the full list of reasons
            </ButtonLink>
          </Card>
        </Reveal>
      </Section>

      <ContactCta />
    </>
  );
}
