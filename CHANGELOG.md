# Changelog

Notable changes to assane-diallo.com: what visitors see, what the site promises, and how it's
built and shipped. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
The site deploys continuously from `develop`, so releases are dated, not versioned.

Every pull request adds a line under **Unreleased**. When it ships, the section gets the
merge date.

## [Unreleased]

### Changed

- The site is a software engineering portfolio again (PLAN.md D44). The home page shows projects,
  client work and contact by email, now in French too; `/engineering/` redirects to it. About and
  the privacy page are rewritten to match, and structured data describes a person, not a business.
- Guides, the checklist and the review-link page keep their URLs, without the check-up offer.
- Dependabot opens its version updates monthly instead of weekly.

### Removed

- Packages, prices, terms, business-type pages (each redirects to its guide), and the WhatsApp,
  booking, contact form, Facebook and Instagram links.

### Added

- PLAN.md §12 and D43: the credential check each client in a held business type (home health
  care, clinics & med spas, daycares, tax & immigration) must pass, with the official lookup for
  each. Nothing published changes.

- Per-page link previews: each business type and each guide gets its own 1200×630 card (its
  title, the business type or "Free guide", the map pin), drawn at build time with satori and
  resvg from bundled open-licence fonts. Other pages share a card per language, so French pages
  now preview in French. `og:image:alt` and `twitter:image:alt` on every page; guides' Article
  markup gets the image too.

- Business-type pages (EN and FR): the steps and prices from the home page, 4 questions owners
  in that trade ask (drawn from the guide) beside a short card for the guide, and one
  closing call to action on the brand band. FAQPage markup here and on the home FAQ. About: a
  "How I work" checklist built from promises the site already makes, and links to client work,
  free resources, software work, LinkedIn and GitHub under the photo (PLAN.md D42).

- Technical SEO quick wins: the home page's "Who this is for" section links each business-type
  page directly. Guides and case studies get `datePublished` in their Article markup, from a
  `published` date in the frontmatter (taken from git history: guides 2026-11-12, case studies
  2026-10-18). The `/for/`, `/work/` and `/resources/` hubs, the checklist and the review link
  page get a `BreadcrumbList`. The sitemap lists `x-default` like each page's own hreflang tags,
  and a smoke test now checks that the two match.

- `/engineering/`: Zapitch, an open-source Android TV media player, leads "Some things I've
  built" with a link to its code; AIclinix moves to "Earlier projects".
- Cloudflare free-plan review, logged in DOMAIN-SETUP.md: Certificate Transparency Monitoring,
  Speed Brain, 0-RTT, email notifications, DMARC at `p=quarantine; pct=25`, and why there is
  no CAA record.

- Free resources page (EN and FR) at `/resources/` and `/fr/ressources/`: the Google checklist,
  the review link page and every guide, one card each, with a check-up CTA. The footer's Free
  resources column drops from 6 links to 3 (checklist, review link, "All free guides and
  tools"); guides are no longer listed one by one there (PLAN.md D41, amends D34).
- TODO.md: a reminder to revisit a geo-grid rank tool and paid citation building after the
  first 3 paying clients log real hours (playbook freeze).
- Google profile checklist (EN and FR): a fifth group, "What AI assistants like ChatGPT say
  about you": ask ChatGPT what customers would ask and fix wrong details at the source, and
  claim an existing ChatGPT listing (free; it doesn't make ChatGPT recommend you more). The
  score bands follow the new total (PLAN.md D40).
- Free resource (EN and FR): "Your Google review link and QR code" at `/google-review-link/`
  and `/fr/lien-avis-google/`. Google's own steps to get the link and QR code (no tool or app
  needed), where to use them, a message to copy, and Google's review rules, each sourced to
  Google's help pages. Linked from the footer (PLAN.md D39).
- Smoke tests: every built page is in the sitemap or marked noindex; internal links use the
  final URL (trailing slash, not a `_redirects` source). Description limit in the tests is now
  155, matching CLAUDE.md; the French about description is trimmed to fit ("français, anglais"). CLAUDE.md gains the matching rules for new pages and structured data.
- Structured data: a `WebSite` entity on the home page (the site name Google shows in results);
  `Service` + `BreadcrumbList` on each business type page (replacing a repeated
  `ProfessionalService`); `Article` (author, image) on case studies. Shared builders in
  `src/lib/schema.ts`; a smoke test checks them.
- Sitemap: `<lastmod>` for case studies, business types and guides, from the last commit of
  each page's markdown file. Left out for static pages and shallow clones (CI now fetches full
  history for the deployed build).
