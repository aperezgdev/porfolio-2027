import type { APIRoute } from "astro";
import { pngResponse, renderOgImage } from "../lib/og-image";
import { AUTHOR_JOB_TITLE, AUTHOR_NAME } from "../lib/seo";

export const GET: APIRoute = async () =>
  pngResponse(
    await renderOgImage({
      eyebrow: `// ${AUTHOR_JOB_TITLE}`,
      title: AUTHOR_NAME,
      subtitle: "Java · Spring · Go · TypeScript",
      footerStart: "Portfolio & blog",
      footerEnd: "github.com/aperezgdev",
    }),
  );
