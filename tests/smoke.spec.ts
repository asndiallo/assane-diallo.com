import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { type BrowserContext, expect, type Page, test } from "@playwright/test";
import { SITE_URL as SITE } from "../src/config.ts";

/**
 * Cloudflare's analytics beacon ships in every page. Tests answer it locally with an empty
 * script, so they never wait on (or fail because of) Cloudflare's servers.
 */
const stubAnalytics = (context: BrowserContext) =>
  context.route(/cloudflareinsights\.com/, (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "" }),
  );

test.beforeEach(async ({ context }) => {
  await stubAnalytics(context);
});

/** Indexable pages come from the sitemap, so new pages are covered automatically. */
async function sitemapPaths(page: Page): Promise<string[]> {
  const res = await page.request.get("/sitemap.xml");
  expect(res.ok()).toBe(true);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1] ?? "").pathname);
}

/** Width and height from a PNG's header (IHDR), without an image library. */
const pngSize = (png: Buffer): [number, number] => [png.readUInt32BE(16), png.readUInt32BE(20)];

/** Business-type pages (/for/<type>/, /fr/pour/<type>/), from the sitemap. */
async function businessTypePaths(page: Page): Promise<string[]> {
  return (await sitemapPaths(page)).filter((p) => /^\/(fr\/pour|for)\/[^/]+\/$/.test(p));
}

/** Every built HTML page, as its URL path and contents (dist/ is what deploys). */
function builtPages(): { path: string; html: string }[] {
  const dist = "dist";
  return readdirSync(dist, { recursive: true, encoding: "utf8" })
    .filter((f) => f.endsWith(".html"))
    .map((f) => ({
      path: `/${f.replace(/(^|\/)index\.html$/, "$1")}`,
      html: readFileSync(join(dist, f), "utf8"),
    }));
}

test("sitemap lists the core pages", async ({ page }) => {
  const paths = await sitemapPaths(page);
  for (const path of [
    "/",
    "/work/",
    "/about/",
    "/engineering/",
    "/for/",
    "/fr/",
    "/fr/realisations/",
    "/fr/a-propos/",
    "/fr/pour/",
  ]) {
    expect(paths).toContain(path);
  }
  expect(paths.filter((p) => p.startsWith("/for/")).length).toBeGreaterThanOrEqual(2);
  expect(paths.filter((p) => p.startsWith("/fr/pour/")).length).toBeGreaterThanOrEqual(2);
  expect(paths).not.toContain("/thanks/");
  expect(paths).not.toContain("/fr/merci/");
});

test("the business-types page links every business type, and the footer links to it", async ({
  page,
}) => {
  const paths = await sitemapPaths(page);
  for (const index of ["/for/", "/fr/pour/"]) {
    // One level below the index: the business types, not their guides.
    const expected = paths
      .filter((p) => p.startsWith(index) && p !== index && !p.slice(index.length, -1).includes("/"))
      .sort();
    await page.goto(index);
    const linked = await page
      .locator("main li h2 a")
      .evaluateAll((links) => links.map((a) => new URL((a as HTMLAnchorElement).href).pathname));
    expect(linked.sort(), index).toEqual(expected);
    await expect(page.locator(`footer a[href="${index}"]`), index).toHaveCount(1);
  }
});

test("the resources page links every guide and free tool, and the footer links to it", async ({
  page,
}) => {
  const paths = await sitemapPaths(page);
  const pages = [
    { hub: "/resources/", index: "/for/", tools: ["/google-checklist/", "/google-review-link/"] },
    {
      hub: "/fr/ressources/",
      index: "/fr/pour/",
      tools: ["/fr/checklist-google/", "/fr/lien-avis-google/"],
    },
  ];
  for (const { hub, index, tools } of pages) {
    const guides = paths.filter((p) => p.startsWith(index) && p.endsWith("/guide/"));
    expect(guides.length, hub).toBeGreaterThanOrEqual(2);
    await page.goto(hub);
    const linked = await page
      .locator("main li h3 a")
      .evaluateAll((links) => links.map((a) => new URL((a as HTMLAnchorElement).href).pathname));
    expect(linked.sort(), hub).toEqual([...tools, ...guides].sort());
    await expect(page.locator(`footer a[href="${hub}"]`), hub).toHaveCount(1);
  }
});