- FAQ (EN and FR): "Will this help me show up on ChatGPT?" adds that I help owners claim
  an existing ChatGPT listing (Business Hub, free, their own account), and that claiming doesn't
  make ChatGPT recommend them more (PLAN.md D38).
- Footer: a "Free resources" column with the Google profile checklist (moved from Services)
  and every guide, each by name, so every page links to them (PLAN.md D34).
- FAQ (EN and FR): "What if something goes wrong?": wrong edits reverted, same-day word on a
  suspension with the appeal included, and a domain-expiry warning at least
  `domainWarningDays` (60) days ahead (PLAN.md D35).
- Auto repair guide (EN and FR) at `/for/auto-repair/guide/` and `/fr/pour/garages/guide/`,
  linked from the auto repair page, with its research notes in `research/auto-repair.md`
  (PLAN.md D34).
- Braiding salons guide (EN and FR) at `/for/braiding-salons/guide/` and
  `/fr/pour/salons-de-tresses/guide/`, linked from the braiding salons page, with its research
  notes in `research/braiding-salons.md` (PLAN.md D34).
- Home services guide (EN and FR) at `/for/home-services/guide/` and
  `/fr/pour/depannage-et-entretien/guide/`, linked from the home services page, with its
  research notes in `research/home-services.md` (PLAN.md D34).
- Plan: guides for each kind of business instead of a blog (PLAN.md D34), with outlines for
  the restaurant and home services guides in GUIDES.md. Nothing published yet.
- Restaurant guide (EN and FR) at `/for/restaurants/guide/` and `/fr/pour/restaurants/guide/`,
  linked from the restaurant page, with Article and breadcrumb structured data and a
  "last checked" date. A `guides` collection serves it under its business type (PLAN.md D34).

### Changed

- Review copy (EN and FR): the review kit is "for every customer" and the checklist says to ask
  every customer, not only "happy customers": asking only happy ones is against Google's rules.
- Home hero subhead and footer tagline (EN and FR) now say the sales message: get found, earn
  trust, and make it easy to call or book, instead of listing services (PLAN.md D36).
- Home "What I set up for you" (EN and FR): the setup work is grouped under the three steps of
  the sales message (customers find you, trust what they see, call or book in one tap), each
  with a one-line intro (PLAN.md D37).
- Header (EN and FR): the nav is now Who I help, Prices, Client work, About (Contact goes: the
  new "Free check-up" WhatsApp button covers it, icon-only on phones). Links are plain ink with a
  green underline on the current section and 44px-tall tap targets. The three-button theme
  switch becomes one button that cycles system, light and dark. One row from `lg`, two below.
- Guides (all four, EN and FR) are easier to scan, with no content cut: an "In 30 seconds"
  summary, a labelled drawing of a Google listing, jump links ("On this page", a sidebar on
  wide screens), a "Do this" box opening each section, the evidence in "What I saw" boxes, and
  the sources as numbered notes listed at the end. The schema requires the summary and the
  listing, and a smoke test checks every guide keeps this shape.
- French home services page and guide renamed from « Dépannage et entretien »
  (`/fr/pour/depannage-et-entretien/`) to « Services à domicile » (`/fr/pour/services-a-domicile/`):
  repair and maintenance left out cleaners and handymen. The old URLs are 301 redirects.
- Restaurant and home services guides (EN and FR): the review section now also covers the
  FTC's rule on reviews (fake reviews, paying for positive ones, insiders, relatives),
  like the auto repair and braiding guides. The link check skips ftc.gov, whose bot
  protection blocks CI.
- Offer: the home hero and meta name ChatGPT next to Google; the free check-up looks at what
  ChatGPT says about the business; both packages add a quarterly check of what ChatGPT says,
  in the report; a new FAQ says no one can promise what an AI will say; the check-up button
  and WhatsApp message drop "Google" (EN and FR, PLAN.md D33).
- Dependencies: astro 7.4.7, markdown-satteri 0.4.7, Tailwind 4.3.4, Biome 2.6.5, Wrangler
  4.156.1. A pnpm override keeps rolldown's optional wasm binding off the @emnapi 2.0 beta,
  which broke `astro check`; Markdown files gain a blank line before lists (Biome).
- Dependencies: astro 7.5.2. The packages behind `astro check` (`@astrojs/language-server` 2.17.5,
  `astro2tsx` 0.1.6) now bring their own matching @emnapi pair, so the rolldown override is gone.
