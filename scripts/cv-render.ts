import { experimental_AstroContainer } from "astro/container";
import CvDocument from "../src/components/cv/CvDocument.astro?container";
import type { Lang } from "../src/i18n/ui";

export const renderCv = async (lang: Lang, siteUrl: string) => {
  const container = await experimental_AstroContainer.create();
  const html = await container.renderComponent(CvDocument, { props: { lang, siteUrl } });
  return `<!DOCTYPE html>${html}`;
};
