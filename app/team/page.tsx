import Image from "next/image";
import type { Metadata } from "next";
import { ContactCta } from "@/components/contact-cta";
import { IconHeart, IconUsers } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import {
  ArrowLink,
  Card,
  Chip,
  Eyebrow,
  PageHeader,
  Section,
  SectionHeading,
} from "@/components/ui";
import { mailto } from "@/lib/site";

export const metadata: Metadata = {
  title: "Who We Are",
  description:
    "Meet the people running Hack the Future — the team behind the 10-week AI coding and hackathon program for students ages 10–13.",
};

type Member = {
  name: string;
  role: string;
  bio: string;
  skills: string[];
  /** Optional: drop a photo in /public (e.g. "/team/name.jpg") and set it here. */
  photo?: string;
};

/* ---------------------------------------------------------------------------
 * EDIT THIS LIST
 * ---------------------------------------------------------------------------
 * Replace the placeholder name, role, bio and skills for each person below.
 * To add a real photo, save the image under `public/team/` and set `photo`,
 * for example: photo: "/team/first-last.jpg". Leave `photo` out to keep the
 * placeholder illustration.
 * ------------------------------------------------------------------------ */
const team: Member[] = [
  {
    name: "Team Member One",
    role: "Role or title goes here",
    bio: "Short biography goes here — a few sentences on background, what they teach in the program, and why they wanted to help start Hack the Future.",
    skills: ["Skill or interest", "Skill or interest", "Skill or interest"],
  },
  {
    name: "Team Member Two",
    role: "Role or title goes here",
    bio: "Short biography goes here — a few sentences on background, what they teach in the program, and why they wanted to help start Hack the Future.",
    skills: ["Skill or interest", "Skill or interest", "Skill or interest"],
  },
  {
    name: "Team Member Three",
    role: "Role or title goes here",
    bio: "Short biography goes here — a few sentences on background, what they teach in the program, and why they wanted to help start Hack the Future.",
    skills: ["Skill or interest", "Skill or interest", "Skill or interest"],
  },
];

/** Neutral stand-in shown until a real photo is added. */
function AvatarPlaceholder() {
  return (
    <svg
      viewBox="0 0 96 96"
      className="h-full w-full"
      role="img"
      aria-label="Placeholder profile image"
    >
      <rect width="96" height="96" rx="48" className="fill-sage-100" />
      <circle cx="48" cy="39" r="14" className="fill-sage-300" />
      <path
        d="M20 84c3-15 14-23 28-23s25 8 28 23"
        className="fill-sage-300"
      />
    </svg>
  );
}

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Who we are"
        title="The people behind the program"
        lead="Hack the Future is run by a small team who plan the curriculum, teach each session, and mentor the hackathon teams."
      />

      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 80}>
              <Card className="flex h-full flex-col">
                <div className="h-20 w-20 overflow-hidden rounded-full border border-line">
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={member.name}
                      width={96}
                      height={96}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <AvatarPlaceholder />
                  )}
                </div>

                <h2 className="mt-5 font-serif text-xl tracking-tight text-ink">
                  {member.name}
                </h2>
                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.1em] text-forest-600">
                  {member.role}
                </p>
                <p className="mt-4 leading-relaxed text-muted">{member.bio}</p>

                <div className="mt-6 border-t border-line pt-5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    Skills &amp; interests
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {member.skills.map((skill, index) => (
                      <li key={`${member.name}-${index}`}>
                        <Chip tone="outline">{skill}</Chip>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* --------------------------------------------------------- How we work */}
      <Section tone="cream" bordered>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeading
                eyebrow="How we run it"
                title="Small cohort, close attention"
                lead="This is our first cohort, and we're keeping it deliberately small so that every student gets time with an instructor during the session — not just at the end of it."
              />
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={80}>
              <div className="grid gap-4 sm:grid-cols-2">
                <Card hover={false} className="bg-paper">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sage-100 text-forest-700">
                    <IconUsers className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-semibold tracking-tight text-ink">
                    Taught, then mentored
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">
                    Instructors lead the first half of each session and work
                    alongside students for the rest of it.
                  </p>
                </Card>

                <Card hover={false} className="bg-paper">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sage-100 text-forest-700">
                    <IconHeart className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-semibold tracking-tight text-ink">
                    Open to helpers
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">
                    If you teach, code, or want to mentor a hackathon team,
                    we&apos;d like to hear from you.
                  </p>
                </Card>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ------------------------------------------------------ Join the team */}
      <Section>
        <Reveal>
          <Card
            hover={false}
            className="flex flex-col items-start justify-between gap-6 border-sage-200 bg-sage-50 p-8 sm:flex-row sm:items-center sm:p-10"
          >
            <div>
              <Eyebrow>Volunteers and partners</Eyebrow>
              <h2 className="mt-3 font-serif text-2xl tracking-tight text-ink">
                Want to be part of the first cohort?
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed text-muted">
                We welcome mentors, guest speakers, and schools or organizations
                interested in hosting or supporting a cohort.
              </p>
            </div>
            <div className="shrink-0">
              <ArrowLink href={mailto}>Email the team</ArrowLink>
            </div>
          </Card>
        </Reveal>
      </Section>

      <ContactCta />
    </>
  );
}