- Dependencies: Biome 2.6.7, Lighthouse CI and Playwright (dev group). Biome now indents
  task-list continuation lines past the checkbox, so `STRIPE-SETUP.md` is reformatted.
- Prices: both packages now include a monthly reminder to ask for reviews, with new reviews
  counted in the report; the setup review kit adds a QR code; Get Booked's standard monthly
  price goes from $179 to $199; the pricing section adds a line on judging the price by what
  one new customer is worth (EN and FR, PLAN.md D29).
- Price cards lead with 3–4 outcomes and a WhatsApp button per package; the full task lists
  sit behind "See everything I do", and Get Booked comes first on phones (PLAN.md D30).
- Each price card opens with an illustration of what it makes: the hero's Google listing, plus
  a phone showing the website for Get Booked. The hero and the cards share one listing
  component (PLAN.md D31).
- `pnpm check` runs Lighthouse in parallel shards with one run per page (about 2 min instead
  of 15), and the link check before it. CI still gates on the median of 3 runs.

### Added

- Free Google profile checklist page (EN and FR, linked from the footer): 19 checks, the
  "Fix first" ones flagged, and a live score as you tick (PLAN.md D32).
- Terms: "If Google suspends your profile" (EN and FR): the appeal is included, and the monthly
  price is paused or keeps running depending on the cause and the package.
- Hero listing: the search and category fade once through hair salon, auto repair, plumber and
  restaurant, then rest on hair salon. Size reserved (no layout shift), still for reduced motion.
- Terms of service page (`/terms/`, `/fr/conditions/`), linked in the footer: billing, cancelling
  at the end of the paid month, setup refunds, client accounts, no ranking guarantees. The billing
  runbook lists the Stripe steps that link to it (public details, invoice footer, payment links).
- Billing runbook (`STRIPE-SETUP.md`): Stripe catalog, quote-to-subscription flow, tax and
  Dashboard settings. No code or keys on the site.
- Texas sales tax section in the billing runbook: tax codes per product, registration from
  2026-11-01, filing notes.
- Business-types page (`/for/`, `/fr/pour/`) listing every business type as a card.
- Business-type pages, in English and French: home services and auto repair.
- This changelog and a pull request template.

### Changed

- Hosting promise (EN and FR, prices, FAQ, terms): a Get Booked site runs on a free hosting
  account in the client's name, so nothing moves when they leave; they get the
  files and my access is removed.
- Monthly profile upkeep now reads "hours, photos and services kept right" (EN and FR,
  prices and FAQ): Google retired the Business Profile Q&A section, so it's no longer promised.
- Packages: each monthly price now lists the work it pays for (Google posts, review replies,
  profile upkeep, Apple Maps/Bing/Yelp checks, the report; Get Booked adds hosting, monthly
  edits, a quarterly local page, Search Console, button clicks in the report and a quarterly
  call). Get Booked is marked "Recommended" and lists only what it adds to Get Found. New FAQ
  answers and terms: small requests in 2 business days, upgrade credit, hosting included for
  sites I build, and a free move of the site within 30 days when a client leaves (PLAN.md D25).
- Prices section redesign: the monthly price leads, setup items fold into a "What the setup
  includes" toggle, list items are shorter, and the notes become four promise tiles.
- FAQ: "How is this different from an agency?", answered with how I work, no competitor prices.
- Positioning: the home page (meta description, hero, "Who this is for") and the footer say "small
  businesses in the US" without naming a community, in English and French. The African-owned
  focus stays on About, the braiding and restaurant pages, and Isa's case study (PLAN.md D24).
  The hero's example listing is a plumber (was a braiding salon).
- Home copy, more personal (English and French): the hero names what goes wrong on Google
  (hours, photos, booking link), the check-up gives the top three fixes even if you don't hire me,
  setup promises a heads-up before any delay, and "Who I am" opens with how the work started.
- Isa's case study: the headline reads "calls from her Google profile" (not "from Google"), and a
  new `resultsNote` field says, wherever the numbers appear, that there's no "before" to compare.
- Biome 2.6 formats Markdown too, with frontmatter parsing on (without it, frontmatter is read as
  Markdown and rewritten). One-time reformat of the docs and content; the built site is unchanged.
  `pnpm-lock.yaml` is excluded as a generated file.
