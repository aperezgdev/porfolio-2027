import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { getViteConfig } from "astro/config";
import { chromium } from "playwright-core";
import { createServer } from "vite";
import astroConfig from "../astro.config.mjs";
import { CV_PDF_PATHS } from "../src/i18n/cv.ts";
import type { Lang } from "../src/i18n/ui.ts";

const PUBLIC_DIR = "public";
const FONT_DIR = "node_modules/@fontsource/jetbrains-mono/files";
const FONT_WEIGHTS = [400, 700];
const BROWSER_CHANNELS = ["chrome", "msedge"];
const ASTRO_DEV_APP_READY = Symbol.for("astro.devServerAppReady");

const launchBrowser = async () => {
  const executablePath = process.env.CHROME_PATH;
  if (executablePath) return chromium.launch({ executablePath });

  for (const channel of BROWSER_CHANNELS) {
    try {
      return await chromium.launch({ channel });
    } catch {}
  }
  throw new Error(
    "Chrome or Edge is required to generate the CV PDF. Install one or set CHROME_PATH.",
  );
};

const fontFaces = async () => {
  const faces = await Promise.all(
    FONT_WEIGHTS.map(async (weight) => {
      const font = await readFile(join(FONT_DIR, `jetbrains-mono-latin-${weight}-normal.woff2`));
      return `@font-face { font-family: "JetBrains Mono"; font-weight: ${weight}; src: url(data:font/woff2;base64,${font.toString("base64")}) format("woff2"); }`;
    }),
  );
  return faces.join("\n");
};

const countPages = (pdf: Buffer) => pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length ?? 0;

const siteUrl = new URL(astroConfig.base ?? "/", astroConfig.site).href;
const viteConfig = await getViteConfig({
  appType: "custom",
  logLevel: "warn",
  server: { middlewareMode: true, hmr: false },
})({ command: "serve", mode: "development" });
const vite = await createServer(viteConfig);
const browser = await launchBrowser();

try {
  const { renderCv } = await vite.ssrLoadModule("/scripts/cv-render.ts");
  const fonts = await fontFaces();
  const page = await browser.newPage();

  for (const [lang, pdfPath] of Object.entries(CV_PDF_PATHS)) {
    await page.setContent(await renderCv(lang as Lang, siteUrl));
    await page.addStyleTag({ content: fonts });
    await page.evaluate(() => document.fonts.ready);
    const pdf = await page.pdf({ printBackground: true, preferCSSPageSize: true });

    const outputPath = join(PUBLIC_DIR, pdfPath);
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, pdf);

    const pages = countPages(pdf);
    console.log(`${outputPath} (${pages} ${pages === 1 ? "page" : "pages"})`);
    if (pages > 1) process.exitCode = 1;
  }
} finally {
  await browser.close();
  await Reflect.get(vite, ASTRO_DEV_APP_READY);
  await vite.close();
}

if (process.exitCode) console.error("The CV should fit on one page.");
