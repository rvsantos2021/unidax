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
  CloudIcon,
  SupportIcon,
} from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { DarkPanel } from "@/components/dark-panel";
import { CtaSection } from "@/components/cta-section";
import { SectionHead } from "@/components/section-head";
import { enterpriseServices, stats, site } from "@/lib/content";
import { enterpriseLandingPages } from "@/lib/seo-content";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Serviços | UNIDAX",
  description:
    "Tecnologia empresarial completa: ERP, Dynamics 365, desenvolvimento de sistemas, dados, Power Platform, squads e sustentação. +35 anos transformando empresas.",
  openGraph: {
    title: "Serviços | UNIDAX",
    description:
      "Tecnologia empresarial completa: ERP, Dynamics 365, desenvolvimento de sistemas, dados, Power Platform, squads e sustentação. +35 anos transformando empresas.",
  },
  alternates: {
    canonical: '/servicos',
    languages: {
      'pt-BR': 'https://www.unidax.com.br/servicos',
      'en-US': 'https://www.unidax.com.br/en/services',
      'x-default': 'https://www.unidax.com.br/servicos',
    },
  },
};

/* ─────────────────────────────────────────────────────────────
   Dados locais da página
───────────────────────────────────────────────────────────── */

const serviceIcons = [
  <LayersIcon key="erp" />,
  <CodeIcon key="dev" />,
  <DatabaseIcon key="data" />,
  <FlowIcon key="power" />,
  <UsersIcon key="squads" />,
  <SupportIcon key="suporte" />,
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
    title: "+35 anos de experiência",
    text: "Mais de três décadas transformando empresas brasileiras com tecnologia — do planejamento à operação.",
  },
  {
    icon: <SparkIcon />,
    title: "IA integrada ao portfólio",
    text: "Cada serviço pode ser potencializado com inteligência artificial — de ERPs a automações e agentes.",
  },
  {
    icon: <ShieldIcon />,
    title: "Segurança e governança",
    text: "Arquiteturas pensadas para compliance, LGPD e continuidade operacional em ambientes críticos.",
  },
  {
    icon: <BotIcon />,
    title: "Independência de plataforma",
    text: "Selecionamos a melhor tecnologia para cada desafio — Microsoft, AWS, GCP ou open source.",
  },
];

const integrationHighlights = [
  "Microsoft Dynamics 365",
  "Azure & Power Platform",
  "OpenAI & Copilot",
  "AWS & Google Cloud",
  "Integrações via API",
  "Open Source & LLMs",
];

/* ─────────────────────────────────────────────────────────────
   SVG: Diagrama de integração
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

      {/* Nós satélites */}
      {/* ERP — topo */}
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

      {/* Dados — direita */}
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
        Dados & BI
      </text>

      {/* Power Platform — baixo-direita */}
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

      {/* Suporte — baixo-esquerda */}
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
        Sustentação
      </text>

      {/* Dev — esquerda */}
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
        Desenvolvimento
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
        de Sistemas
      </text>

      {/* Squads — topo-esquerda */}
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
        Squads / TI
      </text>

      {/* Conexões */}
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

      {/* Label central */}
      <text
        x="200"
        y="318"
        textAnchor="middle"
        fill="rgba(255,255,255,0.3)"
        fontSize="9"
        fontFamily="system-ui"
      >
        Ecossistema integrado UNIDAX
      </text>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Página
───────────────────────────────────────────────────────────── */

