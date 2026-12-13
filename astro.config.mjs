import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

const site = process.env.SITE ?? "https://aperezg.dev";
const base = process.env.BASE ?? "/";

const rootUrl = new URL(base.endsWith("/") ? base : `${base}/`, site).href;

export default defineConfig({
  site,
  base,
  integrations: [
    sitemap({
      filter: (page) => page !== rootUrl,
      i18n: {
        defaultLocale: "es",
        locales: { es: "es", en: "en" },
      },
    }),
  ],
});
