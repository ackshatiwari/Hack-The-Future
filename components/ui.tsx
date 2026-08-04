import Link from "next/link";
import type { ReactNode } from "react";
import { IconArrowRight } from "@/components/icons";

/* -------------------------------------------------------------------------- */
/* Layout                                                                      */
/* -------------------------------------------------------------------------- */

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

type Tone = "paper" | "cream" | "forest";

const toneClasses: Record<Tone, string> = {
  paper: "bg-paper",
  cream: "bg-cream",
  forest: "bg-forest-800 text-sage-100",
};

export function Section({
  children,
  tone = "paper",
  className = "",
  id,
  bordered = false,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
  bordered?: boolean;
}) {
  return (
    <section
      id={id}
      className={`${toneClasses[tone]} ${
        bordered ? "border-t border-line" : ""
      } py-16 sm:py-20 lg:py-24 ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Headings                                                                    */
/* -------------------------------------------------------------------------- */

export function Eyebrow({
  children,
  onDark = false,
}: {
  children: ReactNode;
  onDark?: boolean;
}) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.16em] ${
        onDark ? "text-sage-300" : "text-forest-600"
      }`}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  onDark = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  onDark?: boolean;
}) {
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow ? <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow> : null}
      <h2
        className={`mt-3 font-serif text-3xl leading-[1.15] tracking-tight text-balance sm:text-4xl ${
          onDark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            onDark ? "text-sage-200" : "text-ink-2"
          }`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

/** The tall heading block that opens every interior page. */
export function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
}) {
  return (
    <header className="border-b border-line bg-cream">
      <Container className="py-14 sm:py-18 lg:py-24">
        <div className="max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-4 font-serif text-4xl leading-[1.08] tracking-tight text-ink text-balance sm:text-5xl lg:text-[3.4rem]">
            {title}
          </h1>
          {lead ? (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2 sm:text-xl">
              {lead}
            </p>
          ) : null}
        </div>
      </Container>
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/* Buttons and links                                                           */
/* -------------------------------------------------------------------------- */

type ButtonVariant = "primary" | "secondary" | "onDark";

const buttonClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-forest-700 text-white shadow-sm hover:bg-forest-800 hover:shadow-md",
  secondary:
    "border border-line-strong bg-paper text-ink hover:border-forest-400 hover:bg-sage-50",
  onDark: "bg-white text-forest-800 hover:bg-sage-100",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-semibold transition-all duration-200 ${buttonClasses[variant]} ${className}`;
  const isInternal = href.startsWith("/");

  if (isInternal) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={classes}>
      {children}
    </a>
  );
}

/** Text link with a small arrow that nudges on hover. */
export function ArrowLink({
  href,
  children,
  onDark = false,
}: {
  href: string;
  children: ReactNode;
  onDark?: boolean;
}) {
  const classes = `group inline-flex items-center gap-1.5 text-[0.95rem] font-semibold transition-colors ${
    onDark ? "text-white hover:text-sage-200" : "text-forest-600 hover:text-forest-800"
  }`;
  const inner = (
    <>
      {children}
      <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
    </>
  );

  return href.startsWith("/") ? (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={classes}>
      {inner}
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/* Cards and small pieces                                                      */
/* -------------------------------------------------------------------------- */

export function Card({
  children,
  className = "",
  hover = true,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border border-line bg-paper p-6 transition-all duration-200 sm:p-7 ${
        hover
          ? "hover:-translate-y-0.5 hover:border-sage-300 hover:shadow-[0_8px_28px_-16px_rgba(20,71,48,0.35)]"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function IconBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sage-100 text-forest-700">
      {children}
    </span>
  );
}

export function Chip({
  children,
  tone = "sage",
}: {
  children: ReactNode;
  tone?: "sage" | "outline";
}) {
  const styles =
    tone === "sage"
      ? "bg-sage-100 text-forest-800"
      : "border border-line-strong bg-paper text-ink-2";
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[0.8rem] font-medium ${styles}`}
    >
      {children}
    </span>
  );
}

/** Feature card with an icon, a title and a short description. */
export function FeatureCard({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <Card className="h-full">
      <IconBadge>{icon}</IconBadge>
      <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
        {title}
      </h3>
      <p className="mt-2.5 leading-relaxed text-muted">{children}</p>
    </Card>
  );
}
