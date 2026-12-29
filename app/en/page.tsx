import type { Metadata } from "next";
import type { ReactElement } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowIcon, BotIcon, DatabaseIcon, FlowIcon,
  LayersIcon, ShieldIcon, SparkIcon,
} from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { CtaSection } from "@/components/cta-section";
import { StatsBlock } from "@/components/stats-block";
import { SectionHead } from "@/components/section-head";
import { HeroCarousel } from "@/components/hero-carousel";
import { getContent } from "@/lib/content";
import { getSeoContent } from "@/lib/seo-content";
import { getCasesCMS, getPublishedInsightsCMS } from "@/lib/cms";
import { assetPath } from "@/lib/assets";
import { routeMap } from "@/lib/i18n";

// ── Task 13.2: Metadata with hreflang alternates ─────────────────────────────

export const metadata: Metadata = {
  title: "UNIDAX — AI applied to business transformation and efficiency",
  description:
    "UNIDAX turns business challenges into technology, data, and artificial intelligence solutions — from strategy through implementation.",
  alternates: {
    canonical: "/en",
    languages: {
      "pt-BR": "https://www.unidax.com.br/",
      "en-US": "https://www.unidax.com.br/en",
      "x-default": "https://www.unidax.com.br/",
    },
  },
  openGraph: {
    locale: "en_US",
  },
};

// ── Icon by insight tag ───────────────────────────────────────────────────────

const tagIcon: Record<string, ReactElement> = {
  IA:            <SparkIcon />,
  Agentes:       <BotIcon />,
  Transformacao: <LayersIcon />,
  Dados:         <DatabaseIcon />,
};

function tagClass(tag: string) {
  const map: Record<string, string> = {
    IA: "ia", Agentes: "agentes", Transformacao: "transformacao", Dados: "dados",
  };
  return `article-art article-art--${map[tag] ?? "ia"}`;
}

// ── Visual variant per AI service card ───────────────────────────────────────

const serviceArtVariant = ["dev", "consult", "agents"] as const;

const serviceLabels = [
  "01 · AI ENGINEERING",
  "02 · STRATEGY",
  "03 · INTELLIGENT AGENTS",
] as const;

const heroImages = [
  { src: assetPath("/assets/img/ponte-estaiada-sp1.webp"), alt: "UNIDAX — São Paulo, artificial intelligence applied to business", priority: true },
  { src: assetPath("/assets/img/lagoa-taquaral-campinas1.webp"), alt: "UNIDAX — Campinas, technology and innovation" },
  { src: assetPath("/assets/img/hero.webp"), alt: "UNIDAX — business transformation with AI" },
];

// ── Page ─────────────────────────────────────────────────────────────────────

