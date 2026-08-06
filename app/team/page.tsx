import Image from "next/image";
import type { Metadata } from "next";
import { ContactCta } from "@/components/contact-cta";
import { IconHeart, IconUsers } from "@/components/icons";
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

/** Abstract stand-in shown until a real photo is added. */
function AvatarPlaceholder({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 96 96"
      className="h-full w-full"
      role="img"
      aria-label="Placeholder profile image"
    >
      <rect width="96" height="96" fill={color} />
      <polygon points="0,0 34,0 0,34" fill="var(--color-gold)" opacity="0.9" />
      <circle cx="48" cy="40" r="15" fill="var(--color-chalk)" />
      <path
        d="M20 84c3-15 14-23 28-23s25 8 28 23"
        fill="var(--color-chalk)"
      />
    </svg>
  );
}

export default function TeamPage() {
  return (
    <>
      <PageHero
        variant="scatter"
        eyebrow="Who we are"
        title="The people behind the program"
        lead="Hack the Future is run by a small team who plan the curriculum, teach each session, and mentor the hackathon teams."
      />

      {/* --------------------------------------------------------- The people */}
      <section className="relative overflow-hidden bg-canvas">
        <Collage variant="scatter" tone="light" />
        <Drift seed={4} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <div className="grid gap-x-6 gap-y-10 md:grid-cols-3">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 80}>
                <Shard color={pick(i)} clip={i === 1 ? "clip-flag" : "clip-notch"}>
                  <div className="p-7">
                    <div
                      className="h-20 w-20 overflow-hidden border-2 border-noir"
                      style={{ backgroundColor: pick(i) }}
                    >
                      {member.photo ? (
                        <Image
                          src={member.photo}
                          alt={member.name}
                          width={96}
                          height={96}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <AvatarPlaceholder color={pick(i)} />
                      )}
                    </div>

                    <h2 className="mt-5 font-display text-xl font-bold leading-snug text-noir">
                      {member.name}
                    </h2>
                    <p className="mt-1 text-sm font-bold uppercase tracking-[0.1em] text-vermilion">
                      {member.role}
                    </p>
                    <p className="mt-4 text-lg leading-relaxed text-noir-2">
                      {member.bio}
                    </p>

                    <div className="mt-6 border-t-2 border-noir/15 pt-5">
                      <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-noir-2/70">
                        Skills &amp; interests
                      </h3>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {member.skills.map((skill, index) => (
                          <li key={`${member.name}-${index}`}>
                            <span className="inline-flex items-center gap-1.5 border-2 border-noir bg-canvas px-2.5 py-1 text-xs font-bold text-noir">
                              <span
                                className="h-2 w-2"
                                style={{ backgroundColor: pick(index + i) }}
                              />
                              {skill}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Shard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* --------------------------------------------------------- How we work */}
      <section className="relative overflow-hidden border-y-2 border-noir bg-canvas-2">
        <Collage variant="scatter" tone="light" mirror />
        <Drift seed={1} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <Reveal>
                <Paper clip="clip-flag" className="p-7 sm:p-8">
                  <Kicker>How we run it</Kicker>
                  <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.25] text-noir text-balance sm:text-5xl lg:text-[3.4rem]">
                    Small cohort, close attention
                  </h2>
                  <p className="mt-5 text-xl leading-relaxed text-noir-2">
                    This is our first cohort, and we&apos;re keeping it
                    deliberately small so that every student gets time with an
                    instructor during the session — not just at the end of it.
                  </p>
                </Paper>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={80}>
                <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
                  <Shard color={V.cobalt} clip="clip-notch">
                    <div className="p-6">
                      <Badge color={V.cobalt}>
                        <IconUsers className="h-5 w-5" />
                      </Badge>
                      <h3 className="mt-5 font-display text-xl font-bold leading-snug text-noir">
                        Taught, then mentored
                      </h3>
                      <p className="mt-2 text-[1.05rem] leading-relaxed text-noir-2">
                        Instructors lead the first half of each session and work
                        alongside students for the rest of it.
                      </p>
                    </div>
                  </Shard>

                  <Shard color={V.rose} clip="clip-flag">
                    <div className="p-6">
                      <Badge color={V.rose}>
                        <IconHeart className="h-5 w-5" />
                      </Badge>
                      <h3 className="mt-5 font-display text-xl font-bold leading-snug text-noir">
                        Open to helpers
                      </h3>
                      <p className="mt-2 text-[1.05rem] leading-relaxed text-noir-2">
                        If you teach, code, or want to mentor a hackathon team,
                        we&apos;d like to hear from you.
                      </p>
                    </div>
                  </Shard>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------ Join the team */}
      <section className="relative overflow-hidden bg-canvas">
        <Collage variant="scatter" tone="light" />
        <Drift seed={4} />
        <Container className="relative py-18 sm:py-22 lg:py-24">
          <Reveal>
            <Shard color={V.gold} clip="clip-shard">
              <div className="flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
                <div>
                  <Kicker>Volunteers and partners</Kicker>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.2] text-noir text-balance sm:text-4xl">
                    Want to be part of the first cohort?
                  </h2>
                  <p className="mt-3 max-w-xl text-lg leading-relaxed text-noir-2">
                    We welcome mentors, guest speakers, and schools or
                    organizations interested in hosting or supporting a cohort.
                  </p>
                </div>
                <div className="shrink-0">
                  <ArrowLink href={mailto}>Email the team</ArrowLink>
                </div>
              </div>
            </Shard>
          </Reveal>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
