import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/seo/landing-page";
import { getSeoContent } from "@/lib/seo-content";
import { site } from "@/lib/content";
import { buildLandingMetadata } from "@/lib/metadata";

/** Maps each en-US slug to its pt-BR counterpart for hreflang. */
const ptSlugMap: Record<string, string> = {
  "erp-dynamics":               "erp-dynamics",
  "custom-software-development": "desenvolvimento-de-sistemas",
  "data-analytics":             "data-analytics",
  "power-platform":             "power-platform",
  "outsourcing-squads":         "outsourcing-squads",
  "support-maintenance":        "suporte-sustentacao",
};

const { enterpriseLandingPages } = getSeoContent("en-US");

export function generateStaticParams() {
  return enterpriseLandingPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = enterpriseLandingPages.find((entry) => entry.slug === slug);
  if (!item) return {};

  const enUrl = `${site.url}/en/services/${slug}`;
  const ptSlug = ptSlugMap[slug];
  const ptUrl = ptSlug != null ? `${site.url}/servicos/${ptSlug}` : undefined;

  return buildLandingMetadata(item, enUrl, ptUrl, "en-US");
}

export default async function EnServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = enterpriseLandingPages.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return <LandingPage item={item} kind="servicos" />;
}
