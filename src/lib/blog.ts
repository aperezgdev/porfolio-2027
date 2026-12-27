import { type CollectionEntry, getCollection } from "astro:content";
import { type Lang, ui } from "../i18n/ui";

export type BlogPost = CollectionEntry<"blog">;

const WORDS_PER_MINUTE = 200;

export const HOME_POSTS_COUNT = 3;

export const readingTimeInMinutes = (post: BlogPost) => {
  const text = `${post.data.title} ${post.body ?? ""}`;
  const wordCount = text
    .replace(/[#*_`>]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
};

export const formatDate = (isoDate: string, lang: Lang) =>
  new Date(`${isoDate}T00:00:00`).toLocaleDateString(lang === "es" ? "es-ES" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const formatPostMeta = (post: BlogPost) =>
  `${formatDate(post.data.publishedDate, post.data.language)} · ${readingTimeInMinutes(post)} ${ui[post.data.language].blog.readTime}`;

export const postTransitionNames = ({ data }: BlogPost) => ({
  title: `post-title-${data.translationKey}`,
  meta: `post-meta-${data.translationKey}`,
});

export const hasPostsAbout = (posts: BlogPost[], projectId: string) =>
  posts.some(({ data }) => data.project === projectId);

export const getPostsNewestFirst = async (lang: Lang) => {
  const posts = await getCollection("blog", ({ data }) => data.language === lang);
  return posts.sort((a, b) => b.data.publishedDate.localeCompare(a.data.publishedDate));
};
