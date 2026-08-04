"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { IconClose, IconMenu, Logomark } from "@/components/icons";
import { mailto, nav, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          aria-label={`${site.name} — home`}
        >
          <Logomark className="h-9 w-9 text-forest-700 transition-colors duration-200 group-hover:text-forest-800" />
          <span className="font-serif text-[1.35rem] font-semibold tracking-tight text-ink">
            Hack the Future
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-full px-3.5 py-2 text-[0.925rem] font-medium transition-colors duration-200 ${
                isActive(item.href)
                  ? "bg-sage-100 text-forest-800"
                  : "text-ink-2 hover:bg-sage-50 hover:text-forest-700"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={mailto}
            className="hidden rounded-full bg-forest-700 px-5 py-2.5 text-[0.9rem] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-forest-800 hover:shadow-md sm:inline-flex"
          >
            Email us
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors duration-200 hover:bg-sage-50 lg:hidden"
          >
            <span className="sr-only">
              {open ? "Close menu" : "Open menu"}
            </span>
            {open ? (
              <IconClose className="h-5 w-5" />
            ) : (
              <IconMenu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-line bg-paper lg:hidden"
        >
          <ul className="mx-auto w-full max-w-6xl px-5 py-3 sm:px-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block rounded-xl px-3 py-3 text-base font-medium transition-colors ${
                    isActive(item.href)
                      ? "bg-sage-100 text-forest-800"
                      : "text-ink-2 hover:bg-sage-50"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 pb-1 sm:hidden">
              <a
                href={mailto}
                onClick={() => setOpen(false)}
                className="block rounded-xl bg-forest-700 px-3 py-3 text-center text-base font-semibold text-white"
              >
                Email us
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
