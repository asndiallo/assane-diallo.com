import type { APIRoute, GetStaticPaths } from "astro";
import { locales, staticRoutes } from "../../i18n/index.ts";
import { getVisible } from "../../lib/content.ts";
import { type OgCard, ogImageSlug, ogPages } from "../../lib/og.ts";
import { renderOgImage } from "../../lib/og-render.ts";

/** One link-preview PNG per page that has its own card (see ogPages in src/lib/og.ts). */
export const getStaticPaths = (async () => {
  const homes = locales.map((locale) => ({ locale, path: staticRoutes.home[locale] }));
  const pages = ogPages(await getVisible("verticals"), await getVisible("guides"), homes);
  return pages.map(({ path, card }) => ({ params: { slug: ogImageSlug(path) }, props: card }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<OgCard> = async ({ props }) =>
  new Response(await renderOgImage(props), { headers: { "Content-Type": "image/png" } });
