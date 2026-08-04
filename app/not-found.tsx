import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center justify-center py-28 text-center sm:py-36">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest-600">
        Error 404
      </p>
      <h1 className="mt-4 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-2">
        The link may be out of date. Head back to the homepage, or take a look
        at the ten-week curriculum.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/curriculum" variant="secondary">
          See the curriculum
        </ButtonLink>
      </div>
    </Container>
  );
}
