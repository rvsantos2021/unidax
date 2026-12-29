import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { DarkPanel } from "@/components/dark-panel";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { clients, siteEn } from "@/lib/content";
import { getCasesCMS } from "@/lib/cms";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Cases",
  description: "UNIDAX's experience in technology, data, integration, and transformation projects.",
  alternates: {
    canonical: "/en/cases",
    languages: {
      "pt-BR": "https://www.unidax.com.br/cases",
      "en-US": "https://www.unidax.com.br/en/cases",
      "x-default": "https://www.unidax.com.br/cases",
    },
  },
  openGraph: {
    locale: "en_US",
  },
};

export default async function CasesEn() {
  const publishedCases = await getCasesCMS();
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Cases"
        cta="Talk to an expert"
        ctaHref="/en/contact"
        title="Experience applied to real challenges."
        text="UNIDAX works in partnership with organizations across different contexts. In this first public version, we present only information that can be disclosed without fabricating results."
      />
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Projects</div>
            <h2>UNIDAX cases and experience.</h2>
            <p className="content-intro">
              Each case is published only after information has been validated and the client has given authorization. We do not turn assumptions into promises.
            </p>
          </Reveal>
          {publishedCases.length > 0 ? (
            <div className="case-detail-grid" style={{ marginTop: 45 }}>
              {publishedCases.map((item, i) => (
                <Reveal key={item.slug} delay={i * 70}>
                  <article className="case-detail">
                    <div className="eyebrow">Client</div>
                    <h3>{item.client}</h3>
                    <p>{item.title}</p>
                    <p>{item.summary}</p>
                    <Link className="link" href={`/en/cases/${item.slug}`}>
                      View case <ArrowIcon />
                    </Link>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="content-intro" style={{ marginTop: 32 }}>
              Detailed cases are in preparation and will be published once validated and authorized.
            </p>
          )}
          <div className="clients" style={{ marginTop: 50 }}>
            <b>Companies that trust UNIDAX</b>
            {clients.map((client) => (
              <span className="client" key={client}>
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>
      <DarkPanel eyebrow="Next project" title="Maybe it's your company.">
        <p className="content-intro">
          If you have a challenge around efficiency, integration, data, or AI, we can start with a diagnosis and build the implementation path together.
        </p>
        <Link className="btn btn-primary" href="/en/contact">
          Start a conversation <ArrowIcon />
        </Link>
      </DarkPanel>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: `${siteEn.url}/en` },
          { name: "Cases", url: `${siteEn.url}/en/cases` },
        ]}
      />
    </main>
  );
}
