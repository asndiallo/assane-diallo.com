export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** A page's URL in each locale it exists in. hreflang, the sitemap and the language switch read this. */
export type Alternates = Partial<Record<Locale, string>>;

/** The x-default hreflang target among a page's versions: the default locale, else the first. */
export const xDefaultOf = <T extends { locale: Locale }>(versions: T[]): T | undefined =>
  versions.find((v) => v.locale === defaultLocale) ?? versions[0];

export const localeMeta = {
  en: { name: "English", ogLocale: "en_US" },
  fr: { name: "Français", ogLocale: "fr_FR" },
} as const satisfies Record<Locale, { name: string; ogLocale: string }>;

/** Fixed pages. A page missing a locale (engineering) simply has no translation. */
export const staticRoutes = {
  home: { en: "/", fr: "/fr/" },
  work: { en: "/work/", fr: "/fr/realisations/" },
  verticals: { en: "/for/", fr: "/fr/pour/" },
  about: { en: "/about/", fr: "/fr/a-propos/" },
  thanks: { en: "/thanks/", fr: "/fr/merci/" },
  privacy: { en: "/privacy/", fr: "/fr/confidentialite/" },
  terms: { en: "/terms/", fr: "/fr/conditions/" },
  checklist: { en: "/google-checklist/", fr: "/fr/checklist-google/" },
  reviewLink: { en: "/google-review-link/", fr: "/fr/lien-avis-google/" },
  resources: { en: "/resources/", fr: "/fr/ressources/" },
  engineering: { en: "/engineering/" },
} as const satisfies Record<string, Alternates>;

/** URL prefix for content collections, per locale. Entry slugs are appended. */
export const collectionBase = {
  work: staticRoutes.work,
  verticals: staticRoutes.verticals,
  guides: staticRoutes.verticals,
} as const satisfies Record<string, Record<Locale, string>>;