test("every page has one h1, unique title and description, canonical, and no console errors", async ({
  page,
}) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const errors: string[] = [];
  page.on(
    "console",
    (msg) => msg.type() === "error" && errors.push(`${page.url()}: ${msg.text()}`),
  );
  page.on("pageerror", (err) => errors.push(`${page.url()}: ${err.message}`));

  for (const path of await sitemapPaths(page)) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await expect(page.locator("h1"), path).toHaveCount(1);
    await expect(page.locator("html"), path).toHaveAttribute("lang", /^(en|fr)$/);

    const title = await page.title();
    expect(title.length, `${path} title length`).toBeGreaterThan(10);
    expect(title.length, `${path} title length`).toBeLessThanOrEqual(60);
    expect(titles.has(title), `${path} duplicate title`).toBe(false);
    titles.add(title);

    const description =
      (await page.locator('meta[name="description"]').getAttribute("content")) ?? "";
    expect(description.length, `${path} description length`).toBeGreaterThan(50);
    expect(description.length, `${path} description length`).toBeLessThanOrEqual(155);
    expect(descriptions.has(description), `${path} duplicate description`).toBe(false);
    descriptions.add(description);

    await expect(page.locator('link[rel="canonical"]'), path).toHaveAttribute(
      "href",
      `${SITE}${path}`,
    );
    // Link preview: a card or a case study's screenshot, 1200×630, described for screen readers.
    const ogImage = (await page.locator('meta[property="og:image"]').getAttribute("content")) ?? "";
    expect(ogImage, path).toMatch(new RegExp(`^${SITE}/.+\\.(png|jpg)$`));
    const preview = await page.request.get(ogImage.slice(SITE.length));
    expect(preview.status(), path).toBe(200);
    if (ogImage.endsWith(".png")) expect(pngSize(await preview.body()), path).toEqual([1200, 630]);
    const alt = await page.locator('meta[property="og:image:alt"]').getAttribute("content");
    expect(alt?.length ?? 0, `${path} og:image:alt`).toBeGreaterThan(10);

    // Every image has alt text (empty alt is allowed for decorative images, missing is not).
    expect(await page.locator("img:not([alt])").count(), `${path} img without alt`).toBe(0);
  }
  expect(errors).toEqual([]);
});

test("hreflang alternates point at pages that exist", async ({ page }) => {
  for (const path of await sitemapPaths(page)) {
    await page.goto(path);
    const hrefs = await page
      .locator('link[rel="alternate"][hreflang]')
      .evaluateAll((links) => links.map((l) => l.getAttribute("href") ?? ""));
    for (const href of hrefs) {
      const res = await page.request.get(new URL(href).pathname);
      expect(res.status(), `${path} → ${href}`).toBe(200);
    }
  }
});

test("every page except /engineering/ exists in English and French", async ({ page }) => {
  for (const path of await sitemapPaths(page)) {
    if (path === "/engineering/") continue;
    await page.goto(path);
    const langs = await page
      .locator('link[rel="alternate"][hreflang]:not([hreflang="x-default"])')
      .evaluateAll((links) => links.map((l) => l.getAttribute("hreflang")).sort());
    expect(langs, path).toEqual(["en", "fr"]);
  }
});

test("sitemap hreflang matches each page's own hreflang tags, x-default included", async ({
  page,
}) => {
  const xml = await (await page.request.get("/sitemap.xml")).text();
  for (const [, loc = "", body = ""] of xml.matchAll(/<url><loc>([^<]+)<\/loc>(.*?)<\/url>/g)) {
    const fromSitemap = [...body.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)]
      .map((m) => `${m[1]} ${m[2]}`)
      .sort();
    await page.goto(new URL(loc).pathname);
    const fromPage = (
      await page
        .locator('link[rel="alternate"][hreflang]')
        .evaluateAll((links) =>
          links.map((l) => `${l.getAttribute("hreflang")} ${l.getAttribute("href")}`),
        )
    ).sort();
    expect(fromSitemap, loc).toEqual(fromPage);
  }
});

