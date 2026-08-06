import Link from "next/link";
import type { ReactNode } from "react";
import { Collage, type CollageVariant, Drift } from "@/components/kandinsky";
import { Container } from "@/components/ui";

/**
 * Shared "Kandinsky canvas" building blocks used across the redesigned pages:
 * abstract-shaped buttons, sticker cards, torn-paper panels, badges, kickers,
 * and the interior page hero. Keeping them here keeps every page consistent.
 */

/* -------------------------------------------------------------------------- */
/* Palette helpers                                                             */
/* -------------------------------------------------------------------------- */

export const V = {
  vermilion: "var(--color-vermilion)",
  cobalt: "var(--color-cobalt)",
  gold: "var(--color-gold)",
  teal: "var(--color-teal)",
  violet: "var(--color-violet)",
  rose: "var(--color-rose)",
};

const wheel = [V.cobalt, V.vermilion, V.gold, V.teal, V.violet, V.rose];
export const pick = (i: number) => wheel[i % wheel.length];

/**
 * One shared type scale so every page matches. Apply the size/weight/leading
 * classes and add the colour (`text-noir` / `text-canvas`) at the call site.
 */
export const text = {
  /** Section headings (h2) */
  heading:
    "font-display text-4xl font-extrabold leading-[1.25] text-balance sm:text-5xl lg:text-[3.4rem]",
  /** Smaller section / callout headings */
  subheading:
    "font-display text-3xl font-extrabold leading-[1.2] text-balance sm:text-4xl",
  /** Intro / lead paragraphs */
  lead: "text-xl leading-relaxed sm:text-[1.35rem]",
  /** Body paragraphs */
  body: "text-lg leading-relaxed sm:text-xl",
  /** Card titles (h3) */
  cardTitle: "font-display text-xl font-bold leading-snug",
  /** Card body copy */
  cardText: "text-[1.05rem] leading-relaxed",
} as const;

/** Maps a collage variant to a Drift arrangement so pages don't repeat. */
const driftSeed: Record<CollageVariant, number> = {
  signal: 0,
  prism: 1,
  mosaic: 2,
  wave: 3,
  scatter: 4,
};

/* -------------------------------------------------------------------------- */
/* Buttons                                                                     */
/* -------------------------------------------------------------------------- */

/**
 * A button cut into an abstract silhouette. Three stacked layers give it a
 * hard outline and a drop block: the shape "presses" into the block on hover.
 */
export function BlockButton({
  href,
  children,
  tone = "solid",
  shape = "arrow",
}: {
  href: string;
  children: ReactNode;
  tone?: "solid" | "ghost" | "gold";
  shape?: "arrow" | "para" | "tab";
}) {
  const clip =
    shape === "arrow"
      ? "clip-btn-arrow"
      : shape === "tab"
        ? "clip-btn-tab"
        : "clip-btn-para";
  const fill =
    tone === "gold"
      ? "bg-gold text-noir"
      : tone === "ghost"
        ? "bg-chalk text-noir"
        : "bg-vermilion text-chalk";
  const pad = shape === "arrow" ? "pl-8 pr-11" : "px-9";
  const noir = { backgroundColor: "var(--color-noir)" };

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-x-[7px] translate-y-[7px] ${clip}`}
        style={noir}
      />
      <span className="relative block transition-transform duration-150 group-hover:translate-x-[7px] group-hover:translate-y-[7px]">
        <span
          aria-hidden="true"
          className={`absolute -inset-[2.5px] ${clip}`}
          style={noir}
        />
        <span className={`relative block ${clip} ${fill} ${pad} py-3.5`}>
          <span className="inline-flex items-center gap-2 text-base font-bold">
            {children}
          </span>
        </span>
      </span>
    </>
  );

  const cls = "group relative inline-block";
  return href.startsWith("/") ? (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={cls}>
      {inner}
    </a>
  );
}

/** Underlined text link with a nudging arrow, on light or dark grounds. */
export function ArrowLink({
  href,
  children,
  onDark = false,
}: {
  href: string;
  children: ReactNode;
  onDark?: boolean;
}) {
  const tone = onDark
    ? "text-canvas decoration-gold hover:text-gold"
    : "text-noir decoration-cobalt hover:text-cobalt";
  const cls = `group inline-flex items-center gap-2 text-base font-bold underline decoration-2 underline-offset-4 transition-colors ${tone}`;
  const inner = (
    <>
      {children}
      <span className="transition-transform duration-150 group-hover:translate-x-1">
        →
      </span>
    </>
  );
  return href.startsWith("/") ? (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={cls}>
      {inner}
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/* Cards & panels                                                              */
/* -------------------------------------------------------------------------- */

/**
 * A jagged "sticker" panel: a bold color block sits offset behind an angular
 * chalk card so every card reads as a cut shape, never a plain box.
 */
export function Shard({
  children,
  color,
  clip = "clip-notch",
  className = "",
}: {
  children: ReactNode;
  color: string;
  clip?: string;
  className?: string;
}) {
  return (
    <div className={`relative h-full ${className}`}>
      <div
        aria-hidden="true"
        className={`absolute inset-0 translate-x-[7px] translate-y-[7px] ${clip}`}
        style={{ backgroundColor: color }}
      />
      <div
        className={`relative flex h-full flex-col border-2 border-noir bg-chalk ${clip}`}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * A translucent "torn paper" panel. Frosts the collage behind it so text stays
 * readable while the shapes still show through — a cutout in the collage.
 */
export function Paper({
  children,
  className = "",
  clip = "clip-flag",
  dark = false,
}: {
  children: ReactNode;
  className?: string;
  clip?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`relative ${
        dark ? "bg-noir/50" : "bg-canvas/55"
      } backdrop-blur-md ${clip} ${className}`}
    >
      {children}
    </div>
  );
}

/** A round color badge holding an icon. */
export function Badge({
  color,
  children,
}: {
  color: string;
  children: ReactNode;
}) {
  return (
    <span
      className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-noir text-chalk"
      style={{ backgroundColor: color }}
    >
      {children}
    </span>
  );
}

/** Small caps kicker with a rotated square marker. */
export function Kicker({
  children,
  onDark = false,
}: {
  children: ReactNode;
  onDark?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] ${
        onDark ? "text-gold" : "text-vermilion"
      }`}
    >
      <span
        className="h-3 w-3 rotate-45"
        style={{ backgroundColor: "var(--color-gold)" }}
      />
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Interior page hero                                                          */
/* -------------------------------------------------------------------------- */

/** The tall header that opens the About / Curriculum / … pages. */
export function PageHero({
  eyebrow,
  title,
  lead,
  variant = "signal",
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  variant?: CollageVariant;
}) {
  return (
    <section className="grain relative overflow-hidden border-b-2 border-noir bg-canvas">
      <Collage variant={variant} tone="light" />
      <Drift seed={driftSeed[variant]} />
      <Container className="relative py-18 sm:py-24 lg:py-28">
        <Paper clip="clip-shard" className="max-w-3xl p-7 sm:p-9 lg:p-11">
          <Kicker>{eyebrow}</Kicker>
          <h1 className="mt-5 font-display text-[2.75rem] font-extrabold leading-[1.12] text-noir text-balance sm:text-6xl lg:text-[4.25rem]">
            {title}
          </h1>
          {lead ? (
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-noir-2 sm:text-2xl">
              {lead}
            </p>
          ) : null}
        </Paper>
      </Container>
    </section>
  );
}
