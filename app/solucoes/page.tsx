import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowIcon,
  SparkIcon,
  BotIcon,
  DatabaseIcon,
  FlowIcon,
  LayersIcon,
  ShieldIcon,
  TargetIcon,
  UsersIcon,
  GaugeIcon,
  CodeIcon,
  CloudIcon,
} from "@/components/icons";
import { solutionsPage } from "@/lib/content";
import { getCasesCMS } from "@/lib/cms";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { DarkPanel } from "@/components/dark-panel";
import { CtaSection } from "@/components/cta-section";
import { SectionHead } from "@/components/section-head";

export const metadata: Metadata = {
  title: "Soluções | UNIDAX",
  description:
    "Soluções de IA e tecnologia empresarial que combinam estratégia, dados e sistemas para resolver desafios reais de negócio — do diagnóstico ao deploy, com resultado mensurável.",
  openGraph: {
    title: "Soluções | UNIDAX",
    description:
      "Soluções de IA e tecnologia empresarial que combinam estratégia, dados e sistemas para resolver desafios reais de negócio — do diagnóstico ao deploy, com resultado mensurável.",
  },
};

/* ─────────────────────────────────────────────────────────────
   Dados locais
───────────────────────────────────────────────────────────── */

const solutionIcons: Record<string, React.ReactNode> = {
  "ia-erp": <LayersIcon />,
  "agentes-atendimento": <BotIcon />,
  "dados-ia": <DatabaseIcon />,
  "automacao-processos": <FlowIcon />,
  "transformacao-digital": <CloudIcon />,
  "ia-produtividade": <SparkIcon />,
};

const solutionColors: Record<string, string> = {
  "ia-erp": "#5b6ef0",
  "agentes-atendimento": "#dc2747",
  "dados-ia": "#177245",
  "automacao-processos": "#f4ad1b",
  "transformacao-digital": "#5b6ef0",
  "ia-produtividade": "#dc2747",
};

const differentialIcons = [<TargetIcon key="t" />, <UsersIcon key="u" />, <GaugeIcon key="g" />];
const differentialColors = ["#dc2747", "#5b6ef0", "#177245"];

const faqItems = [
  {
    q: "O que é uma solução UNIDAX?",
    a: "É um projeto completo que começa pelo problema de negócio e termina com resultado mensurável em produção. Inclui diagnóstico, estratégia, implementação, dados e IA — entregues por um único parceiro.",
  },
  {
    q: "Como escolher entre as soluções do portfólio?",
    a: "O ponto de partida é o desafio do seu negócio, não a tecnologia. Mapeamos o contexto, os dados disponíveis e as restrições antes de recomendar qual combinação de soluções faz mais sentido.",
  },
  {
    q: "Uma solução pode combinar mais de uma área?",
    a: "Sim — e esse é o diferencial da UNIDAX. Dados + IA, ERP + Copilot, Power Platform + agentes: combinações são o que gera resultado real. Nossa atuação end-to-end elimina a fricção entre tecnologias.",
  },
  {
    q: "Quanto tempo leva para ver resultados?",
    a: "Depende do escopo e da maturidade de dados. Com um caso de uso bem definido, um piloto com métricas visíveis pode ser entregue em semanas. Para soluções completas, o cronograma é definido no diagnóstico.",
  },
  {
    q: "A UNIDAX cuida da mudança e adoção?",
    a: "Sim. Gestão de mudança, treinamento de usuários e plano de adoção são parte do escopo — não apêndices. O sucesso é medido pelo uso real, não pelo deploy.",
  },
];

/* ─────────────────────────────────────────────────────────────
   SVGs inline
───────────────────────────────────────────────────────────── */

