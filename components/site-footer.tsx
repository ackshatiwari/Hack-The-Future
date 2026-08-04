import Link from "next/link";
import { Logomark } from "@/components/icons";
import { Container } from "@/components/ui";
import { mailto, nav, site } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-cream">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <Logomark className="h-9 w-9 text-forest-700" />
              <span className="font-serif text-[1.35rem] font-semibold tracking-tight text-ink">
                Hack the Future
              </span>
            </div>
            <p className="mt-4 max-w-sm leading-relaxed text-muted">
              A {site.weeks}-week AI coding and hackathon program for students
              ages {site.ageRange}. Now forming our first cohort.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-forest-600">
              Explore
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[0.95rem] text-ink-2 transition-colors hover:text-forest-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-forest-600">
              Get in touch
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Questions from students, parents, schools, or partners are all
              welcome.
            </p>
            <a
              href={mailto}
              className="mt-3 inline-block break-all text-[0.95rem] font-semibold text-forest-700 underline decoration-sage-300 underline-offset-4 transition-colors hover:text-forest-800 hover:decoration-forest-600"
            >
              {site.email}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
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
