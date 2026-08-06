import Link from "next/link";
import { Mark } from "@/components/kandinsky";
import { Container } from "@/components/ui";
import { mailto, nav, site } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t-2 border-noir bg-canvas-2">
      {/* a couple of quiet shapes anchored to the corners */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 left-1/3 h-24 w-24 rotate-12 bg-cobalt/20"
        style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }}
      />

      <Container className="relative py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <Mark size={38} />
              <span className="font-display text-[1.3rem] font-bold text-noir">
                Hack the Future
              </span>
            </div>
            <p className="mt-4 max-w-sm leading-relaxed text-noir-2">
              A {site.weeks}-week AI coding and hackathon program for students
              ages {site.ageRange}. Now forming our first cohort.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-vermilion">
              Explore
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[0.95rem] font-medium text-noir-2 transition-colors hover:text-cobalt"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-vermilion">
              Get in touch
            </h2>
            <p className="mt-4 leading-relaxed text-noir-2">
              Questions from students, parents, schools, or partners are all
              welcome.
            </p>
            <a
              href={mailto}
              className="mt-3 inline-block break-all border-b-2 border-gold text-[0.95rem] font-bold text-noir transition-colors hover:border-cobalt hover:text-cobalt"
            >
              {site.email}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t-2 border-noir/15 pt-6 text-sm text-noir-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>
            First cohort · Ages {site.ageRange} · {site.weeks} weeks
          </p>
        </div>
      </Container>
    </footer>
  );
}
