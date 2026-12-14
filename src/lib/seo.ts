import type { Lang } from "../i18n/ui";

export const SITE_NAME = "Alex Pérez García";
export const AUTHOR_NAME = "Alex Pérez García";
export const AUTHOR_JOB_TITLE = "Backend Developer";
export const AUTHOR_PROFILES = [
  "https://github.com/aperezgdev",
  "https://linkedin.com/in/aperezgdev",
];

export interface OgImage {
  path: string;
  alt: string;
}

export const OG_IMAGE_SIZE = { width: 1200, height: 630 };

export const DEFAULT_OG_IMAGE: OgImage = {
  path: "/og-image.png",
  alt: "Alex Pérez García · Backend Developer",
};

export const postOgImage = (lang: Lang, slug: string, title: string): OgImage => ({
  path: `/og/${lang}/${slug}.png`,
  alt: title,
});

export const OG_LOCALES: Record<Lang, string> = { es: "es_ES", en: "en_GB" };

export const THEME_COLORS = { light: "#fafaf9", dark: "#0c0a09" };

export const personJsonLd = (homeUrl: string) => ({
  "@type": "Person",
  "@id": `${homeUrl}#person`,
  name: AUTHOR_NAME,
  jobTitle: AUTHOR_JOB_TITLE,
  url: homeUrl,
  sameAs: AUTHOR_PROFILES,
});
