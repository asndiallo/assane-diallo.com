import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const work = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/work" }),
  schema: ({ image }) =>
    z
      .object({
        /** URL segment for this locale; defaults to the file name. (Not `slug`: Astro uses that as the id.) */
        urlSlug: z.string().optional(),
        business: z.string(),
        /** City and state, or "Online shop in <country>". */
        location: z.string(),
        vertical: z.enum(["braiding-salons", "restaurants", "online-shop", "other"]),
        /** in-progress: shows an "In progress" badge and a "results to come" note. */
        status: z.enum(["complete", "in-progress"]).default("complete"),
        /** Left out of production builds (no page, listing, sitemap entry or link); PR previews show it. */
        draft: z.boolean().default(false),
        /** Show in the home page "My first clients" cards (local SEO work only). */
        homepage: z.boolean().default(true),
        /** Card + meta description. Plain language, no numbers that the owner hasn't approved. */
        summary: z.string().max(155),
        /**
         * The headline result in one short sentence, shown on the matching vertical page.
         * Word for word from `summary`, so it's already approved; the build checks.
         */
        highlight: z.string().optional(),
        /** The owner agreed to be named and to have this page published. Required to publish. */
        consent: z.literal(true),
        /** Any personal relationship with the client, shown on the card and the page. */
        disclosure: z.string().optional(),
        /** What the numbers can't show (no baseline, no attribution), shown wherever they are. */
        resultsNote: z.string().optional(),
        website: z.url().optional(),
        services: z.array(z.string()).min(1),
        /** Only numbers the owner approved, each with where it came from. */
        results: z
          .array(z.object({ label: z.string(), value: z.string(), source: z.string() }))
          .default([]),
        /** The owner's words, published with their OK on the exact wording (and on any translation). */
        quote: z
          .object({
            text: z.string(),
            /**
             * Shorter cut of `text` for the home page. Words may only be left out, marked "[…]";
             * the build fails if any other part isn't word for word from `text`.
             */
            excerpt: z.string().optional(),
            author: z.string(),
            /** The text is a translation from the other language; the page says so. */
            translated: z.boolean().default(false),
          })
          .refine(
            (q) =>
              !q.excerpt || q.excerpt.split("[…]").every((part) => q.text.includes(part.trim())),
            { message: "quote.excerpt must be word for word from quote.text, cuts marked […]" },
          )
          .optional(),
        image: z.object({ src: image(), alt: z.string().min(10) }).optional(),
        published: z.coerce.date().optional(),
        order: z.number().default(0),
      })
      .strict()
      .refine((d) => !d.highlight || d.summary.includes(d.highlight), {
        message: "highlight must be word for word from summary",
        path: ["highlight"],
      }),
});

const verticals = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/verticals" }),
  schema: z
    .object({
      urlSlug: z.string().optional(),
      /** Short name used in links, e.g. "Braiding salons". */
      name: z.string(),
      title: z.string().max(60),
      description: z.string().max(155),
      h1: z.string(),
      intro: z.string(),
      lookFor: z.object({ h2: z.string(), items: z.array(z.string()).min(3) }),
      setup: z.object({ h2: z.string(), items: z.array(z.string()).min(3) }),
      wontDo: z.object({ h2: z.string(), body: z.string() }),
      /** Questions owners in this trade ask. Answers use only facts already sourced in its guide. */
      faq: z.object({
        h2: z.string(),
        items: z
          .array(z.object({ q: z.string(), a: z.string() }).strict())
          .min(3)
          .max(5),
      }),
      cta: z.string(),
      order: z.number().default(0),
    })
    .strict(),
});

/**
 * Guides for one kind of business (PLAN.md D34). Same key as its vertical, served at
 * <vertical URL>guide/; `urlSlug` must match the vertical's in that locale.
 */
const guides = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/guides" }),
  schema: z
    .object({
      urlSlug: z.string().optional(),
      title: z.string().max(60),
      description: z.string().max(155),
      /** Short link name on the resources page, e.g. "Restaurant guide". */
      label: z.string().max(30),
      h1: z.string(),
      lead: z.string(),
      /** The day the guide went live (from git history, never guessed): Article datePublished. */
      published: z.coerce.date(),
      /** Last date every claim was checked against its source (yearly, or when Google changes). */
      reviewed: z.coerce.date(),
      /** "In 30 seconds": the 3 to 5 actions that matter most, shown above the guide. */
      summary: z.array(z.string()).min(3).max(5),
      /** The illustrated listing at the top: what this kind of business looks like on Google. */
      listing: z.object({
        category: z.string(),
        /** The line that matches the search (a menu highlight, a style, a review). */
        line: z.string(),
        actions: z.array(z.string()).length(3),
      }),
      /** Left out of production builds until the owner approves the copy; PR previews show it. */
      draft: z.boolean().default(false),
    })
    .strict(),
});

export const collections = { work, verticals, guides };