test("home links straight to every business-type page", async ({ page }) => {
  const allTypes = await businessTypePaths(page);
  for (const [home, prefix] of [
    ["/", "/for/"],
    ["/fr/", "/fr/pour/"],
  ] as const) {
    const types = allTypes.filter((p) => p.startsWith(prefix));
    expect(types.length, home).toBeGreaterThan(0);
    await page.goto(home);
    for (const path of types) {
      await expect(
        page.locator(`main a[href="${path}"]`).first(),
        `${home} → ${path}`,
      ).toBeAttached();
    }
  }
});

test("language switch links to the same page in the other language", async ({ page }) => {
  await page.goto("/work/isa-african-hair-braiding/");
  await page.getByRole("link", { name: "Lire cette page en français" }).click();
  await expect(page).toHaveURL(/\/fr\/realisations\/isa-african-hair-braiding\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await page.getByRole("link", { name: "Read this page in English" }).click();
  await expect(page).toHaveURL(/\/work\/isa-african-hair-braiding\/$/);
});

test("theme: follows the system, and a saved choice wins and persists", async ({ page }) => {
  const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const systemDark = await background();
  expect(systemDark).not.toBe("rgb(255, 255, 255)");

  // One button, showing the current theme; each click moves system → light → dark → system.
  const toggle = page.locator("[data-theme-toggle]").first();
  await expect(toggle).toHaveAccessibleName("Color theme: System");
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(toggle).toHaveAccessibleName("Color theme: Light");
  expect(await background()).toBe("rgb(255, 255, 255)");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(toggle).toHaveAccessibleName("Color theme: Light");

  await toggle.click();
  await expect(toggle).toHaveAccessibleName("Color theme: Dark");
  await page.emulateMedia({ colorScheme: "light" });
  expect(await background()).toBe(systemDark);

  await toggle.click();
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", /.+/);
  await expect(toggle).toHaveAccessibleName("Color theme: System");
  expect(await background()).toBe("rgb(255, 255, 255)");
});

test("header: the current section is marked, and the check-up button opens WhatsApp", async ({
  page,
}) => {
  const nav = page.getByRole("navigation", { name: "Main" });
  for (const [path, name, state] of [
    ["/for/", "Who I help", "page"],
    ["/for/restaurants/guide/", "Who I help", "true"],
    ["/work/", "Client work", "page"],
    ["/about/", "About", "page"],
  ] as const) {
    await page.goto(path);
    await expect(nav.locator("[aria-current]"), path).toHaveCount(1);
    await expect(nav.getByRole("link", { name, exact: true }), path).toHaveAttribute(
      "aria-current",
      state,
    );
  }
  await page.goto("/");
  await expect(nav.locator("[aria-current]")).toHaveCount(0);
  const cta = page.locator('header [data-cta="whatsapp"]');
  await expect(cta).toHaveAccessibleName(/Free check-up/);
  const href = await cta.getAttribute("href");
  if (href) expect(href).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
});

test("theme toggle is laid out before its script runs, so it never shifts the page", async ({
  page,
}) => {
  // Serve the page without its bundled module scripts: only the head script runs.
  await page.route("/", async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replace(/<script type="module"[\s\S]*?<\/script>/g, "");
    await route.fulfill({ response, body });
  });
  await page.goto("/");
  await expect(page.locator("[data-theme-toggle]").first()).toBeVisible();
});

test("home has the WhatsApp CTA and ProfessionalService JSON-LD without an address", async ({
  page,
}) => {
  await page.goto("/");
  const ctas = page.locator('[data-cta="whatsapp"]');
  expect(await ctas.count()).toBeGreaterThanOrEqual(3);
  const href = await ctas.first().getAttribute("href");
  if (href) expect(href).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);

  const json = await page.locator('script[type="application/ld+json"]').first().textContent();
  const data = JSON.parse(json ?? "[]") as Record<string, unknown>[];
  const business = data.find((d) => d["@type"] === "ProfessionalService");
  expect(business).toBeDefined();
  expect(business?.areaServed).toBeTruthy();
  expect(JSON.stringify(data)).not.toMatch(/"address"|streetAddress|"telephone"/);
});

