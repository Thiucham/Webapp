import type { MetaDescriptor } from "react-router";
import { SITE_CONFIG } from "./site";

interface PageMetaOptions {
  title?: string;
  description?: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function createMeta(options: PageMetaOptions = {}): MetaDescriptor[] {
  const title = options.title
    ? `${options.title} | ${SITE_CONFIG.name}`
    : SITE_CONFIG.name;

  const description = options.description ?? SITE_CONFIG.description;
  const keywords = (options.keywords ?? SITE_CONFIG.keywords).join(", ");

  const tags: MetaDescriptor[] = [
    { title },
    { name: "description", content: description },
    { name: "keywords", content: keywords },
  ];

  if (options.noIndex) {
    tags.push({ name: "robots", content: "noindex, nofollow" });
  }

  return tags;
}
