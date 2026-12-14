import { readFile } from "node:fs/promises";
import { join } from "node:path";
import satori from "satori";
import sharp from "sharp";
import { OG_IMAGE_SIZE } from "./seo";

const COLORS = { bg: "#0c0a09", fg: "#f5f5f4", muted: "#a8a29e", line: "#3a3633" };
const PADDING = { top: 80, bottom: 64, x: 100 };
const FONT_NAME = "JetBrains Mono";
const FONT_DIR = join(process.cwd(), "node_modules/@fontsource/jetbrains-mono/files");

const BRAND_MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><path d="M10 50V16H30V50M10 34H30" stroke="${COLORS.fg}" stroke-width="6"/><rect x="38" y="44" width="16" height="6" fill="${COLORS.fg}"/></svg>`;
const BRAND_MARK_SRC = `data:image/svg+xml;base64,${Buffer.from(BRAND_MARK_SVG).toString("base64")}`;

interface OgImageContent {
  eyebrow: string;
  title: string;
  subtitle?: string;
  footerStart: string;
  footerEnd: string;
}

type Node = { type: string; props: Record<string, unknown> };

const element = (
  type: string,
  style: Record<string, unknown>,
  children?: Node | string | (Node | string | false)[],
  props: Record<string, unknown> = {},
): Node => ({ type, props: { ...props, style, children } });

let fontsPromise: Promise<{ name: string; data: Buffer; weight: 400 | 700 }[]> | undefined;

const loadFonts = () => {
  fontsPromise ??= Promise.all(
    ([400, 700] as const).map(async (weight) => ({
      name: FONT_NAME,
      weight,
      data: await readFile(join(FONT_DIR, `jetbrains-mono-latin-${weight}-normal.woff`)),
    })),
  );
  return fontsPromise;
};

const titleFontSize = (title: string) => {
  if (title.length <= 24) return 80;
  if (title.length <= 44) return 64;
  return 52;
};

export const renderOgImage = async ({
  eyebrow,
  title,
  subtitle,
  footerStart,
  footerEnd,
}: OgImageContent) => {
  const tree = element(
    "div",
    {
      width: OG_IMAGE_SIZE.width - PADDING.x * 2,
      height: OG_IMAGE_SIZE.height - PADDING.top - PADDING.bottom,
      boxSizing: "content-box",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: `${PADDING.top}px ${PADDING.x}px ${PADDING.bottom}px`,
      backgroundColor: COLORS.bg,
      color: COLORS.fg,
      fontFamily: FONT_NAME,
    },
    [
      element("div", { display: "flex", alignItems: "center", gap: 18 }, [
        element("img", { width: 56, height: 56 }, undefined, {
          src: BRAND_MARK_SRC,
          width: 56,
          height: 56,
        }),
        element("div", { fontSize: 28, fontWeight: 700 }, "aperezgdev"),
      ]),
      element("div", { display: "flex", flexDirection: "column" }, [
        element("div", { fontSize: 28, color: COLORS.muted, marginBottom: 20 }, eyebrow),
        element(
          "div",
          {
            fontSize: titleFontSize(title),
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
          },
          title,
        ),
        Boolean(subtitle) &&
          element("div", { fontSize: 28, color: COLORS.muted, marginTop: 24 }, subtitle ?? ""),
      ]),
      element(
        "div",
        {
          display: "flex",
          justifyContent: "space-between",
          paddingTop: 28,
          borderTop: `2px solid ${COLORS.line}`,
          fontSize: 26,
        },
        [
          element("div", { color: COLORS.muted }, footerStart),
          element("div", { color: COLORS.fg }, footerEnd),
        ],
      ),
    ],
  );

  const svg = await satori(tree as unknown as Parameters<typeof satori>[0], {
    ...OG_IMAGE_SIZE,
    fonts: await loadFonts(),
  });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
};

export const pngResponse = (png: Buffer) =>
  new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