test("keyboard: first Tab reaches the skip link, and the next Tab lands inside main", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Tab navigation is a desktop check");
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to main content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  // Focus skipped the header: the next stop is the first link or button inside <main>.
  expect(await page.evaluate(() => !!document.activeElement?.closest("main"))).toBe(true);
});

test("no horizontal scroll on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of await sitemapPaths(page)) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test("404, robots.txt, and the old /about.html", async ({ page }) => {
  const missing = await page.goto("/no-such-page/");
  expect(missing?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("Page not found");

  const robots = await page.request.get("/robots.txt");
  expect(await robots.text()).toContain(`Sitemap: ${SITE}/sitemap.xml`);

  await page.goto("/about.html");
  await expect(page).toHaveURL(/\/about\/$/);
});

test("only the canonical domain is used: no github.io URLs in pages, sitemap, or robots", async ({
  page,
}) => {
  for (const path of [...(await sitemapPaths(page)), "/sitemap.xml", "/robots.txt"]) {
    const body = await (await page.request.get(path)).text();
    expect(body, path).not.toContain("github.io");
  }
});

test("security and cache headers, and a strict hash-based CSP", async ({ page }) => {
  const res = await page.request.get("/");
  const h = res.headers();
  expect(h["strict-transport-security"]).toContain("max-age=31536000");
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");

  const html = await res.text();
  const csp = /<meta http-equiv="content-security-policy" content="([^"]+)"/.exec(html)?.[1] ?? "";
  expect(csp).toMatch(/script-src 'self'[^;]* 'sha256-/);
  expect(csp).not.toContain("unsafe-inline");

  // Cloudflare Web Analytics ships in the page as an external script, allowed by host.
  expect(html).toContain('src="https://static.cloudflareinsights.com/beacon.min.js"');
  expect(csp).toContain("https://static.cloudflareinsights.com");

  const asset = /\/_astro\/[^"]+\.css/.exec(html)?.[0];
  expect(asset).toBeTruthy();
  const cached = await page.request.get(asset ?? "");
  expect(cached.headers()["cache-control"]).toContain("immutable");
});

test("old /about.html is a real 301 to /about/", async ({ page }) => {
  const res = await page.request.get("/about.html", { maxRedirects: 0 });
  expect(res.status()).toBe(301);
  expect(res.headers().location).toMatch(/\/about\/$/);
});

test("the old French home services URLs are real 301s to the renamed page and guide", async ({
  page,
}) => {
  for (const [from, to] of [
    ["/fr/pour/depannage-et-entretien", "/fr/pour/services-a-domicile/"],
    ["/fr/pour/depannage-et-entretien/", "/fr/pour/services-a-domicile/"],
    ["/fr/pour/depannage-et-entretien/guide/", "/fr/pour/services-a-domicile/guide/"],
  ] as const) {
    const res = await page.request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(301);
    expect(new URL(res.headers().location ?? "", "http://x").pathname, from).toBe(to);
    expect((await page.request.get(to)).status(), to).toBe(200);
  }
});

test("links inside sentences keep their spaces", async ({ page }) => {
  // Astro drops a line break between a text expression and a tag, gluing words to links.
  for (const path of await sitemapPaths(page)) {
    await page.goto(path);
    const glued = await page.evaluate(() =>
      [...document.querySelectorAll("main a, footer a")].flatMap((a) => {
        // Only text touching the link matters; neighbouring elements (buttons, blocks) don't.
        const text = (node: ChildNode | null) =>
          node?.nodeType === Node.TEXT_NODE ? (node.textContent ?? "") : "";
        const before = text(a.previousSibling);
        const after = text(a.nextSibling);
        const bad = /[\p{L}\p{N}?!.,:;)»]$/u.test(before) || /^[\p{L}\p{N}(]/u.test(after);
        return bad ? [`${before.slice(-20)}[${a.textContent}]${after.slice(0, 20)}`] : [];
      }),
    );
    expect(glued, path).toEqual([]);
  }
});

