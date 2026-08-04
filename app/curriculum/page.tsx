import type { Metadata } from "next";
import { ContactCta } from "@/components/contact-cta";
import { CurriculumControls } from "@/components/curriculum-controls";
import { IconChevronDown, IconFlag } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { Card, Chip, Eyebrow, PageHeader, Section } from "@/components/ui";
import { curriculum, phases } from "@/lib/curriculum";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Curriculum",
  description:
    "The full 10-week Hack the Future curriculum, week by week: AI fundamentals, Scratch, Python, web development, training models, computer vision, AI apps, developer practices, and the final hackathon.",
};

const stats = [
  { value: `${site.weeks}`, label: "weekly sessions" },
  { value: `${phases.length}`, label: "stages, in order" },
  { value: "2", label: "weeks of hackathon" },
];

export default function CurriculumPage() {
  return (
    <>
      <PageHeader
        eyebrow="Week by week"
        title="The ten-week curriculum"
        lead="Every week introduces one idea and one thing to build with it. Open a week to see what it covers."
      />

      {/* ------------------------------------------------------- Stats + stages */}
      <Section>
        <Reveal>
          <div className="grid gap-5 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-line bg-cream px-6 py-5"
              >
                <p className="font-serif text-4xl leading-none text-forest-700">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-14">
            <Eyebrow>The five stages</Eyebrow>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {phases.map((phase) => (
                <div
                  key={phase.name}
                  className="border-t-2 border-sage-300 pt-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest-600">
                    {phase.weeks}
                  </p>
                  <h2 className="mt-1.5 font-semibold tracking-tight text-ink">
                    {phase.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {phase.blurb}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* ------------------------------------------------------------ Timeline */}
      <Section tone="cream" bordered id="weeks">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>The full plan</Eyebrow>
              <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                Week 1 to Week {site.weeks}
              </h2>
            </div>
            <CurriculumControls />
          </div>
        </Reveal>

        <ol className="relative mt-10 space-y-3">
          {/* The timeline rail, visible in the gaps between cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-[2.625rem] top-6 hidden w-px bg-line-strong sm:block"
          />

          {curriculum.map((week, i) => (
            <li key={week.week} className="relative">
              <Reveal delay={Math.min(i, 4) * 50}>
                <details
                  className="week overflow-hidden rounded-2xl border border-line bg-paper transition-colors duration-200 hover:border-sage-300 open:border-sage-300 open:shadow-[0_10px_36px_-24px_rgba(20,71,48,0.4)]"
                  open={week.week === 1}
                >
                  <summary className="flex items-center gap-4 p-4 sm:gap-5 sm:p-5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sage-200 bg-sage-50 font-serif text-lg font-semibold text-forest-700">
                      {week.week}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                        Week {week.week} · {week.phase}
                      </span>
                      <span className="mt-1 block font-serif text-lg leading-snug tracking-tight text-ink sm:text-xl">
                        {week.title}
                      </span>
                    </span>

                    <span className="week-chevron inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage-50 text-forest-700">
                      <IconChevronDown className="h-[18px] w-[18px]" />
                    </span>
                  </summary>

                  <div className="week-body border-t border-line px-4 pb-6 pt-5 sm:px-5 sm:pl-[5.25rem]">
                    <p className="max-w-2xl leading-relaxed text-ink-2">
                      {week.summary}
                    </p>
                    <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      Topics covered
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {week.topics.map((topic) => (
                        <li key={topic}>
                          <Chip>{topic}</Chip>
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* ----------------------------------------------------------- Hackathon */}
      <Section>
        <Reveal>
          <Card
            hover={false}
            className="grid gap-8 border-sage-200 bg-sage-50 p-8 sm:p-10 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-7">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-forest-700 text-white">
                <IconFlag className="h-5 w-5" />
              </span>
              <h2 className="mt-5 font-serif text-2xl leading-tight tracking-tight text-ink sm:text-3xl">
                The last two weeks are a hackathon
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-ink-2">
                Everything up to Week 8 exists to make Weeks 9 and 10 possible.
                Students form teams, choose a project they can genuinely finish,
                plan it out, and build a working prototype — then test it,
                rehearse, and demonstrate it to the room.
              </p>
            </div>

            <div className="lg:col-span-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                What a team walks away with
              </h3>
              <ul className="mt-4 space-y-3">
                {[
                  "A project that runs, start to finish",
                  "A README anyone can follow",
                  "A short demo they presented themselves",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 leading-relaxed text-ink-2"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </Reveal>
      </Section>

      <ContactCta
        title="Questions about a particular week?"
        lead="Ask us anything about the topics, the pace, or what students need to bring along."
      />
    </>
  );
}