export default async function EnHomePage() {
  const [cases, insights] = await Promise.all([
    getCasesCMS(),
    getPublishedInsightsCMS(),
  ]);

  const {
    stats, aiServices, methodology, ecosystem, enterpriseServices, clients,
  } = getContent("en-US");

  const { aiLandingPages } = getSeoContent("en-US");

  return (
    <main id="main-content">
      {/* ── Hero ── */}
      <section className="hero">
        <HeroCarousel images={heroImages} />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow light">
              Artificial intelligence · Technology · Transformation
            </div>
            <h1>
              AI applied to{" "}
              <strong>business transformation and efficiency.</strong>
            </h1>
            <p>
              We turn business challenges into intelligent solutions, combining
              strategy, data, systems, and artificial intelligence to generate
              efficiency, productivity, and real results.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href={routeMap.contact["en-US"]}>
                Discover where AI can create value <ArrowIcon />
              </Link>
              <Link className="btn btn-outline" href={`${routeMap.ia["en-US"]}#methodology`}>
                Learn about our approach
              </Link>
            </div>
            <div className="hero-meta">
              <span><i />Strategy</span>
              <span><i />Engineering</span>
              <span><i />Applied AI</span>
              <span><i />Continuous evolution</span>
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label="Artificial intelligence ecosystem connected to the business"
          >
            <div
              className="ai-core"
              style={{
                position: "absolute", left: "50%", top: "50%",
                width: "110px", height: "110px",
                transform: "translate(-50%,-50%)", borderRadius: "24px",
                backgroundColor: "transparent",
                boxShadow: "0 0 55px rgba(200,30,60,.65),0 0 110px rgba(180,20,50,.28)",
                display: "grid", placeItems: "center", zIndex: 4, overflow: "hidden",
              }}
            >
              <div className="ring" />
              <div className="ring ring2" />
              <div className="ring ring3" />
              <Image
                src={assetPath("/assets/img/logo.png")}
                alt=""
                width={70}
                height={70}
                style={{ display: "block", position: "relative", zIndex: 1 }}
              />
            </div>

            {(
              [
                ["Data",     "information and context",   DatabaseIcon, "n1"],
                ["AI",       "models and agents",         SparkIcon,    "n2"],
                ["Processes","automation and efficiency", FlowIcon,     "n3"],
                ["Results",  "business value",            LayersIcon,   "n4"],
                ["People",   "adoption and experience",   BotIcon,      "n5"],
                ["Systems",  "ERP and integrations",      ShieldIcon,   "n6"],
              ] as const
            ).map(([title, sub, Icon, cls]) => {
              const I = Icon as typeof SparkIcon;
              return (
                <div className={`node ${cls}`} key={title}>
                  <div className="ni"><I /></div>
                  <b>{title}</b>
                  <small>{sub}</small>
                </div>
              );
            })}

            <div className="conn c1" />
            <div className="conn c2" />
            <div className="conn c3" />
            <div className="conn c4" />
            <div className="conn c5" />
            <div className="conn c6" />
          </div>
        </div>
      </section>

      {/* ── Authority ── */}
      <section className="section-sm authority">
        <div className="container authority-grid">
          <Reveal>
            <div className="eyebrow">Experience that reduces risk</div>
            <h2>You don&apos;t need another AI tool.</h2>
            <p>
              You need to know where AI can actually generate results. That&apos;s
              where UNIDAX comes in: we combine enterprise technology expertise with
              artificial intelligence to identify opportunities, validate solutions,
              and implement transformations that make business sense.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <StatsBlock items={stats} />
          </Reveal>
        </div>
      </section>

      {/* ── Challenge ── */}
      <section className="section challenge">
        <div className="container challenge-grid">
          <Reveal>
            <div className="eyebrow">The challenge</div>
            <h2>Technology changed. Business challenges remain.</h2>
            <p>
              Scattered data, manual processes, disconnected systems, and pressure
              for productivity. Before choosing a technology, we need to understand
              where the problem actually lies.
            </p>
          </Reveal>
          <div className="problem-grid">
            {(
              [
                ["I have data, but can&apos;t extract value from it.",        "Transform scattered information into context for better decisions.", DatabaseIcon],
                ["I have processes that could be automated.",                  "Identify bottlenecks and automate safely and with governance.",       FlowIcon],
                ["I want to use AI, but don&apos;t know where to start.",     "Begin with a relevant, measurable, and viable use case.",             SparkIcon],
              ] as const
            ).map(([title, text, Icon], i) => {
              const I = Icon as typeof SparkIcon;
              return (
                <Reveal delay={i * 80} key={title}>
                  <article className="problem">
                    <div className="iconbox"><I /></div>
                    <b dangerouslySetInnerHTML={{ __html: title }} />
                    <p>{text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Methodology ── */}
      <section className="section method" id="methodology">
        <div className="container method-grid">
          <Reveal>
            <div className="eyebrow light">Our approach</div>
            <h2>From the first idea to a production solution.</h2>
            <p>
              We don&apos;t start with the technology. We start with the problem.
              We understand the business, identify opportunities, assess feasibility,
              build pilots, and implement AI solutions built to generate value at scale.
            </p>
          </Reveal>
          <div className="steps">
            {methodology.map(([n, title, text], i) => (
              <Reveal key={n} delay={i * 70}>
                <div className="step">
                  <div className="step-num">{n}</div>
                  <div>
                    <strong>{title}</strong>
                    <span>{text}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── AI Services ── */}
      <section className="section services" id="ai">
        <div className="container">
          <Reveal>
            <SectionHead
              eyebrow="Artificial intelligence"
              title="Artificial intelligence built for your business."
              text="From strategy to engineering: AI solutions connected to your company's context, data, and processes."
              linkLabel="Explore our AI practice"
              linkHref={routeMap.ia["en-US"]}
            />
          </Reveal>

          <div className="service-grid">
            {aiServices.map((s, i) => (
              <Reveal key={s.number} delay={i * 80}>
                <article className="service-card">
                  <div className={`service-art service-art--${serviceArtVariant[i]}`}>
                    <div className="service-art-img" />
                    <span className="service-num">{serviceLabels[i]}</span>
                  </div>
                  <div className="service-body">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <Link
                      className="link"
                      href={`${routeMap.ia["en-US"]}/${aiLandingPages[i]?.slug ?? ""}`}
                    >
                      Explore service <ArrowIcon />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Ecosystem ── */}
      <section className="section tech">
        <div className="container tech-grid">
          <Reveal>
            <div className="eyebrow light">Technology ecosystem</div>
            <h2>The right technology for every challenge.</h2>
            <p>
              We work with different platforms, models, and architectures to choose
              the most appropriate technology for each scenario — without locking
              your strategy to a single vendor.
            </p>
            <Link className="link" href={`${routeMap.ia["en-US"]}#technologies`} style={{ color: "#ff7188" }}>
              View ecosystem <ArrowIcon />
            </Link>
          </Reveal>
          <div className="tech-cloud">
            {ecosystem.map((item, i) => (
              <Reveal key={item} delay={i % 3 * 70}>
                <div className="tech-item">
                  <span className="tech-icon">{item.slice(0, 2)}</span>
                  {item}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Integration ── */}
      <section className="section integration-section">
        <div className="container integration-grid-3">
          <Reveal>
            <div className="eyebrow">AI doesn&apos;t exist in isolation</div>
            <h2>AI needs to talk to the rest of the business.</h2>
            <p>
              The real potential of artificial intelligence emerges when it is
              connected to the data, <strong>processes</strong>, systems, and people
              that make the business run.
            </p>
            <Link className="link" href={routeMap.services["en-US"]}>
              Learn more <ArrowIcon />
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <div className="diagram">
              <div className="orbit one" />
              <div className="orbit two" />
              <div className="core">
                <Image src={assetPath("/assets/img/logo.png")} alt="UNIDAX" width={64} height={64} />
              </div>
              <div className="label lab1"><SparkIcon    style={{ width: 18, height: 18, color: "var(--red)" }} /> AI</div>
              <div className="label lab2"><DatabaseIcon style={{ width: 18, height: 18, color: "var(--red)" }} /> ERP</div>
              <div className="label lab3"><LayersIcon   style={{ width: 18, height: 18, color: "var(--red)" }} /> Data</div>
              <div className="label lab4"><BotIcon      style={{ width: 18, height: 18, color: "var(--red)" }} /> People</div>
              <div className="label lab5"><FlowIcon     style={{ width: 18, height: 18, color: "var(--red)" }} /> Processes</div>
              <div className="label lab6"><ShieldIcon   style={{ width: 18, height: 18, color: "var(--red)" }} /> Systems</div>
            </div>
            <ul className="diagram-mobile">
              <li><b>AI</b> Models and agents</li>
              <li><b>ERP</b> Dynamics 365 and integrations</li>
              <li><b>Data</b> Information and context</li>
              <li><b>People</b> Adoption and experience</li>
              <li><b>Processes</b> Automation and efficiency</li>
              <li><b>Systems</b> ERP and integrations</li>
            </ul>
          </Reveal>
          <Reveal delay={200}>
            <div className="integration-services">
              <h3>And the technology that underpins it all?</h3>
              <p>
                Our enterprise technology expertise continues to be the foundation
                for building consistent transformations.
              </p>
              <ul className="integration-list">
                {enterpriseServices.map(([title]) => (
                  <li key={title}><ArrowIcon />{title}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Enterprise services ── */}
      <section className="section legacy">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <div className="eyebrow">Enterprise technology</div>
                <h2>And the technology that underpins it all?</h2>
                <p>
                  Our enterprise technology expertise continues to be the foundation
                  for building consistent transformations.
                </p>
              </div>
              <Link className="link" href={routeMap.services["en-US"]}>
                View all services <ArrowIcon />
              </Link>
            </div>
          </Reveal>
          <div className="legacy-grid">
            {enterpriseServices.map(([title, text], i) => (
              <Reveal key={title} delay={i * 60}>
                <article className="legacy-card">
                  <div className="legacy-icon">
                    {[
                      <DatabaseIcon key="db" />,
                      <ShieldIcon   key="sh" />,
                      <LayersIcon   key="ly" />,
                      <FlowIcon     key="fl" />,
                      <BotIcon      key="bt" />,
                      <SparkIcon    key="sp" />,
                    ][i]}
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cases ── */}
      {cases.length > 0 && (
        <section className="section cases">
          <div className="container">
            <Reveal>
              <SectionHead
                eyebrow="Cases"
                title="Technology applied. Results proven."
                text="Experience built in partnership with organizations that trust UNIDAX."
                linkLabel="View all cases"
                linkHref={routeMap.cases["en-US"]}
              />
            </Reveal>
            <div className="case-grid">
              {cases.map((item, i) => (
                <Reveal key={item.client} delay={i * 80}>
                  <article className="case">
                    <div className="case-art">
                      <span className="case-brand">{item.client}</span>
                    </div>
                    <div className="case-body">
                      <strong>{item.title}</strong>
                      <p>{item.summary}</p>
                      <Link className="link" href={`${routeMap.cases["en-US"]}/${item.slug}`}>
                        View case <ArrowIcon />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className="clients">
              <b>Companies that trust UNIDAX</b>
              {clients.map((c) => (
                <span className="client" key={c}>{c}</span>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection
        href="/en/contact"
        label="Talk to an expert"
        title="What challenge does your business need to solve?"
        text="The answer might lie in AI. Or in data, processes, systems, or integration. The first step is understanding the problem."
        label="Talk to an expert"
        href={routeMap.contact["en-US"]}
      >
        <div className="cta-note">
          Let&apos;s turn the next opportunity into an intelligent solution.
        </div>
      </CtaSection>
    </main>
  );
}