- CI: Lighthouse runs beside the tests, split across 4 parallel jobs (still every page, 3 runs
  each), and Playwright no longer installs system packages from apt. Checks take about 5 minutes
  instead of 16+; a slow apt mirror had pushed a Dependabot PR past the 20-minute limit. Checkouts
  no longer keep the token on disk.
- Billing runbook: profile and monthly products use Website Data Processing (`txcd_10701300`)
  instead of Data Processing (same Texas tax); terms checkbox live on the payment links.
- Privacy: a "When you hire me" section (Stripe billing, manager access to the client's accounts),
  billing records kept as tax law requires, Stripe in the list of services.
- Positioning: local SEO for small businesses in the US, with a focus on African-owned businesses
  (was: African-owned businesses only). Home, About, client work, footer and share image, in
  English and French.
- Pricing: founding prices Get Found $300 setup + $79 a month, Get Booked $650 + $129 a month
  (standard $450 + $99 and $1,000 + $179). The setup is paid once; monthly updates and the report
  are part of the package, cancel anytime.
- Footer: links grouped into Services and About columns, with one "Business types" link
  instead of one link per business type.
- Home "Who this is for": links to the new business-types page instead of listing every type.

### Fixed

- Link check: a 429 (Too Many Requests) is now a warning, not a failure. LinkedIn rate-limits
  CI runners because its link is on every page, which failed `develop` at random.
- Home services and auto repair guides (EN and FR): the "automated calls and texts" citation
  points at Google's current article (7690269); the old ID only worked through a redirect.
- Guides (EN and FR): on tablets and desktops, "Directions" no longer spills out of its button
  in the listing drawing, which gets a wider column (22rem, side by side from `md`).
- Home hero: each search is now typed into the search box (with a caret), then the listing
  category slides in to answer it. Nothing crossfades any more, so the text is never
  semi-transparent and PageSpeed's contrast audit no longer fails mid-change.
- `pnpm lhci:local` finds its results again after @lhci/cli 0.16 changed its report file
  names (lhr-<time>-<random>.json); the merge accepts both formats. CI was not affected.
- `pnpm lhci:local` no longer loses results: each parallel shard collects in its own folder
  before the merge (results saved in the same millisecond used to overwrite each other).
- Client work: every card in the first row loads eagerly (Djidiawax was lazy but above the
  fold on desktop); the main image on client work and case study pages gets
  `fetchpriority="high"`.
- Dev tools: 5 Dependabot advisories closed (minimatch, glob, basic-ftp; none ship in the
  site). Lighthouse's Sentry updated within range; scoped pnpm overrides move linkinator to
  glob 14 and get-uri to basic-ftp 6 until their parents catch up.

### Removed

- `public/og-default.png`, `scripts/generate-og.ts` and `pnpm og`: preview cards are now built
  with the site.

## 2026-10-25

### Fixed

- Djidiawax case study: who can leave a review on the store (#24).

## 2026-10-24

### Added

- Djidiawax rebuild case study, marked "In progress" (#21).

## 2026-10-23

### Changed

- Home: case study proof and the WhatsApp button placed where phone visitors decide (#22).

### Removed

- Proof line in the hero, until there are clients outside the family (#23).

## 2026-10-21

### Added

- Isa's testimonial on her case study and the home page, with the family disclosure (#20).
- Instagram and Facebook links in the footer; separate `sameAs` for the person and the
  business (#18).

### Fixed

- Link check skips Instagram and Facebook, which block bots (#19).
- Markdown lint violations (#17).

## 2026-10-19

### Added

- Privacy note in English and French (#15).
- Cloudflare Web Analytics beacon, cookieless, shipped in the build (#8, #9).
- Dependabot, actions pinned to commit SHAs, security policy, Workers Logs (#7).

### Fixed

- Theme toggle layout shift (CLS 0.139 → 0) and a French hero agreement (#14).
- Redirect test compares paths directly, fixing code scanning alert #1 (#12).
- Tests no longer list the personal phone number (#6).

### Documentation

- DNSSEC active; security hardening status (#11, #13).

## 2026-10-18

### Added

- Site rebuilt as a bilingual (English/French) local SEO offer site with Astro, deployed on
  Cloudflare Workers (#1).
- A single case study shows as one wide panel (#3).

### Changed

- Packages renamed Get Found / Get Booked; GitHub Pages dropped (#5).
- Lighthouse CI asserts on the median of 3 runs (#4).

### Fixed

- Domain check resolves relative redirect locations; go-live recorded (#2).

[Unreleased]: https://github.com/asndiallo/assane-diallo.com/compare/044f4fb...develop
