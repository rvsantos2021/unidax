import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowIcon,
  SparkIcon,
  DatabaseIcon,
  FlowIcon,
  BotIcon,
  LayersIcon,
  ShieldIcon,
  UsersIcon,
  GaugeIcon,
  CodeIcon,
  SupportIcon,
} from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { DarkPanel } from "@/components/dark-panel";
import { CtaSection } from "@/components/cta-section";
import { SectionHead } from "@/components/section-head";
import { getContent } from "@/lib/content";
import { getSeoContent } from "@/lib/seo-content";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Services | UNIDAX",
  description:
    "Full enterprise technology: ERP, Dynamics 365, custom development, data, Power Platform, squads, and support. 35+ years transforming companies.",
  alternates: {
    canonical: "/en/services",
    languages: {
      "pt-BR": "https://www.unidax.com.br/servicos",
      "en-US": "https://www.unidax.com.br/en/services",
      "x-default": "https://www.unidax.com.br/servicos",
    },
  },
  openGraph: {
    title: "Services | UNIDAX",
    description:
      "Full enterprise technology: ERP, Dynamics 365, custom development, data, Power Platform, squads, and support. 35+ years transforming companies.",
    locale: "en_US",
  },
};

/* ─────────────────────────────────────────────────────────────
   Data
───────────────────────────────────────────────────────────── */

const { site, enterpriseServices, stats } = getContent("en-US");
const { enterpriseLandingPages } = getSeoContent("en-US");

/* ─────────────────────────────────────────────────────────────
   Local page data
───────────────────────────────────────────────────────────── */

const serviceIcons = [
  <LayersIcon key="erp" />,
  <CodeIcon key="dev" />,
  <DatabaseIcon key="data" />,
  <FlowIcon key="power" />,
  <UsersIcon key="squads" />,
  <SupportIcon key="support" />,
];

const serviceColors = [
  "#dc2747",
  "#5b6ef0",
  "#177245",
  "#f4ad1b",
  "#dc2747",
  "#5b6ef0",
];

const whyPoints = [
  {
    icon: <GaugeIcon />,
    title: "35+ years of experience",
    text: "More than three decades transforming Brazilian companies with technology — from planning through operation.",
  },
  {
    icon: <SparkIcon />,
    title: "AI integrated across the portfolio",
    text: "Every service can be enhanced with artificial intelligence — from ERPs to automations and agents.",
  },
  {
    icon: <ShieldIcon />,
    title: "Security and governance",
    text: "Architectures designed for compliance, data privacy, and operational continuity in critical environments.",
  },
  {
    icon: <BotIcon />,
    title: "Platform independence",
    text: "We select the best technology for each challenge — Microsoft, AWS, GCP, or open source.",
  },
];

const integrationHighlights = [
  "Microsoft Dynamics 365",
  "Azure & Power Platform",
  "OpenAI & Copilot",
  "AWS & Google Cloud",
  "API integrations",
  "Open Source & LLMs",
];

