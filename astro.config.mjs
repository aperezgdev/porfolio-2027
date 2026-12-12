import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.SITE ?? "https://aperezg.dev",
  base: process.env.BASE ?? "/",
});
