import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { getPublishedInsightsCMS } from "@/lib/cms";
import { siteEn } from "@/lib/content";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Insights",
  description: "UNIDAX content on AI, data, enterprise technology and digital transformation.",
  alternates: {
    canonical: "/en/insights",
    languages: {
      "pt-BR": "https://www.unidax.com.br/insights",
      "en-US": "https://www.unidax.com.br/en/insights",
      "x-default": "https://www.unidax.com.br/insights",
    },
  },
  openGraph: {
    locale: "en_US",
  },
};

export default async function InsightsEn() {
  const items = await getPublishedInsightsCMS();
  return (
    <main id="main-content">
      <PageHero
        eyebrow="UNIDAX Insights"
        cta="Talk to an expert"
        ctaHref="/en/contact"
        title="Knowledge for better decisions."
        text="Practical content for leaders who need to evaluate technology, data and artificial intelligence as a business vision."
      />
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Library</div>
            <h2>Ideas that help transform.</h2>
            <p className="content-intro">
              Editorial content organised by topic, published with authorship, date and a stable URL for easy discovery and sharing.
            </p>
          </Reveal>
          <div className="article-list" style={{ marginTop: 45 }}>
            {items.map((item, i) => (
              <Reveal key={item.slug} delay={i * 70}>
                <article className="article-large">
                  <div className="article-art" />
                  <div className="article-body">
                    <span className="tag">{item.tag}</span>
                    <h2>
                      <Link href={`/en/insights/${item.slug}`}>{item.title}</Link>
                    </h2>
                    <p>{item.excerpt}</p>
                    <small>
                      {new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(
                        new Date(`${item.publishedAt}T12:00:00`)
                      )}{" "}
                      · {item.meta}
                    </small>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: `${siteEn.url}/en` },
          { name: "Insights", url: `${siteEn.url}/en/insights` },
        ]}
      />
    </main>
  );
}
