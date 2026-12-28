import { SITE_NAME, SITE_URL, site } from "../config.ts";
import { getDictionary, type Locale, locales, staticRoutes } from "../i18n/index.ts";

const abs = (path: string) => new URL(path, SITE_URL).href;
const personId = `${SITE_URL}/#person`;

/** Schema.org Person for Assane: the home and about pages, and the author of articles. */
export const personSchema = {
  "@type": "Person",
  "@id": personId,
  name: SITE_NAME,
  url: `${SITE_URL}/about/`,
  jobTitle: "Software engineer",
  knowsLanguage: ["en", "fr"],
  sameAs: [site.social.linkedin, site.social.github],
};

/** WebSite: tells Google the site's name for search results. Home page only. */
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: new URL(SITE_URL).hostname,
  url: `${SITE_URL}/`,
  inLanguage: [...locales],
  publisher: { "@id": personId },
};

/** Article written by Assane (guides, case studies). Dates are YYYY-MM-DD. */
export function articleSchema(a: {
  headline: string;
  description: string;
  path: string;
  locale: Locale;
  image?: string | undefined;
  datePublished?: Date | undefined;
  dateModified?: Date | undefined;
}): Record<string, unknown> {
  const day = (d?: Date) => d?.toISOString().slice(0, 10);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.headline,
    description: a.description,
    url: abs(a.path),
    inLanguage: a.locale,
    ...(a.image && { image: abs(a.image) }),
    ...(a.datePublished && { datePublished: day(a.datePublished) }),
    ...(a.dateModified && { dateModified: day(a.dateModified) }),
    author: personSchema,
    publisher: { "@id": personId },
  };
}

/** BreadcrumbList from root-relative paths: this locale's home page first, then `crumbs`, this page last. */
export function breadcrumbSchema(
  locale: Locale,
  crumbs: { name: string; path: string }[],
): Record<string, unknown> {
  const all = [
    { name: getDictionary(locale).caseStudy.home, path: staticRoutes.home[locale] },
    ...crumbs,
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}
