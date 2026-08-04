import { IconMail } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Container } from "@/components/ui";
import { mailto, site } from "@/lib/site";

/**
 * The closing band that appears at the bottom of every page.
 */
export function ContactCta({
  title = "Have a question? Get in touch.",
  lead = "Students, parents, schools, and partners are all welcome to reach out. Tell us a bit about yourself and we'll reply by email.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="bg-forest-800">
      <Container className="py-16 sm:py-20">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-sage-200">
              <IconMail className="h-6 w-6" />
            </span>
            <h2 className="mt-6 font-serif text-3xl leading-tight tracking-tight text-white text-balance sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-sage-200">{lead}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href={mailto} variant="onDark">
                <IconMail className="h-[18px] w-[18px]" />
                Contact us
              </ButtonLink>
              <ButtonLink
                href="/curriculum"
                variant="secondary"
                className="border-white/25 bg-transparent text-white hover:border-white/50 hover:bg-white/10"
              >
                See the curriculum
              </ButtonLink>
            </div>
            <p className="mt-6 text-sm text-sage-300">{site.email}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
