# Hack the Future — website

Information site for **Hack the Future**, a 10-week AI coding and hackathon
program for students ages 10–13.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # ESLint
```

## Pages

| Route         | File                      | What's on it                                                                       |
| ------------- | ------------------------- | ---------------------------------------------------------------------------------- |
| `/`           | `app/page.tsx`            | Hero, program at a glance, outcomes, curriculum preview, approach, why-join teaser   |
| `/about`      | `app/about/page.tsx`      | Mission, what we focus on, the five stages, where we stand on AI                     |
| `/curriculum` | `app/curriculum/page.tsx` | All 10 weeks as expandable cards on a timeline                                       |
| `/why`        | `app/why/page.tsx`        | Reasons to join, what we do and don't claim, who it fits                             |
| `/team`       | `app/team/page.tsx`       | Three team profiles (placeholders — see below)                                       |
| `/contact`    | `app/contact/page.tsx`    | Email invitation and `mailto:` button                                                |

## Editing content

Copy that appears in more than one place lives in two files:

- **`lib/site.ts`** — program name, tagline, contact email, age range, length,
  the top navigation, and the four "program at a glance" facts. Changing
  `site.email` updates every contact button and link across the site.
- **`lib/curriculum.ts`** — the 10 weeks (title, stage, summary, topics) and the
  five stage groupings. The home-page preview and the curriculum page both read
  from here, so each week only needs editing once.

Page-specific copy sits in small arrays at the top of each page file.

### Team profiles

`app/team/page.tsx` has a `team` array of three placeholder members. Replace
`name`, `role`, `bio` and `skills` for each. To use a real photo, save it under
`public/team/` and set `photo`:

```ts
{
  name: "Real Name",
  role: "Instructor",
  bio: "…",
  skills: ["Python", "Robotics"],
  photo: "/team/real-name.jpg",
}
```

Leaving `photo` out keeps the neutral placeholder illustration.

### Dates and format

`app/contact/page.tsx` has a `details` list. Two rows are marked
`pending: true` ("Dates & schedule", "Format & location") and render as a muted
chip. Replace the value and drop `pending` once they're confirmed.

## Design system

Tokens are defined in `app/globals.css` under `@theme`, which is what generates
the Tailwind utilities:

- **Neutrals** — `paper` (white), `cream` (off-white sections), `ink` / `ink-2` /
  `muted` (text), `line` / `line-strong` (borders)
- **Greens** — `sage-50…600` (soft secondary) and `forest-400…900` (primary;
  `forest-700` for buttons, `forest-800` for the dark bands)
- **Type** — Source Serif 4 for headings (`font-serif`), Inter for body
  (`font-sans`)

The site is light-theme only; there is no dark mode.

Shared building blocks live in `components/ui.tsx` (`Section`, `PageHeader`,
`SectionHeading`, `Card`, `FeatureCard`, `ButtonLink`, `ArrowLink`, `Chip`).
Line icons and the logo mark are in `components/icons.tsx`.

## Motion

Deliberately restrained:

- `Reveal` (`components/reveal.tsx`) fades a section up once as it scrolls into
  view, via an `IntersectionObserver`.
- Cards lift 2px on hover; buttons and links shift color.
- Smooth scrolling for in-page anchors.

All of it is wrapped in `prefers-reduced-motion: no-preference`, so a visitor who
has asked for less motion gets a static page. The reveal styles also depend on a
`js` class set by an inline script in `app/layout.tsx`, so content stays visible
without JavaScript.

The curriculum accordion uses native `<details>` elements — keyboard accessible
and functional with JavaScript disabled. "Expand all / Collapse all" is a
progressive enhancement on top.
