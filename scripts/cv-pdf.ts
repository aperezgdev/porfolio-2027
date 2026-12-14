import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, extname, join } from "node:path";
import { chromium, type Page } from "playwright-core";
import { CV_PDF_PATHS } from "../src/i18n/cv.ts";

const DIST_DIR = "dist";
const PUBLIC_DIR = "public";
const ORIGIN = "http://cv.localhost";
const BROWSER_CHANNELS = ["chrome", "msedge"];
const CONTENT_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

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

const revealEmails = async (page: Page) => {
  await page.$$eval("button.protected-email", (buttons) => {
    for (const button of buttons) (button as HTMLButtonElement).click();
  });
  const emails = await page.$$eval("a.protected-email", (links) =>
    links.map((link) => link.textContent ?? ""),
  );
  if (emails.length === 0 || emails.some((email) => !email.includes("@"))) {
    throw new Error("The protected email could not be revealed before printing.");
  }
};

const countPages = (pdf: Buffer) => pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length ?? 0;

const browser = await launchBrowser();

try {
  const page = await browser.newPage();
  await page.route(`${ORIGIN}/**`, async (route) => {
    const pathname = decodeURIComponent(new URL(route.request().url()).pathname);
    const filePath = join(DIST_DIR, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
    try {
      await route.fulfill({
        body: await readFile(filePath),
        contentType: CONTENT_TYPES[extname(filePath)] ?? "application/octet-stream",
      });
    } catch {
      await route.fulfill({ status: 404 });
    }
  });

  for (const [lang, pdfPath] of Object.entries(CV_PDF_PATHS)) {
    await page.goto(`${ORIGIN}/${lang}/cv/`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await revealEmails(page);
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
}

if (process.exitCode) console.error("The CV should fit on one page.");
