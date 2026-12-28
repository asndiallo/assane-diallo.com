/**
 * Link-preview images (Open Graph, 1200×630 PNG): which pages get their own card, what it says,
 * where it's served, and its alt text. Drawing lives in og-render.ts (build time only), so pages
 * that only need the URL and the alt text don't load the renderer.
 */
import type { CollectionEntry } from "astro:content";
import { getDictionary, type Locale } from "../i18n/index.ts";
import { entryLocale, entryPath } from "./content.ts";

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

/** Where a page's own preview image is served: /for/auto-repair/ → /og/for/auto-repair.png. */
export const ogImagePath = (pagePath: string): string =>
  `/og/${pagePath.replace(/^\/|\/$/g, "") || "home"}.png`;

/** The URL segment ogImagePath() builds for a page, as the [...slug] endpoint receives it. */
export const ogImageSlug = (pagePath: string): string =>
  ogImagePath(pagePath).replace(/^\/og\/|\.png$/g, "");

// A type, not an interface: Astro passes it as page props, which must be a plain record.
export type OgCard = {
  /** Short line above the title: the business type, or "Free guide". */
  kicker?: string;
  title: string;
  /** One line under the title (the default card's promise). */
  subtitle?: string;
};

/** Each page's card, in one place: the image endpoint draws it, the page describes it (alt). */
export const ogCards = {
  home: (locale: Locale): OgCard => {
    const t = getDictionary(locale);
    return { title: t.home.hero.h1, subtitle: t.home.meta.ogSubtitle };
  },
  vertical: (entry: CollectionEntry<"verticals">): OgCard => ({
    kicker: entry.data.name,
    title: entry.data.h1,
  }),
  guide: (entry: CollectionEntry<"guides">): OgCard => ({
    kicker: getDictionary(entryLocale(entry)).vertical.guideLabel,
    title: entry.data.h1,
  }),
};

/** The card's words, as alt text: the image says nothing else. */
export const ogCardAlt = ({ kicker, title, subtitle }: OgCard): string =>
  [kicker && `${kicker}:`, title, subtitle].filter(Boolean).join(" ");

/** Props for Base/Page: the page's own preview image and its alt text. */
export const ogProps = (pagePath: string, card: OgCard) => ({
  ogImage: ogImagePath(pagePath),
  ogImageAlt: ogCardAlt(card),
});

/** The pages that get their own card. Case studies use their client's screenshot instead. */
export const ogPages = (
  verticals: CollectionEntry<"verticals">[],
  guides: CollectionEntry<"guides">[],
  homes: readonly { locale: Locale; path: string }[],
): { path: string; card: OgCard }[] => [
  ...homes.map(({ locale, path }) => ({ path, card: ogCards.home(locale) })),
  ...verticals.map((e) => ({ path: entryPath("verticals", e), card: ogCards.vertical(e) })),
  ...guides.map((e) => ({ path: entryPath("guides", e), card: ogCards.guide(e) })),
];
