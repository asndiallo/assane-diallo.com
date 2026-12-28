import { CONTACT_EMAIL, isTodo } from "../config.ts";

/**
 * The email never appears in the HTML as text or as a mailto: link, to keep it away from scrapers.
 * It ships reversed and base64-encoded, and EmailLink.astro decodes it in the browser.
 */
export const encodedEmail = (): string | null =>
  isTodo(CONTACT_EMAIL) ? null : btoa([...CONTACT_EMAIL].reverse().join(""));
