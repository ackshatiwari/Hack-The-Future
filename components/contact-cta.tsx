import { IconMail } from "@/components/icons";
import { Collage, Drift } from "@/components/kandinsky";
import { Reveal } from "@/components/reveal";
import { Container } from "@/components/ui";
import { mailto, site } from "@/lib/site";

/**
 * The closing band that appears at the bottom of every page — a bold noir
 * finale with a scatter of shapes behind it.
 */
export function ContactCta({
  title = "Have a question? Get in touch.",
  lead = "Students, parents, schools, and partners are all welcome to reach out. Tell us a bit about yourself and we'll reply by email.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-noir">
      <Collage tone="dark" />
      <Drift seed={0} />
      <Container className="relative py-16 sm:py-20">
        <Reveal>
          <div className="mx-auto max-w-2xl bg-noir/50 p-8 text-center backdrop-blur-md clip-shard sm:p-10">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-noir-2 text-gold">
              <IconMail className="h-6 w-6" />
            </span>
            <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.2] text-canvas text-balance sm:text-5xl lg:text-[3.4rem]">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-xl leading-relaxed text-canvas/70">
              {lead}
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              {/* gold arrow button */}
              <a href={mailto} className="group relative inline-block">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-[7px] translate-y-[7px] clip-btn-arrow"
                  style={{ backgroundColor: "var(--color-vermilion)" }}
                />
                <span className="relative block transition-transform duration-150 group-hover:translate-x-[7px] group-hover:translate-y-[7px]">
                  <span
                    aria-hidden="true"
                    className="absolute -inset-[2.5px] clip-btn-arrow"
                    style={{ backgroundColor: "var(--color-noir)" }}
                  />
                  <span className="relative block bg-gold py-3.5 pl-8 pr-11 clip-btn-arrow">
                    <span className="inline-flex items-center gap-2 text-base font-bold text-noir">
                      <IconMail className="h-[18px] w-[18px]" />
                      Contact us
                    </span>
                  </span>
                </span>
              </a>
              {/* ghost parallelogram button */}
              <a
                href="/curriculum"
                className="inline-flex items-center border-2 border-canvas/40 bg-transparent px-9 py-3.5 text-base font-bold text-canvas transition-colors duration-150 hover:border-canvas hover:bg-canvas/10 clip-btn-para"
              >
                See the curriculum
              </a>
            </div>
            <p className="mt-6 text-sm font-medium text-canvas/50">{site.email}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
