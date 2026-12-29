import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/seo/landing-page";
import { getSeoContent } from "@/lib/seo-content";
import { siteEn } from "@/lib/content";
import { buildLandingMetadata } from "@/lib/metadata";

const { aiLandingPages: aiLandingPagesEn } = getSeoContent("en-US");
const { aiLandingPages: aiLandingPagesPt } = getSeoContent("pt-BR");

export function generateStaticParams() {
  return aiLandingPagesEn.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pageIndex = aiLandingPagesEn.findIndex((p) => p.slug === slug);
  if (pageIndex === -1) return {};

  const page = aiLandingPagesEn[pageIndex];
  const ptPage = aiLandingPagesPt[pageIndex];

  const enUrl = `${siteEn.url}/en/ai/${slug}`;
  const ptUrl = ptPage ? `${siteEn.url}/ia/${ptPage.slug}` : undefined;

  return buildLandingMetadata(page, enUrl, ptUrl, "en-US");
}

export default async function EnAiSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = aiLandingPagesEn.find((p) => p.slug === slug);
  if (!page) notFound();
  return <LandingPage item={page} kind="ia" />;
}
