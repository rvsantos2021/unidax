import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";

export const OG_IMAGE_PATH = "/opengraph-image";

interface LandingMetadataInput {
  title: string;
  description: string;
}

/**
 * Builds Next.js Metadata for a landing page.
 *
 * @param item         - Object with `title` and `description` strings.
 * @param url          - Canonical URL for the current locale's page.
 * @param alternateUrl - Canonical URL for the other locale's page.
 *                       When omitted, `alternates.languages` is not emitted.
 * @param lang         - Active locale. Defaults to `'pt-BR'`.
 */
export function buildLandingMetadata(
  item: LandingMetadataInput,
  url: string,
  alternateUrl?: string,
  lang: Locale = "pt-BR",
): Metadata {
  const ptUrl = lang === "en-US" ? (alternateUrl ?? url) : url;
  const enUrl = lang === "en-US" ? url : (alternateUrl ?? url);

  const alternates: Metadata["alternates"] =
    alternateUrl != null
      ? {
          canonical: url,
          languages: {
            "pt-BR": ptUrl,
            "en-US": enUrl,
            "x-default": ptUrl,
          },
        }
      : { canonical: url };

  return {
    title: item.title,
    description: item.description,
    alternates,
    openGraph: {
      type: "website",
      title: item.title,
      description: item.description,
      url,
      locale: lang === "en-US" ? "en_US" : "pt_BR",
      images: [{ url: OG_IMAGE_PATH }],
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description: item.description,
    },
  };
}