function ValueChainSVG() {
  return (
    <svg
      viewBox="0 0 420 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="sol-svg-illustration"
    >
      {/* Cadeia de valor */}
      {[
        { x: 20, label: "Problema", color: "rgba(220,39,71,0.6)" },
        { x: 100, label: "Estratégia", color: "rgba(244,173,27,0.6)" },
        { x: 180, label: "Dados", color: "rgba(91,110,240,0.6)" },
        { x: 260, label: "Solução", color: "rgba(23,114,69,0.6)" },
        { x: 340, label: "Resultado", color: "rgba(220,39,71,0.9)" },
      ].map((step, i) => (
        <g key={step.label}>
          <circle
            cx={step.x + 30}
            cy={110}
            r="30"
            fill="#0d1b24"
            stroke={step.color}
            strokeWidth="1.5"
          />
          <circle cx={step.x + 30} cy={110} r="12" fill={step.color} opacity="0.5" />
          <text
            x={step.x + 30}
            y={158}
            textAnchor="middle"
            fill="rgba(255,255,255,0.65)"
            fontSize="9"
            fontFamily="system-ui"
            fontWeight="700"
          >
            {step.label}
          </text>
          {i < 4 && (
            <line
              x1={step.x + 61}
              y1={110}
              x2={step.x + 69}
              y2={110}
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
          )}
        </g>
      ))}

      {/* Arco de valor */}
      <path
        d="M 50 110 Q 210 40 370 110"
        stroke="rgba(220,39,71,0.3)"
        strokeWidth="1"
        strokeDasharray="5 3"
        fill="none"
      />

      {/* Label */}
      <text
        x="210"
        y="30"
        textAnchor="middle"
        fill="rgba(220,39,71,0.6)"
        fontSize="9"
        fontFamily="system-ui"
        fontWeight="700"
        letterSpacing="0.1em"
      >
        CADEIA DE VALOR UNIDAX
      </text>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Página
───────────────────────────────────────────────────────────── */

export default async function SolucoesPage() {
  const cases = await getCasesCMS();

  return (
    <main>
      {/* ── Hero ── */}
      <PageHero
        eyebrow="Soluções"
        title="Do problema ao resultado. Sem atalhos."
        text="Uma solução UNIDAX combina estratégia, dados, sistemas e IA para resolver um desafio específico de negócio — do diagnóstico ao deploy, com resultado mensurável."
        image="/assets/img/solucoes-hero.webp"
      />

      {/* ── Proposta de valor + visual ── */}
      <section className="section sol-value">
        <div className="container">
          <div className="sol-value-layout">
            <div className="sol-value-text">
              <Reveal>
                <div className="eyebrow">Por que é diferente</div>
                <h2>Uma solução, não uma ferramenta.</h2>
                <p style={{ fontSize: 14, lineHeight: 1.75, marginTop: 14, maxWidth: 520 }}>
                  Enquanto ferramentas resolvem tarefas, soluções resolvem
                  problemas. A UNIDAX entrega projetos completos — da estratégia
                  ao código — com resultado mensurável e equipe dedicada. Sem
                  template e sem promessa vaga.
                </p>
              </Reveal>
              <div className="sol-differentials">
                {solutionsPage.differentials.map((d, i) => (
                  <Reveal key={d.title} delay={i * 80}>
                    <div
                      className="sol-diff-card"
                      style={{ borderTopColor: differentialColors[i] }}
                    >
                      <div
                        className="sol-diff-icon"
                        style={{
                          color: differentialColors[i],
                          background: `${differentialColors[i]}18`,
                        }}
                      >
                        {differentialIcons[i]}
                      </div>
                      <h3>{d.title}</h3>
                      <p>{d.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={150} className="sol-value-visual">
              <div className="sol-visual-panel">
                <div className="sol-visual-label">Da hipótese ao resultado</div>
                <ValueChainSVG />
                <div className="sol-visual-legend">
                  {[
                    { color: "rgba(220,39,71,0.8)", label: "Diagnóstico & estratégia" },
                    { color: "rgba(91,110,240,0.8)", label: "Dados & sistemas" },
                    { color: "rgba(23,114,69,0.8)", label: "Resultado mensurável" },
                  ].map((l) => (
                    <span key={l.label} className="sol-legend-item">
                      <i style={{ background: l.color }} />
                      {l.label}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Grid de soluções ── */}
      <section className="section solucoes-grid-section" id="solucoes">
        <div className="container">
          <SectionHead
            eyebrow="Portfólio"
            title="Soluções para desafios reais de negócio."
            text="Cada solução combina tecnologia, dados e experiência setorial para entregar resultado mensurável."
          />
          <div className="solucoes-grid">
            {solutionsPage.solutions.map((s, i) => (
              <Reveal key={s.slug} delay={i * 60}>
                <article
                  className="solucoes-card"
                  style={{
                    borderTopColor:
                      solutionColors[s.slug] ?? "var(--red)",
                  }}
                >
                  <div className="sol-card-header">
                    <div
                      className="sol-card-icon"
                      style={{
                        color: solutionColors[s.slug] ?? "var(--red)",
                        background: `${solutionColors[s.slug] ?? "var(--red)"}18`,
                      }}
                    >
                      {solutionIcons[s.slug]}
                    </div>
                    <span
                      className="solucoes-card-tagline"
                      style={{ color: solutionColors[s.slug] ?? "var(--gold)" }}
                    >
                      {s.tagline}
                    </span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <ul className="solucoes-capabilities">
                    {s.capabilities.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  <Link
                    className="btn btn-outline solucoes-card-cta"
                    href={s.href}
                    aria-label={`Falar sobre ${s.title}`}
                  >
                    Falar sobre essa solução <ArrowIcon />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Metodologia ── */}
      <section className="section solucoes-method">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Como implementamos</div>
            <h2>Do diagnóstico à escala, sem pular etapas.</h2>
            <p
              style={{
                fontSize: 14,
                lineHeight: 1.72,
                maxWidth: 680,
                marginTop: 12,
              }}
            >
              Cada fase reduz incerteza e aumenta clareza sobre valor, risco e
              viabilidade. Nenhum cliente escala antes de ter evidência de
              resultado.
            </p>
          </Reveal>
          <div className="solucoes-stepper">
            {solutionsPage.methodology.map((step, i) => (
              <Reveal key={step.num} delay={i * 70}>
                <div className="solucoes-step">
                  <div className="solucoes-step-num">{step.num}</div>
                  <strong>{step.title}</strong>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Segmentos ── */}
      <DarkPanel eyebrow="Por segmento" title="Soluções aplicadas ao seu setor.">
        <p
          className="content-intro"
          style={{ marginTop: 12, fontSize: 14, lineHeight: 1.72 }}
        >
          A UNIDAX atua em múltiplos segmentos com profundidade setorial — do
          diagnóstico às especificidades regulatórias e operacionais de cada
          indústria.
        </p>
        <div className="solucoes-segments">
          {solutionsPage.segments.map((seg, i) => (
            <Reveal key={seg.title} delay={i * 60}>
              <div className="solucoes-segment">
                <h3>{seg.title}</h3>
                <ul>
                  {seg.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </DarkPanel>

      {/* ── FAQ ── */}
      <section className="section sol-faq">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Dúvidas frequentes</div>
            <h2>O que você precisa saber antes de começar.</h2>
          </Reveal>
          <div className="faq-list" style={{ marginTop: 32 }}>
            {faqItems.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cases (condicional) ── */}
      {cases.length > 0 && (
        <section className="section cases">
          <div className="container">
            <Reveal>
              <div className="eyebrow">Casos reais</div>
              <h2>Clientes que transformaram o negócio.</h2>
            </Reveal>
            <div className="case-grid" style={{ marginTop: 40 }}>
              {cases.slice(0, 3).map((c, i) => (
                <Reveal key={c.slug} delay={i * 70}>
                  <article className="case">
                    <div className="case-art">
                      <span className="case-brand">{c.client}</span>
                    </div>
                    <div className="case-body">
                      <div className="tag">{c.category}</div>
                      <strong>{c.title}</strong>
                      <p>{c.summary}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA final ── */}
      <CtaSection
        title="Qual desafio a sua operação enfrenta hoje?"
        text="Vamos mapear as soluções certas para o seu contexto — sem template e sem promessa vaga."
        label="Iniciar uma conversa"
      />
    </main>
  );
}
