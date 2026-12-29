import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/content";
import { getInsightCMS, getPublishedInsightsCMS } from "@/lib/cms";
import { OG_IMAGE_PATH } from "@/lib/metadata";
import { JsonLd, BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { InsightContent } from "@/components/insight-content";
import { ReadingProgress } from "@/components/reading-progress";
import { Breadcrumb } from "@/components/breadcrumb";

export async function generateStaticParams() {
  const publishedInsights = await getPublishedInsightsCMS();
  return publishedInsights.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = await getInsightCMS(slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.excerpt,
    alternates: { canonical: `/insights/${item.slug}` },
    openGraph: {
      type: "article", publishedTime: item.publishedAt, section: item.tag,
      title: item.title, description: item.excerpt,
      url: `${site.url}/insights/${item.slug}`,
      images: [{ url: OG_IMAGE_PATH, width: 1200, height: 630, alt: item.title }],
    },
    twitter: { card: "summary_large_image", title: item.title, description: item.excerpt },
  };
}

export default async function Insight({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getInsightCMS(slug);
  if (!item) notFound();
  const allInsights = await getPublishedInsightsCMS();
  const related = allInsights.filter(a => a.tag === item.tag && a.slug !== item.slug).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Article",
    headline: item.title, description: item.excerpt, datePublished: item.publishedAt,
    dateModified: item.publishedAt,
    image: `${site.url}${OG_IMAGE_PATH}`,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/insights/${item.slug}`,
  };
  return <main>
    <ReadingProgress />
    <article className="article-page"><div className="container article-container">
      <Breadcrumb items={[{ label: "Início", href: "/" }, { label: "Insights", href: "/insights" }, { label: item.title }]} />
      <div className="eyebrow">{item.tag}</div><h1>{item.title}</h1>
      <p className="article-lead">{item.excerpt}</p>
      <div className="article-meta">{new Intl.DateTimeFormat("pt-BR", { dateStyle: "long" }).format(new Date(`${item.publishedAt}T12:00:00`))} · {item.meta}</div>
      <div className="article-content"><InsightContent content={item.content} /></div>
      <Link className="link" href="/insights">← Voltar para Insights</Link>
    </div></article>
    {related.length > 0 && (
      <section className="section">
        <div className="container">
          <div className="eyebrow">Leitura relacionada</div>
          <h2>Mais sobre {item.tag}</h2>
          <div className="insight-grid" style={{ marginTop: 28 }}>
            {related.map((a) => (
              <article key={a.slug} className="article">
                <div className="article-art" />
                <div className="article-body">
                  <span className="tag">{a.tag}</span>
                  <h3>{a.title}</h3>
                  <p>{a.excerpt}</p>
                  <a href={`/insights/${a.slug}`} className="link">Ler artigo →</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    )}
    <JsonLd data={jsonLd} />
    <BreadcrumbJsonLd items={[{ name: "Início", url: site.url }, { name: "Insights", url: `${site.url}/insights` }, { name: item.title, url: `${site.url}/insights/${item.slug}` }]} />
  </main>;
}