test("external links open in a new tab, safely, with a screen-reader hint", async ({ page }) => {
  const siteHost = new URL(SITE).host;
  for (const path of await sitemapPaths(page)) {
    await page.goto(path);
    const wrong = await page.locator("a[href^='http']").evaluateAll(
      (links, host) =>
        links
          .filter((a) => new URL(a.getAttribute("href") ?? "").host !== host)
          .filter(
            (a) =>
              a.getAttribute("target") !== "_blank" ||
              !(a.getAttribute("rel") ?? "").includes("noopener") ||
              !a.querySelector(".sr-only"),
          )
          .map((a) => a.getAttribute("href")),
      siteHost,
    );
    expect(wrong, path).toEqual([]);
  }
});

test("prices read with spaces, in both languages", async ({ page }) => {
  // Astro drops line breaks between tags; a glued price ("$79a month") is easy to miss.
  for (const [path, pattern] of [
    ["/", /\$\d[\d,]* a month \+ \$\d[\d,]* setup/],
    ["/fr/", /\d[\d\s]*\u00a0\$ par mois \+ \d[\d\s]*\u00a0\$ de mise en place/],
  ] as const) {
    await page.goto(path);
    const text = (await page.locator("#pricing article").first().textContent())?.replace(
      /\s+/g,
      (m) => (m.includes("\u00a0") ? "\u00a0" : " "),
    );
    expect(text, path).toMatch(pattern);
  }
});

test("every guide has the summary, the listing, action boxes and its sources at the end", async ({
  page,
}) => {
  const guides = (await sitemapPaths(page)).filter((p) => p.endsWith("/guide/"));
  expect(guides.length).toBeGreaterThanOrEqual(8);
  for (const path of guides) {
    await page.goto(path);
    await expect(page.locator("#summary"), path).toHaveCount(1);
    await expect(page.locator("#anatomy"), path).toHaveCount(1);
    expect(await page.locator("article .callout-do").count(), path).toBeGreaterThan(0);
    await expect(page.locator("article [data-footnotes]"), path).toHaveCount(1);
    // Sources live in the numbered list, so the text reads without links pulling readers away.
    const strayLinks = await page
      .locator('article a[href^="http"]')
      .evaluateAll((links) => links.filter((a) => !a.closest("[data-footnotes]")).length);
    expect(strayLinks, `${path} external links outside Sources`).toBe(0);
  }
});

test("no draft (case study or guide) is published", async ({ page }) => {
  // Production builds leave out draft: true entries (only PR previews include them).
  for (const path of await sitemapPaths(page)) {
    await page.goto(path);
    await expect(page.locator("[data-draft]"), path).toHaveCount(0);
  }
});

test("client quotes and results are shown with the relationship disclosure", async ({ page }) => {
  // A family quote or result without "is my cousin" nearby would mislead (FTC endorsement rules).
  let quotes = 0;
  const proof = "[data-testimonial], [data-highlight]";
  for (const path of await sitemapPaths(page)) {
    await page.goto(path);
    const missing = await page.locator(proof).evaluateAll((figures) => {
      // On a card the disclosure sits under the business name; elsewhere, inside the element.
      return figures.filter((f) => !(f.closest("article") ?? f).querySelector("[data-disclosure]"))
        .length;
    });
    quotes += await page.locator(proof).count();
    expect(missing, path).toBe(0);
  }
  expect(quotes).toBeGreaterThan(0);
});

test("the headline result shows on its vertical page, linked to the case study", async ({
  page,
}) => {
  for (const path of ["/for/braiding-salons/", "/fr/pour/salons-de-tresses/"]) {
    await page.goto(path);
    const link = page.locator("[data-highlight] a").first();
    await expect(link, path).toBeVisible();
    expect((await page.request.get((await link.getAttribute("href")) ?? "")).status(), path).toBe(
      200,
    );
  }
});

test("business types and guides get their own preview card; other pages share their language's", async ({
  page,
}) => {
  const ogOf = async (path: string) => {
    await page.goto(path);
    return (await page.locator('meta[property="og:image"]').getAttribute("content")) ?? "";
  };
  for (const path of await sitemapPaths(page)) {
    const own = /^\/(fr\/pour|for)\/[^/]+\/(guide\/)?$/.test(path);
    const caseStudy = /^\/(fr\/realisations|work)\/[^/]+\/$/.test(path);
    if (caseStudy) continue;
    const home = path.startsWith("/fr/") ? "fr" : "home";
    expect(await ogOf(path), path).toBe(
      own ? `${SITE}/og/${path.replace(/^\/|\/$/g, "")}.png` : `${SITE}/og/${home}.png`,
    );
  }
});

