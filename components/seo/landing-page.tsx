import { CtaSection } from "@/components/cta-section";
import { DarkPanel } from "@/components/dark-panel";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { FaqSection, BreadcrumbJsonLd } from "@/components/seo/json-ld";
import {
  ArrowIcon,
  SparkIcon,
  ShieldIcon,
  LayersIcon,
  FlowIcon,
  DatabaseIcon,
  UsersIcon,
  GaugeIcon,
  CodeIcon,
  CloudIcon,
  SupportIcon,
} from "@/components/icons";
import { site } from "@/lib/content";
import type { LandingContent } from "@/lib/seo-content";
import Link from "next/link";

/* ─────────────────────────────────────────────────────────────
   Mapeamento de ícones por slug
───────────────────────────────────────────────────────────── */
const slugIcons: Record<string, React.ReactNode> = {
  "erp-dynamics": <LayersIcon />,
  "desenvolvimento-de-sistemas": <CodeIcon />,
  "data-analytics": <DatabaseIcon />,
  "power-platform": <FlowIcon />,
  "outsourcing-squads": <UsersIcon />,
  "suporte-sustentacao": <SupportIcon />,
  "desenvolvimento-de-sistemas-de-ia": <SparkIcon />,
  "consultoria-estrategica-em-ia": <GaugeIcon />,
  "agentes-de-ia-para-empresas": <CloudIcon />,
};

const slugHeroImages: Record<string, string> = {
  "desenvolvimento-de-sistemas-de-ia": "/assets/img/ia-hero.webp",
  "consultoria-estrategica-em-ia":     "/assets/img/ia-hero.webp",
  "agentes-de-ia-para-empresas":       "/assets/img/ia-hero.webp",
  "erp-dynamics":                      "/assets/img/servicos-hero.webp",
  "desenvolvimento-de-sistemas":       "/assets/img/servicos-hero.webp",
  "data-analytics":                    "/assets/img/servicos-hero.webp",
  "power-platform":                    "/assets/img/servicos-hero.webp",
  "outsourcing-squads":                "/assets/img/servicos-hero.webp",
  "suporte-sustentacao":               "/assets/img/servicos-hero.webp",
};

const slugColors: Record<string, string> = {
  "erp-dynamics": "#5b6ef0",
  "desenvolvimento-de-sistemas": "#dc2747",
  "data-analytics": "#177245",
  "power-platform": "#f4ad1b",
  "outsourcing-squads": "#5b6ef0",
  "suporte-sustentacao": "#dc2747",
  "desenvolvimento-de-sistemas-de-ia": "#dc2747",
  "consultoria-estrategica-em-ia": "#f4ad1b",
  "agentes-de-ia-para-empresas": "#5b6ef0",
};

/* ─────────────────────────────────────────────────────────────
   Componente de métrica de impacto inline por slug
───────────────────────────────────────────────────────────── */
const slugMetrics: Record<string, Array<{ value: string; label: string }>> = {
  "erp-dynamics": [
    { value: "+35", label: "anos com Microsoft" },
    { value: "+100", label: "clientes atendidos" },
    { value: "360°", label: "visão integrada" },
    { value: "ERP+CRM", label: "em uma plataforma" },
  ],
  "desenvolvimento-de-sistemas": [
    { value: "+300", label: "projetos entregues" },
    { value: "+280K", label: "horas de experiência" },
    { value: "Full-stack", label: "front e back" },
    { value: "API-first", label: "arquitetura" },
  ],
  "data-analytics": [
    { value: "Real-time", label: "analytics" },
    { value: "BI+IA", label: "combinados" },
    { value: "Governança", label: "de dados" },
    { value: "LGPD", label: "compliance" },
  ],
  "power-platform": [
    { value: "No/Low", label: "code" },
    { value: "Copilot", label: "integrado" },
    { value: "Power BI", label: "analytics" },
    { value: "Teams+D365", label: "integração" },
  ],
  "outsourcing-squads": [
    { value: "Squads", label: "dedicados" },
    { value: "Ágil", label: "metodologia" },
    { value: "Sênior", label: "perfis" },
    { value: "Flex", label: "alocação" },
  ],
  "suporte-sustentacao": [
    { value: "24x5", label: "disponibilidade" },
    { value: "SLA", label: "garantido" },
    { value: "Crítico", label: "atendimento" },
    { value: "Contínua", label: "evolução" },
  ],
};

