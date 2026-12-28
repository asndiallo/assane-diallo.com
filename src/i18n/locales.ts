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

/** Fixed pages. */
export const staticRoutes = {
  home: { en: "/", fr: "/fr/" },
  work: { en: "/work/", fr: "/fr/realisations/" },
  about: { en: "/about/", fr: "/fr/a-propos/" },
  privacy: { en: "/privacy/", fr: "/fr/confidentialite/" },
  checklist: { en: "/google-checklist/", fr: "/fr/checklist-google/" },
  reviewLink: { en: "/google-review-link/", fr: "/fr/lien-avis-google/" },
  resources: { en: "/resources/", fr: "/fr/ressources/" },
} as const satisfies Record<string, Alternates>;

/** URL prefix for content collections, per locale. Entry slugs are appended. */
export const collectionBase = {
  work: staticRoutes.work,
  /** /for/<type>/guide/: the business-type pages are gone (PLAN.md D44), the guide URLs stay. */
  guides: { en: "/for/", fr: "/fr/pour/" },
} as const satisfies Record<string, Record<Locale, string>>;
