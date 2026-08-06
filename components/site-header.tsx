"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { IconClose, IconMenu } from "@/components/icons";
import { Mark } from "@/components/kandinsky";
import { mailto, nav, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-noir bg-canvas/90 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          aria-label={`${site.name} — home`}
        >
          <Mark size={38} />
          <span className="font-display text-[1.3rem] font-bold text-noir">
            Hack the Future
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-none px-3 py-2 text-[0.925rem] font-semibold transition-colors duration-150 ${
                isActive(item.href)
                  ? "bg-noir text-canvas"
                  : "text-noir-2 hover:bg-gold/40 hover:text-noir"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={mailto}
            className="group relative hidden sm:inline-block"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-x-[5px] translate-y-[5px] clip-btn-para"
              style={{ backgroundColor: "var(--color-noir)" }}
            />
            <span className="relative block transition-transform duration-150 group-hover:translate-x-[5px] group-hover:translate-y-[5px]">
              <span
                aria-hidden="true"
                className="absolute -inset-[2px] clip-btn-para"
                style={{ backgroundColor: "var(--color-noir)" }}
              />
              <span className="relative block bg-vermilion px-6 py-2 text-[0.9rem] font-bold text-chalk clip-btn-para">
                Email us
              </span>
            </span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex h-10 w-10 items-center justify-center border-2 border-noir bg-chalk text-noir transition-colors duration-150 hover:bg-gold/40 clip-btn-chip lg:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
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
          className="border-t-2 border-noir bg-canvas lg:hidden"
        >
          <ul className="mx-auto w-full max-w-6xl px-5 py-3 sm:px-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block px-3 py-3 text-base font-semibold transition-colors ${
                    isActive(item.href)
                      ? "bg-noir text-canvas"
                      : "text-noir-2 hover:bg-gold/40"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-3 pb-1 sm:hidden">
              <a
                href={mailto}
                onClick={() => setOpen(false)}
                className="block border-2 border-noir bg-vermilion px-3 py-3 text-center text-base font-bold text-chalk"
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
