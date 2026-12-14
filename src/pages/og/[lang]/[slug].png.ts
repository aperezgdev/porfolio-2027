import { getCollection } from "astro:content";
import type { APIRoute, GetStaticPaths } from "astro";
import type { Lang } from "../../../i18n/ui";
import { type BlogPost, formatPostMeta } from "../../../lib/blog";
import { pngResponse, renderOgImage } from "../../../lib/og-image";
import { AUTHOR_NAME } from "../../../lib/seo";

export const getStaticPaths = (async () => {
  const posts = await getCollection("blog");
  return posts.map((post) => ({
    params: { lang: post.data.language, slug: post.data.id },
    props: { post },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ post: BlogPost }> = async ({ params, props: { post } }) =>
  pngResponse(
    await renderOgImage({
      eyebrow: "// blog",
      title: post.data.title,
      subtitle: post.data.tags.join(" · "),
      footerStart: AUTHOR_NAME,
      footerEnd: formatPostMeta(post, params.lang as Lang),
    }),
  );
