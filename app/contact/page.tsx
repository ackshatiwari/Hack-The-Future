import type { Metadata } from "next";
import {
  IconCheck,
  IconGraduation,
  IconMail,
  IconPuzzle,
  IconUsers,
} from "@/components/icons";
import { Reveal } from "@/components/reveal";
import {
  ButtonLink,
  Card,
  Chip,
  Eyebrow,
  FeatureCard,
  PageHeader,
  Section,
  SectionHeading,
} from "@/components/ui";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Hack the Future team. Students, parents, schools and partners are all welcome to reach out by email.",
};

const audiences = [
  {
    icon: <IconGraduation className="h-5 w-5" />,
    title: "Students",
    body: "Curious about what you'd build, or whether you're ready for it? Ask — there's no wrong question.",
  },
  {
    icon: <IconUsers className="h-5 w-5" />,
    title: "Parents & guardians",
    body: "Happy to walk through the curriculum, the time commitment, and what your student needs to take part.",
  },
  {
    icon: <IconPuzzle className="h-5 w-5" />,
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
      <PageHeader
        eyebrow="Contact us"
        title="Get in touch"
        lead="Whether you're a student wondering what you'd build, a parent weighing it up, or an organization that wants to help — we'd be glad to hear from you."
      />

      {/* -------------------------------------------------------- Email action */}
      <Section>
        <Reveal>
          <Card
            hover={false}
            className="mx-auto max-w-3xl border-sage-200 bg-cream p-9 text-center sm:p-12"
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-700 text-white">
              <IconMail className="h-6 w-6" />
            </span>
            <h2 className="mt-6 font-serif text-3xl leading-tight tracking-tight text-ink text-balance sm:text-4xl">
              Send us an email
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink-2">
              One message is all it takes. The button below opens your email app
              with our address already filled in.
            </p>

            <div className="mt-8">
              <ButtonLink href={mailto} className="px-8 py-3.5 text-base">
                <IconMail className="h-5 w-5" />
                Contact us by email
              </ButtonLink>
            </div>

            <p className="mt-6 text-sm text-muted">
              Or write to us directly at{" "}
              <a
                href={mailto}
                className="font-semibold text-forest-700 underline decoration-sage-300 underline-offset-4 transition-colors hover:text-forest-800 hover:decoration-forest-600"
              >
                {site.email}
              </a>
            </p>
          </Card>
        </Reveal>
      </Section>

      {/* ----------------------------------------------------------- Audiences */}
      <Section tone="cream" bordered>
        <Reveal>
          <SectionHeading
            eyebrow="Who gets in touch"
            title="Everyone's welcome to ask"
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {audiences.map((item, i) => (
            <Reveal key={item.title} delay={i * 70}>
              <FeatureCard icon={item.icon} title={item.title}>
                {item.body}
              </FeatureCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ------------------------------------------- What to include + details */}
      <Section>
        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal>
            <Card hover={false} className="h-full">
              <Eyebrow>Helpful to include</Eyebrow>
              <h2 className="mt-3 font-serif text-2xl tracking-tight text-ink">
                A few lines is plenty
              </h2>
              <ul className="mt-6 space-y-4">
                {include.map((item) => (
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
              <Eyebrow>Good to know</Eyebrow>
              <h2 className="mt-3 font-serif text-2xl tracking-tight text-ink">
                Program details
              </h2>
              <dl className="mt-6 divide-y divide-line">
                {details.map((detail) => (
                  <div
                    key={detail.label}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
                  >
                    <dt className="text-sm font-semibold uppercase tracking-[0.1em] text-muted">
                      {detail.label}
                    </dt>
                    <dd className="text-right font-medium text-ink">
                      {detail.pending ? (
                        <Chip tone="outline">{detail.value}</Chip>
                      ) : (
                        detail.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
