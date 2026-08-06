import type { Metadata } from "next";
import {
  IconCheck,
  IconGraduation,
  IconMail,
  IconPuzzle,
  IconUsers,
} from "@/components/icons";
import { Collage, Drift } from "@/components/kandinsky";
import {
  Badge,
  BlockButton,
  Kicker,
  PageHero,
  Paper,
  pick,
  Shard,
  V,
} from "@/components/kit";
import { Reveal } from "@/components/reveal";
import { Container } from "@/components/ui";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Hack the Future team. Students, parents, schools and partners are all welcome to reach out by email.",
};

const audiences = [
  {
    icon: <IconGraduation className="h-5 w-5" />,
    color: V.cobalt,
    title: "Students",
    body: "Curious about what you'd build, or whether you're ready for it? Ask — there's no wrong question.",
  },
  {
    icon: <IconUsers className="h-5 w-5" />,
    color: V.vermilion,
    title: "Parents & guardians",
    body: "Happy to walk through the curriculum, the time commitment, and what your student needs to take part.",
  },
  {
    icon: <IconPuzzle className="h-5 w-5" />,
    color: V.teal,
    title: "Schools & partners",
    body: "If you'd like to host a cohort, mentor a team, or support the program, we'd like to hear from you.",
  },
];

const include = [
  "Whether you're a student, a parent, or an organization",
  "The student's age, so we can check the fit",
  "Any coding experience so far — including none at all",
  "What you'd most like to know",
];

const details: { label: string; value: string; pending?: boolean }[] = [
  { label: "Cohort", value: "First cohort — forming now" },
  { label: "Ages", value: site.ageRange },
  { label: "Length", value: `${site.weeks} weekly sessions` },
  { label: "Finale", value: "Team hackathon and showcase" },
  { label: "Dates & schedule", value: "Announced soon", pending: true },
  { label: "Format & location", value: "Announced soon", pending: true },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        variant="signal"
        eyebrow="Contact us"
        title="Get in touch"
        lead="Whether you're a student wondering what you'd build, a parent weighing it up, or an organization that wants to help — we'd be glad to hear from you."
      />

      {/* -------------------------------------------------------- Email action */}
      <section className="relative overflow-hidden bg-canvas">
        <Collage tone="light" />
        <Drift seed={3} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <Reveal>
            <Shard color={V.gold} clip="clip-shard" className="mx-auto max-w-3xl">
              <div className="p-9 text-center sm:p-12">
                <span className="inline-flex h-16 w-16 items-center justify-center border-2 border-noir bg-vermilion text-chalk">
                  <IconMail className="h-7 w-7" />
                </span>
                <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.2] text-noir text-balance sm:text-5xl">
                  Send us an email
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-xl leading-relaxed text-noir-2">
                  One message is all it takes. The button below opens your email
                  app with our address already filled in.
                </p>

                <div className="mt-9 flex justify-center">
                  <BlockButton href={mailto} shape="arrow">
                    <IconMail className="h-5 w-5" />
                    Contact us by email
                  </BlockButton>
                </div>

                <p className="mt-7 text-[1.05rem] text-noir-2">
                  Or write to us directly at{" "}
                  <a
                    href={mailto}
                    className="font-bold text-noir underline decoration-cobalt decoration-2 underline-offset-4 transition-colors hover:text-cobalt"
                  >
                    {site.email}
                  </a>
                </p>
              </div>
            </Shard>
          </Reveal>
        </Container>
      </section>

      {/* ----------------------------------------------------------- Audiences */}
      <section className="relative overflow-hidden border-y-2 border-noir bg-canvas-2">
        <Collage tone="light" mirror />
        <Drift seed={1} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <Paper clip="clip-flag" className="inline-block px-7 py-6">
                <Kicker>Who gets in touch</Kicker>
                <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.25] text-noir text-balance sm:text-5xl lg:text-[3.4rem]">
                  Everyone&apos;s welcome to ask
                </h2>
              </Paper>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-x-6 gap-y-10 md:grid-cols-3">
            {audiences.map((item, i) => (
              <Reveal key={item.title} delay={i * 70}>
                <Shard
                  color={item.color}
                  clip={i === 1 ? "clip-flag" : "clip-notch"}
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

      {/* ------------------------------------------- What to include + details */}
      <section className="relative overflow-hidden bg-canvas">
        <Collage tone="light" />
        <Drift seed={3} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <div className="grid gap-x-6 gap-y-8 lg:grid-cols-2">
            <Reveal>
              <Shard color={V.teal} clip="clip-notch">
                <div className="p-7 sm:p-8">
                  <Kicker>Helpful to include</Kicker>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.2] text-noir text-balance sm:text-4xl">
                    A few lines is plenty
                  </h2>
                  <ul className="mt-6 space-y-4">
                    {include.map((item) => (
                      <li key={item} className="flex gap-3.5">
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-noir bg-teal text-chalk">
                          <IconCheck className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-[1.05rem] leading-relaxed text-noir-2">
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
                <Kicker>Good to know</Kicker>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.2] text-noir text-balance sm:text-4xl">
                  Program details
                </h2>
                <dl className="mt-6 divide-y-2 divide-noir/10">
                  {details.map((detail, i) => (
                    <div
                      key={detail.label}
                      className="flex flex-wrap items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
                    >
                      <dt className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.1em] text-noir-2/70">
                        <span
                          className="h-2.5 w-2.5"
                          style={{ backgroundColor: pick(i) }}
                        />
                        {detail.label}
                      </dt>
                      <dd className="text-right text-[1.05rem] font-bold text-noir">
                        {detail.pending ? (
                          <span className="inline-flex items-center border-2 border-noir bg-canvas px-2.5 py-1 text-xs font-bold text-noir">
                            {detail.value}
                          </span>
                        ) : (
                          detail.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Paper>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