/* ─────────────────────────────────────────────────────────────
   Componente principal
───────────────────────────────────────────────────────────── */

export function LandingPage({ item, kind }: { item: LandingContent; kind: "ia" | "servicos" }) {
  const path = `/${kind}/${item.slug}`;
  const crumbs = [
    { name: "Início", url: site.url },
    {
      name: kind === "ia" ? "IA & Transformação" : "Serviços",
      url: `${site.url}/${kind === "ia" ? "ia" : "servicos"}`,
    },
    { name: item.title, url: `${site.url}${path}` },
  ];
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": item.serviceType,
    name: item.title,
    description: item.description,
    url: `${site.url}${path}`,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: { "@type": "Country", name: "Brasil" },
  };

  const icon = slugIcons[item.slug];
  const color = slugColors[item.slug] ?? "#dc2747";
  const metrics = slugMetrics[item.slug];
  const heroImage = slugHeroImages[item.slug];

  return (
    <main>
      <BreadcrumbJsonLd items={crumbs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* ── Hero ── */}
      <PageHero eyebrow={item.eyebrow} title={item.h1} text={item.description} image={heroImage} />

      {/* ── Métricas de impacto (quando disponíveis) ── */}
      {metrics && (
        <section className="section-sm lp-impact-bar">
          <div className="container">
            <div className="lp-impact-grid">
              {metrics.map((m) => (
                <Reveal key={m.value}>
                  <div className="lp-impact-item">
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Introdução ── */}
      <section className="section">
        <div className="container">
          <div className="lp-intro-layout">
            <div className="lp-intro-text">
              <Reveal>
                <div className="eyebrow">Abordagem UNIDAX</div>
                <h2>Começar pelo desafio. Projetar a solução com critério.</h2>
                <p style={{ fontSize: 14, lineHeight: 1.75, marginTop: 14, maxWidth: 580 }}>
                  {item.intro}
                </p>
              </Reveal>
            </div>
            {icon && (
              <Reveal delay={120} className="lp-intro-visual">
                <div className="lp-visual-panel">
                  <div
                    className="lp-service-icon-large"
                    style={{
                      color,
                      background: `${color}15`,
                      border: `1px solid ${color}30`,
                    }}
                  >
                    {icon}
                  </div>
                  <div className="lp-visual-label">{item.eyebrow}</div>
                  <div className="lp-visual-tagline">{item.title}</div>
                  <Link
                    className="btn btn-outline lp-visual-cta"
                    href={`/contato?interesse=${encodeURIComponent(item.title)}`}
                    style={{ borderColor: `${color}50`, color }}
                  >
                    {item.cta} <ArrowIcon />
                  </Link>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* ── Benefícios ── */}
      <section className="section lp-benefits-section">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Diferenciais</div>
            <h2>Por que faz diferença na prática.</h2>
          </Reveal>
          <div className="detail-grid" style={{ marginTop: 32 }}>
            {item.benefits.map((benefit, index) => (
              <Reveal key={benefit.title} delay={index * 70}>
                <article
                  className="detail-card lp-benefit-card"
                  style={{ borderTopColor: color }}
                >
                  <span className="number">0{index + 1}</span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Capacidades (quando disponíveis) ── */}
      {item.capabilities && item.capabilities.length > 0 && (
        <section className="section lp-capabilities-section">
          <div className="container">
            <Reveal>
              <div className="eyebrow">{item.capabilitiesEyebrow ?? "Capacidades"}</div>
              <h2>{item.capabilitiesTitle ?? "O que construímos e entregamos."}</h2>
              <p
                className="content-intro"
                style={{ marginTop: 12, fontSize: 14, lineHeight: 1.72 }}
              >
                Cada projeto tem contornos próprios. Estas são as capacidades que a UNIDAX traz
                para o seu contexto — com arquitetura, qualidade e governança.
              </p>
            </Reveal>
            <div className="capability-grid detail-grid" style={{ marginTop: 32 }}>
              {item.capabilities.map((cap, index) => (
                <Reveal key={cap.title} delay={index * 60}>
                  <article className="capability-card detail-card lp-cap-card">
                    <div
                      className="lp-cap-num"
                      style={{ color, background: `${color}15` }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <h3>{cap.title}</h3>
                    <p>{cap.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Deliverables (DarkPanel) ── */}
      <DarkPanel eyebrow="Escopo possível" title="Um caminho claro da descoberta à execução.">
        <p
          className="content-intro"
          style={{ marginTop: 12, fontSize: 14, lineHeight: 1.72 }}
        >
          As entregas finais são definidas de acordo com o contexto, a complexidade e os objetivos
          de cada iniciativa. Sem template — com clareza desde o diagnóstico.
        </p>
        <div className="bullet-list" style={{ marginTop: 28 }}>
          {item.deliverables.map((deliverable, index) => (
            <Reveal key={deliverable} delay={index * 45}>
              <div className="bullet lp-deliverable">
                <span className="lp-deliverable-num">0{index + 1}</span>
                <div>
                  <strong>{deliverable}</strong>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </DarkPanel>

      {/* ── Por que UNIDAX ── */}
      <section className="section lp-why">
        <div className="container">
          <div className="lp-why-layout">
            <Reveal>
              <div className="eyebrow">Por que UNIDAX</div>
              <h2>+35 anos de experiência em tecnologia empresarial.</h2>
              <p style={{ fontSize: 14, lineHeight: 1.75, marginTop: 14, maxWidth: 540 }}>
                Com mais de 100 clientes atendidos, +300 projetos entregues e +280 mil horas de
                experiência acumulada, a UNIDAX combina profundidade técnica com visão de negócio
                para transformar desafios reais em soluções que funcionam em produção.
              </p>
            </Reveal>
            <div className="lp-why-points">
              {[
                [
                  <ShieldIcon key="s" />,
                  "Segurança e governança",
                  "Arquiteturas pensadas para compliance, LGPD e continuidade operacional.",
                ],
                [
                  <LayersIcon key="l" />,
                  "Visão end-to-end",
                  "Da estratégia ao deploy: um único parceiro para todo o ciclo.",
                ],
                [
                  <FlowIcon key="f" />,
                  "Integração entre serviços",
                  "ERP, dados, IA, automação e pessoas conectados em um ecossistema coerente.",
                ],
                [
                  <SparkIcon key="sp" />,
                  "IA em cada camada",
                  "Potencializamos qualquer serviço com inteligência artificial quando agrega valor.",
                ],
              ].map(([icon, title, desc], i) => (
                <Reveal key={String(title)} delay={i * 60}>
                  <div className="lp-why-point">
                    <div
                      className="lp-why-icon"
                      style={{ color, background: `${color}18` }}
                    >
                      {icon as React.ReactNode}
                    </div>
                    <div>
                      <b>{String(title)}</b>
                      <p>{String(desc)}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <FaqSection
        title="Perguntas frequentes sobre este serviço."
        items={item.faqs}
      />

      {/* ── CTA final ── */}
      <CtaSection
        title={item.cta}
        text="Compartilhe o contexto. Ajudamos a definir o próximo passo mais adequado para o seu negócio."
        href={`/contato?interesse=${encodeURIComponent(item.title)}`}
        label="Conversar com especialista"
      />
    </main>
  );
}