test("every business-type page has the steps, the prices, its own FAQ and its guide card", async ({
  page,
}) => {
  const types = await businessTypePaths(page);
  expect(types.length).toBeGreaterThan(0);
  for (const path of types) {
    await page.goto(path);
    for (const id of ["how", "pricing", "faq"]) {
      await expect(page.locator(`section#${id}`), `${path} #${id}`).toHaveCount(1);
    }
    expect(await page.locator("#faq details").count(), path).toBeGreaterThanOrEqual(3);
    await expect(page.locator("#guide-h"), path).toHaveCount(1);
  }
});

test("photo of Assane on the about page and the home page, loaded and described", async ({
  page,
}) => {
  for (const path of ["/about/", "/fr/a-propos/", "/", "/fr/"]) {
    await page.goto(path);
    const photo = page.locator('img[alt^="Assane Diallo"]');
    await photo.scrollIntoViewIfNeeded();
    await expect(photo, path).toHaveCount(1);
    await expect
      .poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0))
      .toBe(true);
  }
});

test.describe("home page follows the device language", () => {
  for (const [deviceLocale, expected] of [
    ["fr-FR", "/fr/"],
    ["fr-CA", "/fr/"],
    ["en-US", "/"],
    ["es-ES", "/"], // unsupported: English
  ] as const) {
    test(`${deviceLocale} → ${expected}`, async ({ browser }) => {
      const context = await browser.newContext({ locale: deviceLocale });
      await stubAnalytics(context);
      const page = await context.newPage();
      await page.goto("/");
      await expect(page).toHaveURL((url) => url.pathname === expected);
      await context.close();
    });
  }

  test("a language picked with the switch wins over the device language", async ({ browser }) => {
    const context = await browser.newContext({ locale: "fr-FR" });
    await stubAnalytics(context);
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/fr\/$/);
    await page.getByRole("link", { name: "Read this page in English" }).click();
    await expect(page).toHaveURL(/:\d+\/$/);
    await page.goto("/");
    await expect(page).toHaveURL(/:\d+\/$/);
    await context.close();
  });

  test("deep links are never redirected", async ({ browser }) => {
    const context = await browser.newContext({ locale: "fr-FR" });
    await stubAnalytics(context);
    const page = await context.newPage();
    await page.goto("/work/");
    await expect(page).toHaveURL(/\/work\/$/);
    await context.close();
  });
});

test("checklist: the score follows the ticked boxes, and the footer links to it", async ({
  page,
}) => {
  for (const path of ["/google-checklist/", "/fr/checklist-google/"]) {
    await page.goto(path);
    const boxes = page.locator("main input[type=checkbox]");
    const total = await boxes.count();
    expect(total, path).toBeGreaterThan(10);
    const count = page.locator("[data-score-count]");
    await expect(count, path).toBeVisible();
    await expect(count, path).toContainText(`0`);
    await expect(page.locator("[data-band][data-current]"), path).toHaveCount(1);

    // Ticking every box clears the "fix first" note and selects the top band.
    for (const box of await boxes.all()) await box.check();
    await expect(count, path).toContainText(`${total}`);
    await expect(page.locator("[data-score-must]"), path).toHaveText("");
    await expect(page.locator("[data-band]").first(), path).toHaveAttribute("data-current");
    await expect(page.locator(`footer a[href="${path}"]`), path).toHaveCount(1);
  }
});

test("review link page: Google's steps and rules, sourced, and linked from the footer", async ({
  page,
}) => {
  for (const path of ["/google-review-link/", "/fr/lien-avis-google/"]) {
    await page.goto(path);
    expect(await page.locator("main ol li").count(), path).toBeGreaterThanOrEqual(4);
    // Every claim comes from Google's own pages, opened in a new tab.
    const sources = page.locator('main a[href^="https://support.google.com/"]');
    await expect(sources, path).toHaveCount(2);
    for (const source of await sources.all()) {
      await expect(source, path).toHaveAttribute("target", "_blank");
    }
    await expect(page.locator(`footer a[href="${path}"]`), path).toHaveCount(1);
  }
});

