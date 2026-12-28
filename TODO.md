# TODO: what Assane needs to supply

`pnpm build` prints every `[TODO]` still visible on the site. Keep this list in sync with it.
The site shouldn't go live (manual deploy) until the **Before launch** section is done.

## Back to a portfolio (2026-12-27, PLAN.md D44)

This replaces every open item below about packages, prices, terms, Stripe, business-type pages,
WhatsApp and the contact form.

- [ ] **Before merging:** deactivate the 4 Stripe payment links and remove the terms URL in Stripe
      (Settings → Business → Public details). `/terms/` no longer exists.
- [ ] Approve the new copy, EN and FR: home, About, privacy (the French project descriptions are new)
- [ ] Turn off the Google Calendar booking page, and decide whether to keep the WhatsApp line
- [ ] Update the Facebook and Instagram pages, or close them. The site no longer links to them
- [ ] Optional: add newer projects, for example the prospecting tool (its repository is private)

## Before launch: done (confirmed by Assane on 2026-10-18; site live the same day)

### Contact facts (`src/config.ts`)

- [x] Email: `hello@assane-diallo.com` (set in `src/config.ts`). Never in the HTML; the "Email me" link is assembled in the browser. Mail only arrives once Email Routing is set up.
- [x] Booking link: set (Google Calendar appointment page)
- [x] WhatsApp number: switched to a separate line (`12109605715`)

### Isa's African Hair Braiding case study (`src/content/work/isa-african-hair-braiding.md`)

- [x] Before / what I did / booking (Telegram booking-request alerts) / 3-month results: filled in from your notes and her Google Business Profile performance screen
- [x] **Confirm the owner is OK with these numbers being public** (calls, directions, website clicks, views, search terms)
- [x] **Quote** from the owner, optional and only with permission
- [x] **Isa approved the exact wording** on 2026-10-21: the full quote (case study), the shortened cut (home page), and the French translation of both (`quote` in `src/content/work/{en,fr}/isa-african-hair-braiding.md`)
- [x] **Confirm** she's OK with the homepage screenshot of isabraiding.com (`src/assets/work/isa-braiding.png`, taken 2026-10-18)
- [x] Optional: a before/after comparison (e.g. calls in the 3 months after claiming vs. now) would make a stronger story than totals alone

### Djidiawax (`src/content/work/{en,fr}/djidiawax.md`), in progress

- [x] **Confirm the owner agreed** to be named and shown (case study marked "in progress", no numbers)
- [x] Results later: only numbers the owner approves, each with a source
- [x] Confirm the screenshot of djidiawax.com is OK (old `djidiawax.png`, replaced 2026-10-22, taken 2026-10-18)
- [ ] **Merge the relaunch PR only once the new shop is live** (planned for the weekend of 2026-10-24). Check that "How it went live" still matches what happened.
- [ ] Confirm she's OK with the before/after screenshots (`src/assets/work/djidiawax/`, taken 2026-10-22) and the speed figures (6–9 MB → about 0.6 MB, 127 → 73 files)
- [ ] After launch: re-measure page weight on the live shop, and add results she approves once there's enough data

### French version

- [x] **Review all French copy**: `src/i18n/fr.ts` and the `fr/` content files. Drafted by me for francophone owners in the US; US search examples stay in English ("braiding near me").

### Vertical pages

- [x] Booking line on vertical pages: kept generic ("A booking link that works on a phone")

### About page (`src/pages/about.astro`)

- [x] Your own words on why this work matters (EN and FR), shown as the last About paragraph

### Copy to approve

Everything I wrote that isn't word-for-word from your `site-copy.md`:

