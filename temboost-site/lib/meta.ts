import type { Metadata } from "next";
import { CONTENT } from "./content";
import { PATHS, SITE, type Lang } from "./site";

export function buildMetadata(lang: Lang): Metadata {
  const c = CONTENT[lang];
  return {
    metadataBase: new URL(SITE.url),
    title: c.meta.title,
    description: c.meta.description,
    alternates: {
      canonical: PATHS[lang],
      languages: { en: PATHS.en, tr: PATHS.tr, "x-default": PATHS.en },
    },
    openGraph: {
      title: c.meta.title,
      description: c.meta.description,
      url: PATHS[lang],
      siteName: SITE.name,
      type: "website",
      locale: c.locale,
    },
    twitter: {
      card: "summary_large_image",
      title: c.meta.title,
      description: c.meta.description,
    },
  };
}
