import type { APIRoute } from "astro";
import { locales, xDefaultOf } from "../i18n/index.ts";
import { getPageGroups } from "../lib/routes.ts";

export const GET: APIRoute = async ({ site }) => {
  const abs = (path: string) => new URL(path, site).href;
  const urls = (await getPageGroups()).flatMap(({ paths, lastmod }) => {
    const versions = locales.flatMap((locale) => {
      const path = paths[locale];
      return path ? [{ locale, href: abs(path), lastmod: lastmod[locale] }] : [];
    });
    // Each language version is its own <url>, listing every version (itself included) and
    // x-default, the same set as the page's own hreflang tags in Base.astro.
    const xDefault = xDefaultOf(versions);
    const links =
      versions.length > 1
        ? [...versions, ...(xDefault ? [{ ...xDefault, locale: "x-default" }] : [])]
            .map((v) => `<xhtml:link rel="alternate" hreflang="${v.locale}" href="${v.href}"/>`)
            .join("")
        : "";
    return versions.map(
      (v) =>
        `<url><loc>${v.href}</loc>${v.lastmod ? `<lastmod>${v.lastmod}</lastmod>` : ""}${links}</url>`,
    );
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
