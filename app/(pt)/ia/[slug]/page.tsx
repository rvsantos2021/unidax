import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/seo/landing-page";
import { aiLandingPages } from "@/lib/seo-content";
import { site } from "@/lib/content";
import { buildLandingMetadata } from "@/lib/metadata";

const ptToEnSlug: Record<string, string> = {
  "desenvolvimento-de-sistemas-de-ia": "custom-ai-development",
  "consultoria-estrategica-em-ia":     "ai-strategy-consulting",
  "agentes-de-ia-para-empresas":       "enterprise-ai-agents",
};

export function generateStaticParams() { return aiLandingPages.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = aiLandingPages.find((entry) => entry.slug === slug);
  if (!item) return {};
  const url = `${site.url}/ia/${slug}`;
  const enSlug = ptToEnSlug[slug];
  const alternateUrl = enSlug ? `${site.url}/en/ai/${enSlug}` : undefined;
  return buildLandingMetadata(item, url, alternateUrl, "pt-BR");
}
export default async function IaDetailPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const item = aiLandingPages.find((entry) => entry.slug === slug); if (!item) notFound(); return <LandingPage item={item} kind="ia" />; }
