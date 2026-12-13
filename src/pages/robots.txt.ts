import type { APIRoute } from "astro";
import { withBase } from "../lib/url";

export const GET: APIRoute = ({ site }) =>
  new Response(
    `User-agent: *
Allow: /

Sitemap: ${new URL(withBase("/sitemap-index.xml"), site).href}
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