// The personal phone number is deliberately not listed here: any form of it (digits or a hash,
// which is trivially reversible for a phone number) would publish it in this repository.
test("nothing personal is published", async ({ page }) => {
  for (const path of [...(await sitemapPaths(page)), "/404.html"]) {
    await page.goto(path);
    const text = ((await page.locator("body").textContent()) ?? "").toLowerCase();
    for (const banned of ["army", "military", "veteran", "sergeant", "savannah, ga 314"]) {
      expect(text, `${path} contains "${banned}"`).not.toContain(banned);
    }
  }
  // The email is assembled in the browser; it must never be in the served HTML (scraper spam).
  for (const path of await sitemapPaths(page)) {
    const html = await (await page.request.get(path)).text();
    expect(html, path).not.toMatch(/[\w.+-]+@[\w-]+\.[a-z]{2,}/i);
  }
  await page.goto("/");
  await expect(page.locator("a[data-email]")).toHaveAttribute("href", /^mailto:/);

  const resume = await page.request.get("/assets/docs/assane_diallo_software_engineer_cv.pdf");
  expect(resume.status()).toBe(404);
});

test("structured data: site name on home, breadcrumbs and Article/Service where expected", async ({
  page,
}) => {
  const types = async (path: string): Promise<string[]> => {
    await page.goto(path);
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    return blocks.flatMap((b) =>
      [JSON.parse(b)].flat().map((d: { "@type": string }) => d["@type"]),
    );
  };
  expect(await types("/")).toContain("WebSite");
  // FAQPage wherever questions are shown, and its text matches what visitors read.
  for (const path of ["/", "/fr/", ...(await businessTypePaths(page))]) {
    expect(await types(path), path).toContain("FAQPage");
    const visible = await page.locator("#faq summary").allTextContents();
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const faq = blocks
      .flatMap((b) => [JSON.parse(b)].flat())
      .find((d: { "@type": string }) => d["@type"] === "FAQPage");
    expect(
      faq.mainEntity.map((q: { name: string }) => q.name),
      path,
    ).toEqual(visible.map((s) => s.replace(/\+\s*$/, "").trim()));
  }
  for (const path of await sitemapPaths(page)) {
    const nested = path.split("/").filter(Boolean).length - (path.startsWith("/fr/") ? 1 : 0);
    if (nested < 2) continue; // Only pages below a section: /for/x/, /work/x/, guides.
    const found = await types(path);
    expect(found, path).toContain("BreadcrumbList");
    expect(
      found.some((t) => t === "Article" || t === "Service"),
      path,
    ).toBe(true);
  }
  // lastmod, when present, is a plain date (sitemaps.org W3C format).
  const xml = await (await page.request.get("/sitemap.xml")).text();
  for (const [, date] of xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)) {
    expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  }
});

test("every built page is in the sitemap or marked noindex", async ({ page }) => {
  // The other checks loop over the sitemap: a page missing from src/lib/routes.ts would skip
  // them all, and Google would only find it by chance.
  const listed = new Set(await sitemapPaths(page));
  for (const { path, html } of builtPages()) {
    if (listed.has(path)) continue;
    expect(html, `${path}: add it to src/lib/routes.ts, or pass noindex`).toContain(
      '<meta name="robots" content="noindex">',
    );
  }
});

test("internal links point at the final URL (trailing slash, no redirect)", async () => {
  // "/about" works, but through a 307 to "/about/": a wasted hop for every visitor and crawler.
  const redirected = new Set(
    readFileSync("public/_redirects", "utf8")
      .split("\n")
      .filter((line) => line.startsWith("/"))
      .map((line) => line.split(/\s+/)[0]),
  );
  for (const { path, html } of builtPages()) {
    for (const [, href = ""] of html.matchAll(/<a\s[^>]*?href="(\/(?!\/)[^"#?]*)/g)) {
      const isFile = /\.[a-z0-9]+$/i.test(href);
      expect(isFile || href.endsWith("/"), `${path} links to ${href}`).toBe(true);
      expect(redirected.has(href), `${path} links to redirected ${href}`).toBe(false);
    }
  }
});
