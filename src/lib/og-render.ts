/**
 * Draws a link-preview card (src/lib/og.ts) at build time: satori lays it out, text wrapping
 * included, with bundled open-licence fonts, and resvg turns its SVG into a PNG. The default card
 * and each page's own share this one template. Visitors download the PNG, never this code.
 */
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import { SITE_NAME, SITE_URL } from "../config.ts";
import { OG_HEIGHT, OG_WIDTH, type OgCard } from "./og.ts";

/** Light-theme values of the @theme tokens in src/styles/global.css (previews have no dark mode). */
const color = {
  ink: "#16213a",
  muted: "#4b5568",
  paper: "#ffffff",
  wash: "#edf4f1",
  brand: "#0b6b4c",
  sun: "#e8a33d",
} as const;

// Fonts are read from the project's own node_modules (the build runs from the project root).
const fontFile = (pkg: string, file: string) =>
  readFile(createRequire(join(process.cwd(), "package.json")).resolve(`${pkg}/files/${file}`));

type Weight = 400 | 700;
const families = [
  { name: "Source Serif 4", pkg: "@fontsource/source-serif-4", prefix: "source-serif-4" },
  { name: "Inter", pkg: "@fontsource/inter", prefix: "inter" },
] as const;

/** Every font face once per build: latin, plus latin-ext for French (œ) and any accented name. */
let fontsPromise: ReturnType<typeof loadFonts> | undefined;
function loadFonts() {
  return Promise.all(
    families.flatMap(({ name, pkg, prefix }) =>
      ([400, 700] as Weight[]).flatMap((weight) =>
        ["latin", "latin-ext"].map(async (subset) => ({
          name,
          weight,
          style: "normal" as const,
          data: await fontFile(pkg, `${prefix}-${subset}-${weight}-normal.woff`),
        })),
      ),
    ),
  );
}

// The map pin from the site's illustrations, as the card's one picture.
const pin = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M24 3c-8.3 0-15 6.5-15 14.6C9 29 24 45 24 45s15-16 15-27.4C39 9.5 32.3 3 24 3z" fill="${color.sun}" stroke="${color.ink}" stroke-width="2"/><circle cx="24" cy="18" r="5.5" fill="#fff" stroke="${color.ink}" stroke-width="2"/></svg>`,
).toString("base64")}`;

/** A satori element: the same shape React elements have, without needing JSX. */
type Node = { type: string; props: Record<string, unknown> & { style?: Record<string, unknown> } };
const el = (
  type: string,
  style: Record<string, unknown>,
  children?: unknown,
  extra = {},
): Node => ({
  type,
  props: { style: { display: "flex", ...style }, children, ...extra },
});

/** Longer titles get a smaller size, so French guide titles fit in four lines. */
const titleSize = (title: string) => (title.length <= 48 ? 64 : title.length <= 80 ? 54 : 46);

/** Renders one preview card to PNG bytes. */
export async function renderOgImage({
  kicker,
  title,
  subtitle,
}: OgCard): Promise<Uint8Array<ArrayBuffer>> {
  fontsPromise ??= loadFonts();
  const footer = `${SITE_NAME}  ·  ${new URL(SITE_URL).hostname}`;
  const gridLine = (style: Record<string, unknown>) =>
    el("div", { position: "absolute", backgroundColor: color.paper, ...style });

  const card = el(
    "div",
    { width: OG_WIDTH, height: OG_HEIGHT, backgroundColor: color.paper, fontFamily: "Inter" },
    [
      el(
        "div",
        { width: 900, padding: 80, flexDirection: "column", justifyContent: "space-between" },
        [
          el("div", { flexDirection: "column" }, [
            el("div", { width: 72, height: 10, borderRadius: 5, backgroundColor: color.brand }),
            ...(kicker
              ? [
                  el(
                    "div",
                    { marginTop: 28, fontSize: 30, fontWeight: 700, color: color.brand },
                    kicker,
                  ),
                ]
              : []),
            el(
              "div",
              {
                marginTop: kicker ? 16 : 40,
                fontFamily: "Source Serif 4",
                fontSize: titleSize(title),
                fontWeight: 700,
                lineHeight: 1.12,
                color: color.ink,
              },
              title,
            ),
            ...(subtitle
              ? [el("div", { marginTop: 28, fontSize: 32, color: color.muted }, subtitle)]
              : []),
          ]),
          el("div", { fontSize: 26, fontWeight: 700, color: color.brand }, footer),
        ],
      ),
      // Right panel: a street map in the brand wash, with the pin.
      el(
        "div",
        { position: "relative", width: 300, height: OG_HEIGHT, backgroundColor: color.wash },
        [
          gridLine({ left: 74, top: 0, width: 22, height: OG_HEIGHT }),
          gridLine({ left: 214, top: 0, width: 22, height: OG_HEIGHT }),
          gridLine({ left: 0, top: 159, width: 300, height: 22 }),
          gridLine({ left: 0, top: 389, width: 300, height: 22 }),
          el(
            "img",
            { position: "absolute", left: 45, top: 180, width: 211, height: 211 },
            undefined,
            {
              src: pin,
              width: 211,
              height: 211,
            },
          ),
        ],
      ),
    ],
  );

  const svg = await satori(card as unknown as Parameters<typeof satori>[0], {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    fonts: await fontsPromise,
  });
  // A copy on a plain ArrayBuffer: what a Response body accepts.
  return new Uint8Array(
    new Resvg(svg, { fitTo: { mode: "width", value: OG_WIDTH } }).render().asPng(),
  );
}
