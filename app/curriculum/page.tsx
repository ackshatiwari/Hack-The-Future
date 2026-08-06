import type { Metadata } from "next";
import { ContactCta } from "@/components/contact-cta";
import { CurriculumControls } from "@/components/curriculum-controls";
import { IconChevronDown, IconFlag } from "@/components/icons";
import { Collage, Drift } from "@/components/kandinsky";
import { Kicker, PageHero, Paper, pick, Shard, V } from "@/components/kit";
import { Reveal } from "@/components/reveal";
import { Container } from "@/components/ui";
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
      <PageHero
        variant="mosaic"
        eyebrow="Week by week"
        title="The ten-week curriculum"
        lead="Every week introduces one idea and one thing to build with it. Open a week to see what it covers."
      />

      {/* ------------------------------------------------------- Stats + stages */}
      <section className="relative overflow-hidden bg-canvas">
        <Collage variant="mosaic" tone="light" />
        <Drift seed={2} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <Reveal>
            <div className="grid gap-x-6 gap-y-8 sm:grid-cols-3">
              {stats.map((stat, i) => (
                <Shard key={stat.label} color={pick(i)} clip="clip-notch">
                  <div className="p-6">
                    <p
                      className="font-display text-6xl font-extrabold leading-none"
                      style={{ color: pick(i) }}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-3 text-sm font-bold uppercase tracking-[0.12em] text-noir-2">
                      {stat.label}
                    </p>
                  </div>
                </Shard>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-16">
              <Kicker>The five stages</Kicker>
              <div className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
                {phases.map((phase, i) => (
                  <Paper key={phase.name} clip="clip-flag" className="h-full p-5">
                    <span
                      className="inline-flex h-9 w-9 items-center justify-center border-2 border-noir font-display text-base font-bold text-chalk"
                      style={{ backgroundColor: pick(i) }}
                    >
                      {i + 1}
                    </span>
                    <p className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-vermilion">
                      {phase.weeks}
                    </p>
                    <h2 className="mt-1.5 font-display text-xl font-bold leading-snug text-noir">
                      {phase.name}
                    </h2>
                    <p className="mt-2 text-base leading-relaxed text-noir-2">
                      {phase.blurb}
                    </p>
                  </Paper>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ------------------------------------------------------------ Timeline */}
      <section
        id="weeks"
        className="relative overflow-hidden border-y-2 border-noir bg-canvas-2"
      >
        <Collage variant="mosaic" tone="light" mirror />
        <Drift seed={4} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <Reveal>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <Paper clip="clip-flag" className="p-6 sm:p-7">
                <Kicker>The full plan</Kicker>
                <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.25] text-noir text-balance sm:text-5xl lg:text-[3.4rem]">
                  Week 1 to Week {site.weeks}
                </h2>
              </Paper>
              <CurriculumControls />
            </div>
          </Reveal>

          <ol className="mt-10 space-y-4">
            {curriculum.map((week, i) => {
              const color = pick(week.week - 1);
              return (
                <li key={week.week}>
                  <Reveal delay={Math.min(i, 4) * 50}>
                    <details
                      className="week group border-2 border-noir bg-chalk transition-transform duration-150 open:shadow-[6px_6px_0_0_var(--color-noir)]"
                      open={week.week === 1}
                    >
                      <summary className="flex items-center gap-4 p-4 sm:gap-5 sm:p-5">
                        <span
                          className="inline-flex h-12 w-12 shrink-0 items-center justify-center border-2 border-noir font-display text-lg font-bold text-chalk"
                          style={{ backgroundColor: color }}
                        >
                          {week.week}
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block text-[0.7rem] font-bold uppercase tracking-[0.12em] text-noir-2/60">
                            Week {week.week} · {week.phase}
                          </span>
                          <span className="mt-1 block font-display text-xl font-bold leading-snug text-noir sm:text-xl">
                            {week.title}
                          </span>
                        </span>

                        <span className="week-chevron inline-flex h-10 w-10 shrink-0 items-center justify-center border-2 border-noir bg-canvas text-noir">
                          <IconChevronDown className="h-[18px] w-[18px]" />
                        </span>
                      </summary>

                      <div className="week-body border-t-2 border-noir/15 px-4 pb-6 pt-5 sm:px-5 sm:pl-[5.75rem]">
                        <p className="max-w-2xl text-lg leading-relaxed text-noir-2">
                          {week.summary}
                        </p>
                        <h3 className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-vermilion">
                          Topics covered
                        </h3>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {week.topics.map((topic, t) => (
                            <li key={topic}>
                              <span className="inline-flex items-center gap-1.5 border-2 border-noir bg-canvas px-2.5 py-1 text-xs font-bold text-noir">
                                <span
                                  className="h-2 w-2"
                                  style={{ backgroundColor: pick(t + week.week) }}
                                />
                                {topic}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </details>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* ----------------------------------------------------------- Hackathon */}
      <section className="relative overflow-hidden bg-canvas">
        <Collage variant="mosaic" tone="light" />
        <Drift seed={2} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <Reveal>
            <Shard color={V.vermilion} clip="clip-shard">
              <div className="grid gap-8 p-8 sm:p-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                  <span className="inline-flex h-12 w-12 items-center justify-center border-2 border-noir bg-vermilion text-chalk">
                    <IconFlag className="h-5 w-5" />
                  </span>
                  <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.2] text-noir text-balance sm:text-4xl lg:text-5xl">
                    The last two weeks are a hackathon
                  </h2>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-noir-2">
                    Everything up to Week 8 exists to make Weeks 9 and 10
                    possible. Students form teams, choose a project they can
                    genuinely finish, plan it out, and build a working prototype —
                    then test it, rehearse, and demonstrate it to the room.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-vermilion">
                    What a team walks away with
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {[
                      "A project that runs, start to finish",
                      "A README anyone can follow",
                      "A short demo they presented themselves",
                    ].map((item, i) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 leading-relaxed text-noir-2"
                      >
                        <span
                          className="mt-1.5 h-3 w-3 shrink-0 rotate-45 border-2 border-noir"
                          style={{ backgroundColor: pick(i) }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Shard>
          </Reveal>
        </Container>
      </section>

      <ContactCta
        title="Questions about a particular week?"
        lead="Ask us anything about the topics, the pace, or what students need to bring along."
      />
    </>
  );
}