export default function ServicosPage() {
  return (
    <main id="main-content">
      {/* ── Hero ── */}
      <PageHero
        eyebrow="Serviços"
        title="A tecnologia que sustenta a transformação."
        text="Além de IA, a UNIDAX entrega a base tecnológica necessária para integrar sistemas, dados, processos e pessoas — com mais de 35 anos de experiência em empresas brasileiras."
        image="/assets/img/servicos-hero.webp"
      />

      {/* ── Impacto em números ── */}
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

      {/* ── Introdução + Diagrama ── */}
      <section className="section">
        <div className="container">
          <div className="srv-intro-layout">
            <div className="srv-intro-text">
              <Reveal>
                <div className="eyebrow">Capacidade empresarial</div>
                <h2>Experiência para conectar estratégia e execução.</h2>
                <p
                  className="content-intro"
                  style={{ marginTop: 16, fontSize: 14, lineHeight: 1.75 }}
                >
                  Projetos de transformação raramente são apenas de IA. Eles
                  exigem sistemas, integrações, dados, automação, pessoas e
                  sustentação. É por isso que nossa atuação é ampla — e cada
                  serviço pode ser potencializado com inteligência artificial
                  quando faz sentido para o negócio.
                </p>
                <p style={{ fontSize: 14, lineHeight: 1.75 }}>
                  Com +100 clientes atendidos, +300 projetos entregues e +280
                  mil horas de experiência acumulada, a UNIDAX combina
                  profundidade técnica com visão de negócio para transformar
                  desafios reais em soluções que funcionam em produção.
                </p>
              </Reveal>
            </div>

            <Reveal delay={120} className="srv-intro-visual">
              <div className="srv-visual-panel">
                <div className="srv-visual-label">
                  Integração de serviços UNIDAX
                </div>
                <IntegrationDiagramSVG />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Grid de serviços ── */}
      <section className="section srv-services-section" id="servicos">
        <div className="container">
          <SectionHead
            eyebrow="Portfólio"
            title="Seis áreas de atuação, um ecossistema integrado."
            text="Cada serviço pode ser contratado de forma independente ou combinado com outros para compor uma solução completa de transformação."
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
                        href={`/servicos/${lp.slug}`}
                        aria-label={`Conhecer o serviço: ${title}`}
                      >
                        Conhecer o serviço <ArrowIcon />
                      </Link>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Por que UNIDAX ── */}
      <section className="section srv-why">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Por que UNIDAX</div>
            <h2>Mais de 35 anos construindo tecnologia que funciona.</h2>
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

      {/* ── Integração ── */}
      <DarkPanel
        eyebrow="Integração"
        title="O valor está na conexão entre as partes."
      >
        <p
          className="content-intro"
          style={{ marginTop: 16, fontSize: 14, lineHeight: 1.75 }}
        >
          ERP, aplicações, dados, automações e IA precisam compartilhar
          contexto e regras de negócio. Nossa experiência permite tratar a
          transformação como um sistema — não como uma coleção de ferramentas
          desconexas.
        </p>
        <div className="srv-tech-cloud">
          {integrationHighlights.map((item, i) => (
            <Reveal key={item} delay={i % 3 * 60}>
              <div className="srv-tech-item">
                <span className="srv-tech-icon">{item.slice(0, 2)}</span>
                {item}
              </div>
            </Reveal>
          ))}
        </div>
      </DarkPanel>

      {/* ── IA no portfólio de serviços ── */}
      <section className="section srv-ai-section">
        <div className="container">
          <div className="srv-ai-layout">
            <Reveal>
              <div className="eyebrow">IA + Serviços</div>
              <h2>Inteligência artificial em cada camada da operação.</h2>
              <p style={{ fontSize: 14, lineHeight: 1.75, marginTop: 14, maxWidth: 540 }}>
                A UNIDAX integra IA ao portfólio de serviços empresariais —
                potencializando ERPs com previsão de demanda, dados com
                analytics inteligente, automações com Power Platform e agentes
                de IA em processos de atendimento e suporte.
              </p>
              <Link
                className="btn btn-primary"
                href="/ia"
                style={{ marginTop: 18 }}
              >
                Ver IA &amp; Transformação <ArrowIcon />
              </Link>
            </Reveal>
            <div className="srv-ai-cards">
              {[
                {
                  tag: "ERP + IA",
                  title: "Dynamics 365 com Copilot",
                  text: "Integração nativa do Microsoft Copilot ao ERP para apoio à decisão em tempo real.",
                  color: "#5b6ef0",
                },
                {
                  tag: "Dados + IA",
                  title: "Analytics preditivo",
                  text: "Modelos que antecipam demanda, detectam anomalias e recomendam ações com base em dados operacionais.",
                  color: "#177245",
                },
                {
                  tag: "Automação + IA",
                  title: "Power Platform inteligente",
                  text: "Fluxos que extraem, classificam e processam documentos automaticamente com IA.",
                  color: "#f4ad1b",
                },
                {
                  tag: "Squads + IA",
                  title: "Times aumentados com IA",
                  text: "Squads equipados com ferramentas de IA para produzir mais com maior qualidade.",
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

      {/* ── CTA final ── */}
      <CtaSection
        title="Onde sua operação precisa evoluir?"
        text="Podemos começar por IA, dados, sistemas, processos ou integração. Sem template e sem promessa vaga."
        label="Conversar com um especialista"
      />
      <BreadcrumbJsonLd items={[{ name: "Início", url: site.url }, { name: "Serviços", url: `${site.url}/servicos` }]} />
    </main>
  );
}
