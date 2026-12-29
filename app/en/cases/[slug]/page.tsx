import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteEn } from "@/lib/content";
import { getCasesCMS, getCaseCMS } from "@/lib/cms";
import { OG_IMAGE_PATH } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Breadcrumb } from "@/components/breadcrumb";

export async function generateStaticParams() {
  const publishedCases = await getCasesCMS();
  return publishedCases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await getCaseCMS(slug);
  if (!item) return {};
  return {
    title: `${item.client} — ${item.title}`,
    description: item.summary,
    alternates: {
      canonical: `/en/cases/${item.slug}`,
      languages: {
        "pt-BR": `https://www.unidax.com.br/cases/${item.slug}`,
        "en-US": `https://www.unidax.com.br/en/cases/${item.slug}`,
        "x-default": `https://www.unidax.com.br/cases/${item.slug}`,
      },
    },
    openGraph: {
      title: `${item.client} — ${item.title}`,
      description: item.summary,
      url: `${siteEn.url}/en/cases/${item.slug}`,
      locale: "en_US",
      images: [{ url: OG_IMAGE_PATH, width: 1200, height: 630, alt: item.title }],
    },
  };
}

export default async function CasePageEn({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await getCaseCMS(slug);
  if (!item) notFound();

  const allCases = await getCasesCMS();
  const currentIndex = allCases.findIndex((c) => c.slug === item.slug);
  const nextCase = allCases[(currentIndex + 1) % allCases.length];

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb
            items={[
              { label: "Home", href: "/en" },
              { label: "Cases", href: "/en/cases" },
              { label: item.client },
            ]}
          />
          <div className="eyebrow light">Case · {item.category}</div>
          <h1>
            {item.client}: {item.title}
          </h1>
          <p>{item.summary}</p>
        </div>
      </section>
      <section className="section">
        <div className="container article-container">
          <div className="eyebrow">Responsible publishing</div>
          <h2>Case under construction</h2>
          <p className="content-intro">
            UNIDAX only publishes metrics, results, and technical details after validation and client authorization. The full content of this case will be available once it has been approved for release.
          </p>
          <div className="placeholder">
            Challenge · context · solution · architecture · metrics · authorized results
          </div>
          <Link className="link" href="/en/cases">
            ← Back to Cases
          </Link>
          {nextCase && nextCase.slug !== item.slug && (
            <div
              style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid var(--line)" }}
            >
              <span className="eyebrow">Next case</span>
              <a
                href={`/en/cases/${nextCase.slug}`}
                className="link"
                style={{ marginTop: 8, display: "inline-flex" }}
              >
                {nextCase.client}: {nextCase.title} →
              </a>
            </div>
          )}
        </div>
      </section>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: `${siteEn.url}/en` },
          { name: "Cases", url: `${siteEn.url}/en/cases` },
          { name: item.client, url: `${siteEn.url}/en/cases/${item.slug}` },
        ]}
      />
    </main>
  );
}