- [x] Home, **"Who this is for"** section (the spec asked for it; your copy doc didn't have it)
- [x] Home, **services heading** changed from "One clear package, done for you" to **"What I set up for you"**, since there are now two packages. There's also a note that the website and search pages come with Profile + Website.
- [x] Home, **pricing section**: heading "Prices", intro line, tier summaries ("For businesses that don't need a website yet." / "Everything in Google Profile, plus…")
- [x] Home, **FAQ**: the "What does it cost?" answer is generated from the prices; "Is there a contract?" is new; "Do you work with businesses outside your city?" now says "anywhere in the US"
- [x] Home, **hero illustration** of a Google listing for "Your business name" (captioned as an illustration). It shows five decorative stars with no rating number.
- [x] **/for/restaurants/**: all copy (follows your vertical template)
- [x] **/for/braiding-salons/**: "knotless braids in [TODO: city]" became "in your city" (you serve the whole US)
- [x] **/about/**: the English and French paragraphs (built only from approved facts)
- [x] **/work/**: intro line; **/engineering/**: lightly edited from your old portfolio (YoBool now also mentions auth, Stripe Connect and the React Native app, from your resume)
- [x] **OG image** text (`scripts/generate-og.ts`)

### Broader positioning (2026-10-27, PLAN.md D21–D23)

Everything below is my draft. Approve or change it before merging:

- [ ] **Positioning line** (EN and FR): home and footer say "small businesses in the US"; the African-owned focus stays on About, the braiding/restaurant pages and social (PLAN.md D24). Approve the wording.
- [ ] **About**, new paragraph: "My focus is African-owned businesses. I share the culture, so we start on the same page." (no birthplace claim)
- [ ] **New prices**: Get Found $300 setup (standard $450), Get Booked $650 (standard $1,000); monthly $79 / $129 (standard $99 / $179), included in the package, cancel anytime. Check the FAQ, pricing notes and step 3 wording.
- [ ] **2 new business-type pages**, EN and FR (`src/content/verticals/{en,fr}/`): home services, auto repair. Check each "What I won't do" promise is one you'll keep.
- [ ] **Business types page** (`/for/`, `/fr/pour/`): heading, intro and "Don't see your kind of business?" line
- [ ] **Held until a credential-check process exists**: home health care, clinics & med spas, daycares, tax & immigration (drafts on branch `parked/credentialed-verticals`). The check is drafted in PLAN.md §12 (D43): approve or edit it, then un-park one type at a time (guide and FAQ first).
- [ ] **Monthly scope and hosting (PLAN.md D25)**: check the monthly lists on both price cards, the new notes, the two new FAQ answers ("What do you do every month?", "If I cancel, do I keep my website?") and the terms changes (hosting, 30-day handover, upgrade credit, 2-business-day requests), EN and FR
- [x] **Stripe catalog (PLAN.md D25)**: product descriptions and upgrade-credit coupons, live and test (2026-10-30)
- [ ] **Upgrade flow**: run the Get Found → Get Booked upgrade once in test mode (STRIPE-SETUP.md) before the first real one
- [ ] **Accountant**: Get Booked monthly now includes hosting; kept on Website Data Processing (same Texas tax as Website Hosting, see STRIPE-SETUP.md). Confirm with the data-processing vs advertising question
- [ ] **Client sites**: add click tracking for the call, WhatsApp and booking buttons (for the Get Booked report), and keep one private repo per client so a handover is one export
- [x] **Review requests and $199 (PLAN.md D29)** (approved 2026-11-05): approve the new monthly item, the QR code in the setup kit and the payback line (EN and FR)
- [x] **Price cards (PLAN.md D30)** (approved 2026-11-05): approve the outcome titles and lines, the new taglines, the shorter promises and the "Start with …" buttons (EN and FR)
- [x] **Stripe, Get Booked standard monthly $179 → $199** (2026-11-05, live and test): new price with the lookup key, $179 archived, new standard payment link `…oc05` (old `…oc03` deactivated), Get Found monthly description lists review requests
- [ ] **Sales message (PLAN.md D36)**: approve the new hero subhead and footer tagline (EN and FR)
- [ ] **Services grouped (PLAN.md D37)**: approve the three group headings and their one-line intros (EN and FR)
- [ ] **Business-type pages and About (PLAN.md D42)**: approve the 4 trade questions and answers on each business-type page (`faq` in `src/content/verticals/{en,fr}/*.md`) and About's "How I work" list (EN and FR)
- [ ] Update your own `site-copy.md` once approved, so it stays the source of truth

### Vertical guides (PLAN.md D34, outlines in GUIDES.md)

- [x] **Approve the approach** (2026-11-12): guides for each vertical instead of a blog, at `/for/<vertical>/guide/`
- [x] **Restaurant guide** (approved 2026-11-12, EN and FR): `src/content/guides/{en,fr}/restaurants.md`, sources in `research/restaurants.md`. Next check due 2027-11 (yearly), or sooner if Google changes ordering, menus or reviews
- [x] **Home services guide** (approved 2026-11-12, EN and FR): `src/content/guides/{en,fr}/home-services.md`, sources in `research/home-services.md`. Next check due 2027-11 (yearly), or sooner if Google changes service areas, Local Services Ads or automated calls
- [x] **Auto repair guide** (approved 2026-11-12, EN and FR): `src/content/guides/{en,fr}/auto-repair.md`, sources in `research/auto-repair.md`. Next check due 2027-11 (yearly), or sooner if Google changes services, categories or automated calls
- [x] **Braiding salons guide** (approved 2026-11-12, EN and FR): `src/content/guides/{en,fr}/braiding-salons.md`, sources in `research/braiding-salons.md`. Next check due 2027-11 (yearly), or sooner if Google changes bookings, categories or address rules
- [ ] After both ship: use the guide link in outreach and compare reply rates in prospector

### Hosting, domain and email (status in DOMAIN-SETUP.md)

- [x] **Zoho Mail** for <hello@assane-diallo.com> (Cloudflare forwarding removed 2026-10-18; mail bounces until Zoho's MX records are added)
- [x] One DMARC record (Cloudflare reporting, `p=none`)
- [x] workers.dev subdomain `assane-diallo`
- [x] API token secret set; preview live at <https://assane-diallo.assane-diallo.workers.dev>
- [x] Review the preview URL, then say "go live" (custom domain, www redirect, github.io redirect, merge)
- [x] Spaceship: 2FA, WHOIS privacy, registrar lock, auto-renew (renews 2027-10-18)

### Infrastructure

- [x] Go-live approval. Then add the `push` trigger to `deploy.yml` if you want automatic deploys.

## Optional (the site works without these)

- [ ] **Contact form**: pick Formspree, Web3Forms or Basin and set the repo variable `PUBLIC_FORM_ENDPOINT`. (The markup uses Formspree field names `_gotcha`/`_next`; tell me if you pick another service.) The privacy page then lists the form automatically; add the chosen service to its "Services involved" list.
- [x] **Privacy note** (`/privacy/`, `/fr/confidentialite/`, added 2026-10-19): what the site and each contact channel collect, use, 12-month retention for non-clients, deletion on request. Text in `src/i18n/{en,fr}.ts` → `privacy`; update the date in `src/components/views/Privacy.astro` whenever it changes. Not legal advice; have it reviewed if the business grows.
- [ ] **Analytics**: Cloudflare Web Analytics (recommended, free, cookieless). Set `PUBLIC_ANALYTICS=cloudflare` and `PUBLIC_CF_BEACON_TOKEN`.
- [x] Photo of you: on /about/ and the home page (added 2026-10-18)
- [ ] **More case studies** as founding clients finish. The home page shows only case studies with approved results (no empty cards); with a single one, its numbers fill the row.
- [ ] **After the first 3 paying clients log real hours** (playbook freeze, 2026-11-14): revisit a geo-grid rank tool for before/after report maps, and paid citation building (about $2 each) to speed up the listings setup. Ideas from the BrightLocal comparison, 2026-11-17.
- [ ] **Languages**: anything besides English and French (e.g. Wolof)?
- [ ] **Canada / France**: deferred. France would need a French legal notice page (mentions légales) and EUR (HT) prices.
- [ ] **Old resume PDF**: removed from the site, but it's still in git history, which is public on GitHub (it has your phone number). Rewriting history is a separate decision.
