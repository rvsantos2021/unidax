import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/seo/landing-page";
import { enterpriseLandingPages } from "@/lib/seo-content";
import { site } from "@/lib/content";
import { buildLandingMetadata } from "@/lib/metadata";

const ptToEnSlug: Record<string, string> = {
  "erp-dynamics":               "erp-dynamics",
  "desenvolvimento-de-sistemas": "custom-software-development",
  "data-analytics":             "data-analytics",
  "power-platform":             "power-platform",
  "outsourcing-squads":         "outsourcing-squads",
  "suporte-sustentacao":        "support-maintenance",
};

export function generateStaticParams() { return enterpriseLandingPages.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = enterpriseLandingPages.find((entry) => entry.slug === slug);
  if (!item) return {};
  const url = `${site.url}/servicos/${slug}`;
  const enSlug = ptToEnSlug[slug];
  const alternateUrl = enSlug ? `${site.url}/en/services/${enSlug}` : undefined;
  return buildLandingMetadata(item, url, alternateUrl, "pt-BR");
}
export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const item = enterpriseLandingPages.find((entry) => entry.slug === slug); if (!item) notFound(); return <LandingPage item={item} kind="servicos" />; }
