/**
 * Site facts in one place. Anything still unknown is the literal TODO marker:
 * it renders as a visible placeholder and the post-build report lists it.
 */
export const TODO = "[TODO]";
export const isTodo = (value: unknown): value is typeof TODO => value === TODO;

/**
 * The domain lives here and only here: astro.config, canonical/OG URLs, JSON-LD, the sitemap,
 * robots.txt, the OG image and scripts/verify-domain.ts all read these.
 */
export const SITE_URL = "https://assane-diallo.com";
export const SITE_NAME = "Assane Diallo";
/** Hosted on Zoho Mail. See DOMAIN-SETUP.md. */
export const CONTACT_EMAIL: string = "hello@assane-diallo.com";

/**
 * Cloudflare Web Analytics (cookieless). The token is public: it ships in every page.
 * Set to "" to turn analytics off. Edge injection doesn't apply to Workers, so it's in the build.
 */
export const CF_WEB_ANALYTICS_TOKEN = "6a847fca966e442d9322e847825c4961";

export const site = {
  /** Assane's own profiles. */
  social: {
    linkedin: "https://www.linkedin.com/in/assane-diallo/",
    github: "https://github.com/asndiallo",
  },
} as const;