/* ─────────────────────────────────────────────────────────────
   SVG: Integration diagram
───────────────────────────────────────────────────────────── */
function IntegrationDiagramSVG() {
  return (
    <svg
      viewBox="0 0 400 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="srv-svg-illustration"
    >
      {/* Core central */}
      <rect
        x="160"
        y="120"
        width="80"
        height="80"
        rx="18"
        fill="#0d1b24"
        stroke="rgba(220,39,71,0.6)"
        strokeWidth="1.5"
      />
      <circle cx="200" cy="160" r="22" fill="rgba(220,39,71,0.15)" />
      <circle cx="200" cy="160" r="10" fill="rgba(220,39,71,0.6)" />

      {/* Satellite nodes */}
      {/* ERP — top */}
      <rect
        x="160"
        y="20"
        width="80"
        height="44"
        rx="10"
        fill="rgba(91,110,240,0.1)"
        stroke="rgba(91,110,240,0.4)"
        strokeWidth="1"
      />
      <text
        x="200"
        y="47"
        textAnchor="middle"
        fill="rgba(255,255,255,0.75)"
        fontSize="10"
        fontFamily="system-ui"
        fontWeight="700"
      >
        ERP / Dynamics
      </text>

      {/* Data — right */}
      <rect
        x="310"
        y="138"
        width="80"
        height="44"
        rx="10"
        fill="rgba(23,114,69,0.1)"
        stroke="rgba(23,114,69,0.4)"
        strokeWidth="1"
      />
      <text
        x="350"
        y="165"
        textAnchor="middle"
        fill="rgba(255,255,255,0.75)"
        fontSize="10"
        fontFamily="system-ui"
        fontWeight="700"
      >
        Data & BI
      </text>

      {/* Power Platform — bottom-right */}
      <rect
        x="270"
        y="248"
        width="80"
        height="44"
        rx="10"
        fill="rgba(244,173,27,0.1)"
        stroke="rgba(244,173,27,0.4)"
        strokeWidth="1"
      />
      <text
        x="310"
        y="274"
        textAnchor="middle"
        fill="rgba(255,255,255,0.75)"
        fontSize="10"
        fontFamily="system-ui"
        fontWeight="700"
      >
        Power Platform
      </text>

      {/* Support — bottom-left */}
      <rect
        x="50"
        y="248"
        width="80"
        height="44"
        rx="10"
        fill="rgba(220,39,71,0.08)"
        stroke="rgba(220,39,71,0.3)"
        strokeWidth="1"
      />
      <text
        x="90"
        y="274"
        textAnchor="middle"
        fill="rgba(255,255,255,0.75)"
        fontSize="10"
        fontFamily="system-ui"
        fontWeight="700"
      >
        Support
      </text>

      {/* Dev — left */}
      <rect
        x="10"
        y="138"
        width="80"
        height="44"
        rx="10"
        fill="rgba(91,110,240,0.1)"
        stroke="rgba(91,110,240,0.3)"
        strokeWidth="1"
      />
      <text
        x="50"
        y="162"
        textAnchor="middle"
        fill="rgba(255,255,255,0.75)"
        fontSize="9"
        fontFamily="system-ui"
        fontWeight="700"
      >
        Custom
      </text>
      <text
        x="50"
        y="174"
        textAnchor="middle"
        fill="rgba(255,255,255,0.75)"
        fontSize="9"
        fontFamily="system-ui"
        fontWeight="700"
      >
        Development
      </text>

      {/* Squads — top-left */}
      <rect
        x="30"
        y="30"
        width="80"
        height="44"
        rx="10"
        fill="rgba(220,39,71,0.08)"
        stroke="rgba(220,39,71,0.25)"
        strokeWidth="1"
      />
      <text
        x="70"
        y="57"
        textAnchor="middle"
        fill="rgba(255,255,255,0.75)"
        fontSize="10"
        fontFamily="system-ui"
        fontWeight="700"
      >
        Squads / IT
      </text>

      {/* Connections */}
      <line
        x1="200"
        y1="120"
        x2="200"
        y2="64"
        stroke="rgba(91,110,240,0.5)"
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <line
        x1="240"
        y1="160"
        x2="310"
        y2="160"
        stroke="rgba(23,114,69,0.5)"
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <line
        x1="220"
        y1="195"
        x2="275"
        y2="252"
        stroke="rgba(244,173,27,0.5)"
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <line
        x1="180"
        y1="195"
        x2="125"
        y2="252"
        stroke="rgba(220,39,71,0.4)"
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <line
        x1="160"
        y1="160"
        x2="90"
        y2="160"
        stroke="rgba(91,110,240,0.4)"
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <line
        x1="170"
        y1="125"
        x2="105"
        y2="68"
        stroke="rgba(220,39,71,0.35)"
        strokeWidth="1"
        strokeDasharray="4 3"
      />

      {/* Central label */}
      <text
        x="200"
        y="318"
        textAnchor="middle"
        fill="rgba(255,255,255,0.3)"
        fontSize="9"
        fontFamily="system-ui"
      >
        UNIDAX integrated ecosystem
      </text>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Page
───────────────────────────────────────────────────────────── */

export default function EnServicesPage() {
  return (
    <main id="main-content">
      {/* ── Hero ── */}
      <PageHero
        eyebrow="Services"
        cta="Talk to an expert"
        ctaHref="/en/contact"
        title="The technology that sustains transformation."
        text="Beyond AI, UNIDAX delivers the technological foundation needed to integrate systems, data, processes, and people — with over 35 years of experience in Brazilian enterprises."
        image="/assets/img/servicos-hero.webp"
      />

      {/* ── Impact numbers ── */}
      <section className="section-sm srv-impact-bar">
        <div className="container">
          <div className="srv-impact-grid">
            {stats.map(([value, label]) => (
              <Reveal key={value}>
                <div className="srv-impact-item">
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Intro + Diagram ── */}
      <section className="section">
        <div className="container">
          <div className="srv-intro-layout">
            <div className="srv-intro-text">
              <Reveal>
                <div className="eyebrow">Enterprise capability</div>
                <h2>Experience to connect strategy and execution.</h2>
                <p
                  className="content-intro"
                  style={{ marginTop: 16, fontSize: 14, lineHeight: 1.75 }}
                >
                  Transformation projects are rarely just about AI. They require systems,
                  integrations, data, automation, people, and sustainment. That is why our
                  scope is broad — and every service can be enhanced with artificial intelligence
                  when it makes sense for the business.
                </p>
                <p style={{ fontSize: 14, lineHeight: 1.75 }}>
                  With 100+ clients served, 300+ projects delivered, and 280,000+ hours of
                  accumulated experience, UNIDAX combines technical depth with business vision
                  to turn real challenges into solutions that work in production.
                </p>
              </Reveal>
            </div>

            <Reveal delay={120} className="srv-intro-visual">
              <div className="srv-visual-panel">
                <div className="srv-visual-label">
                  UNIDAX service integration
                </div>
                <IntegrationDiagramSVG />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Services grid ── */}
      <section className="section srv-services-section" id="services">
        <div className="container">
          <SectionHead
            eyebrow="Portfolio"
            title="Six areas of practice, one integrated ecosystem."
            text="Each service can be contracted independently or combined with others to form a complete transformation solution."
          />
          <div className="srv-service-grid">
            {enterpriseServices.map(([title, text], i) => {
              const lp = enterpriseLandingPages[i];
              return (
                <Reveal key={title} delay={i * 60}>
                  <article className="srv-service-card">
                    <div
                      className="srv-service-icon"
                      style={{
                        color: serviceColors[i],
                        background: `${serviceColors[i]}18`,
                      }}
                    >
                      {serviceIcons[i]}
                    </div>
                    <span className="srv-service-num">0{i + 1}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    {lp && (
                      <Link
                        className="link"
                        href={`/en/services/${lp.slug}`}
                        aria-label={`Learn about the service: ${title}`}
                      >
                        Learn about the service <ArrowIcon />
                      </Link>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Why UNIDAX ── */}
      <section className="section srv-why">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Why UNIDAX</div>
            <h2>Over 35 years building technology that works.</h2>
          </Reveal>
          <div className="srv-why-grid">
            {whyPoints.map((p, i) => (
              <Reveal key={p.title} delay={i * 70}>
                <div className="srv-why-card">
                  <div className="srv-why-icon">{p.icon}</div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Integration ── */}
      <DarkPanel
        eyebrow="Integration"
        title="The value lies in connecting the parts."
      >
        <p
          className="content-intro"
          style={{ marginTop: 16, fontSize: 14, lineHeight: 1.75 }}
        >
          ERPs, applications, data, automations, and AI need to share context and business
          rules. Our experience lets us treat transformation as a system — not as a collection
          of disconnected tools.
        </p>
        <div className="srv-tech-cloud">
          {integrationHighlights.map((item, i) => (
            <Reveal key={item} delay={(i % 3) * 60}>
              <div className="srv-tech-item">
                <span className="srv-tech-icon">{item.slice(0, 2)}</span>
                {item}
              </div>
            </Reveal>
          ))}
        </div>
      </DarkPanel>

      {/* ── AI in the services portfolio ── */}
      <section className="section srv-ai-section">
        <div className="container">
          <div className="srv-ai-layout">
            <Reveal>
              <div className="eyebrow">AI + Services</div>
              <h2>Artificial intelligence at every layer of the operation.</h2>
              <p style={{ fontSize: 14, lineHeight: 1.75, marginTop: 14, maxWidth: 540 }}>
                UNIDAX integrates AI across the enterprise services portfolio — enhancing ERPs
                with demand forecasting, data with intelligent analytics, automations with
                Power Platform, and AI agents in support and service processes.
              </p>
              <Link
                className="btn btn-primary"
                href="/en/ai"
                style={{ marginTop: 18 }}
              >
                See AI &amp; Transformation <ArrowIcon />
              </Link>
            </Reveal>
            <div className="srv-ai-cards">
              {[
                {
                  tag: "ERP + AI",
                  title: "Dynamics 365 with Copilot",
                  text: "Native Microsoft Copilot integration into ERP for real-time decision support.",
                  color: "#5b6ef0",
                },
                {
                  tag: "Data + AI",
                  title: "Predictive analytics",
                  text: "Models that anticipate demand, detect anomalies, and recommend actions based on operational data.",
                  color: "#177245",
                },
                {
                  tag: "Automation + AI",
                  title: "Intelligent Power Platform",
                  text: "Flows that automatically extract, classify, and process documents with AI.",
                  color: "#f4ad1b",
                },
                {
                  tag: "Squads + AI",
                  title: "AI-augmented teams",
                  text: "Squads equipped with AI tools to deliver more with higher quality.",
                  color: "#dc2747",
                },
              ].map((card, i) => (
                <Reveal key={card.tag} delay={i * 70}>
                  <div
                    className="srv-ai-card"
                    style={{ borderTopColor: card.color }}
                  >
                    <span
                      className="srv-ai-tag"
                      style={{ color: card.color, background: `${card.color}18` }}
                    >
                      {card.tag}
                    </span>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <CtaSection
        href="/en/contact"
        label="Talk to an expert"
        title="Where does your operation need to evolve?"
        text="We can start with AI, data, systems, processes, or integration. No template, no empty promises."
        label="Talk to an expert"
        href="/en/contact"
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: site.url },
          { name: "Services", url: `${site.url}/en/services` },
        ]}
      />
    </main>
  );
}
