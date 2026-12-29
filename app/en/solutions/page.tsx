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
  CloudIcon,
} from "@/components/icons";
import { getCasesCMS } from "@/lib/cms";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { DarkPanel } from "@/components/dark-panel";
import { CtaSection } from "@/components/cta-section";
import { SectionHead } from "@/components/section-head";
import { routeMap } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Solutions | UNIDAX",
  description:
    "AI and enterprise technology solutions that combine strategy, data, and systems to solve real business challenges — from diagnosis to deployment, with measurable results.",
  alternates: {
    canonical: "/en/solutions",
    languages: {
      "pt-BR": "https://www.unidax.com.br/solucoes",
      "en-US": "https://www.unidax.com.br/en/solutions",
      "x-default": "https://www.unidax.com.br/solucoes",
    },
  },
  openGraph: {
    title: "Solutions | UNIDAX",
    description:
      "AI and enterprise technology solutions that combine strategy, data, and systems to solve real business challenges — from diagnosis to deployment, with measurable results.",
    locale: "en_US",
  },
};

/* ─────────────────────────────────────────────────────────────
   Local data — English translations of solutionsPage constants
───────────────────────────────────────────────────────────── */

const solutionIcons: Record<string, React.ReactNode> = {
  "ia-erp":               <LayersIcon />,
  "agentes-atendimento":  <BotIcon />,
  "dados-ia":             <DatabaseIcon />,
  "automacao-processos":  <FlowIcon />,
  "transformacao-digital":<CloudIcon />,
  "ia-produtividade":     <SparkIcon />,
};

const solutionColors: Record<string, string> = {
  "ia-erp":               "#5b6ef0",
  "agentes-atendimento":  "#dc2747",
  "dados-ia":             "#177245",
  "automacao-processos":  "#f4ad1b",
  "transformacao-digital":"#5b6ef0",
  "ia-produtividade":     "#dc2747",
};

const differentialIcons = [<TargetIcon key="t" />, <UsersIcon key="u" />, <GaugeIcon key="g" />];
const differentialColors = ["#dc2747", "#5b6ef0", "#177245"];

// English versions of solution titles, taglines, descriptions, capabilities, and CTA labels
const solutionsEn = [
  {
    slug: "ia-erp",
    title: "AI + ERP",
    tagline: "Intelligent decisions at the core of operations",
    description: "Integrates AI with Dynamics 365 for automation, demand forecasting, and real-time decision support. Reduces approval cycles, anticipates shortfalls, and connects intelligence to the operational flow.",
    capabilities: ["AI-ERP integration", "Demand forecasting", "Approval automation", "Intelligent reports", "Predictive alerts"],
    ctaLabel: "Talk about this solution",
  },
  {
    slug: "agentes-atendimento",
    title: "Agents for Support",
    tagline: "Support that learns, escalates, and resolves",
    description: "Agents connected to your knowledge base and systems for autonomous triage and resolution. Reduces human workload on low-complexity cases without losing quality.",
    capabilities: ["Triage agents", "RAG knowledge base", "CRM integration", "Intelligent escalation", "Support reports"],
    ctaLabel: "Talk about this solution",
  },
  {
    slug: "dados-ia",
    title: "Data + AI",
    tagline: "From scattered information to actionable intelligence",
    description: "Analytics layer + AI to transform operational data into alerts and recommendations. Combines data governance with models that generate insights at the right moment.",
    capabilities: ["Data lakehouse", "Predictive models", "AI-driven dashboards", "Automatic alerts", "Data governance"],
    ctaLabel: "Talk about this solution",
  },
  {
    slug: "automacao-processos",
    title: "Intelligent Automation",
    tagline: "Free your team from repetitive work",
    description: "Power Platform + AI to eliminate manual bottlenecks and automate workflows. Extracts data from documents, enforces business rules, and integrates systems without human intervention.",
    capabilities: ["Power Automate + AI", "Document extraction", "Automatic approvals", "System integration", "Flow monitoring"],
    ctaLabel: "Talk about this solution",
  },
  {
    slug: "transformacao-digital",
    title: "Digital Transformation",
    tagline: "Modernize operations without stopping the business",
    description: "Projects that connect systems, data, and people with integrated strategy and execution. From architecture to adoption, with change management and continuous support.",
    capabilities: ["Systems architecture", "Data migration", "API integration", "Change management", "Continuous support"],
    ctaLabel: "Talk about this solution",
  },
  {
    slug: "ia-produtividade",
    title: "AI for Productivity",
    tagline: "Your team with AI superpowers",
    description: "Copilot, internal semantic search, and role-based assistants to accelerate knowledge work. Reduces time on repetitive tasks and raises delivery quality.",
    capabilities: ["Microsoft Copilot", "Internal semantic search", "Document summarization", "Role-based assistants", "Training & adoption"],
    ctaLabel: "Talk about this solution",
  },
];

const differentialsEn = [
  { title: "Results-oriented",    text: "Every solution starts from a defined business problem with success metrics agreed before kick-off." },
  { title: "Integrated with the business", text: "We connect strategy, data, systems, and people — without treating AI as a layer separate from operations." },
  { title: "Built to scale",      text: "Architectures designed to evolve: from pilot to full production without rebuilding from scratch." },
];

const methodologyEn = [
  { num: "01", title: "Diagnosis",       text: "We map the problem, available data, and constraints before proposing any technology." },
  { num: "02", title: "Solution design", text: "We define architecture, integrations, success criteria, and the implementation plan." },
  { num: "03", title: "Pilot",           text: "We validate value at controlled scale before committing investment and team." },
  { num: "04", title: "Scale",           text: "We expand with governance, continuous monitoring, and an agreed evolution plan." },
];

const segmentsEn = [
  {
    title: "Education",
    bullets: ["Agents for student support and academic coordination", "Automation of administrative processes and re-enrollment"],
  },
  {
    title: "Healthcare",
    bullets: ["Intelligent triage and medical record assistance", "Predictive analytics for bed and resource management"],
  },
  {
    title: "Retail & Distribution",
    bullets: ["Demand forecasting and automatic replenishment", "AI-powered customer engagement and loyalty automation"],
  },
  {
    title: "Financial Services",
    bullets: ["AI-driven credit analysis and anomaly detection", "Compliance automation and document processing"],
  },
  {
    title: "Industry",
    bullets: ["Predictive maintenance and AI-assisted quality control", "ERP + shop-floor integration with intelligent agents"],
  },
];

const faqItems = [
  {
    q: "What is a UNIDAX solution?",
    a: "It is a complete project that starts with a business problem and ends with a measurable result in production. It includes diagnosis, strategy, implementation, data, and AI — delivered by a single partner.",
  },
  {
    q: "How do I choose among the solutions in the portfolio?",
    a: "The starting point is your business challenge, not the technology. We map the context, available data, and constraints before recommending which combination of solutions makes the most sense.",
  },
  {
    q: "Can a solution combine more than one area?",
    a: "Yes — and that is UNIDAX's differentiator. Data + AI, ERP + Copilot, Power Platform + agents: combinations are what generate real results. Our end-to-end execution eliminates friction between technologies.",
  },
  {
    q: "How long does it take to see results?",
    a: "It depends on scope and data maturity. With a well-defined use case, a pilot with visible metrics can be delivered in weeks. For complete solutions, the timeline is defined during diagnosis.",
  },
  {
    q: "Does UNIDAX handle change management and adoption?",
    a: "Yes. Change management, user training, and an adoption plan are part of the scope — not optional extras. Success is measured by actual use, not by deployment.",
  },
];

/* ─────────────────────────────────────────────────────────────
   SVG illustration (shared with pt-BR page)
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
      {[
        { x: 20,  label: "Problem",   color: "rgba(220,39,71,0.6)" },
        { x: 100, label: "Strategy",  color: "rgba(244,173,27,0.6)" },
        { x: 180, label: "Data",      color: "rgba(91,110,240,0.6)" },
        { x: 260, label: "Solution",  color: "rgba(23,114,69,0.6)" },
        { x: 340, label: "Result",    color: "rgba(220,39,71,0.9)" },
      ].map((step, i) => (
        <g key={step.label}>
          <circle cx={step.x + 30} cy={110} r="30" fill="#0d1b24" stroke={step.color} strokeWidth="1.5" />
          <circle cx={step.x + 30} cy={110} r="12" fill={step.color} opacity="0.5" />
          <text x={step.x + 30} y={158} textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="9" fontFamily="system-ui" fontWeight="700">{step.label}</text>
          {i < 4 && (
            <line x1={step.x + 61} y1={110} x2={step.x + 69} y2={110} stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeDasharray="3 2" />
          )}
        </g>
      ))}
      <path d="M 50 110 Q 210 40 370 110" stroke="rgba(220,39,71,0.3)" strokeWidth="1" strokeDasharray="5 3" fill="none" />
      <text x="210" y="30" textAnchor="middle" fill="rgba(220,39,71,0.6)" fontSize="9" fontFamily="system-ui" fontWeight="700" letterSpacing="0.1em">UNIDAX VALUE CHAIN</text>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Page
───────────────────────────────────────────────────────────── */

export default async function SolutionsPage() {
  const cases = await getCasesCMS();

  return (
    <main id="main-content">
      {/* ── Hero ── */}
      <PageHero
        eyebrow="Solutions"
        cta="Talk to an expert"
        ctaHref="/en/contact"
        title="From problem to result. No shortcuts."
        text="A UNIDAX solution combines strategy, data, systems, and AI to solve a specific business challenge — from diagnosis to deployment, with measurable results."
        image="/assets/img/solucoes-hero.webp"
      />

      {/* ── Value proposition ── */}
      <section className="section sol-value">
        <div className="container">
          <div className="sol-value-layout">
            <div className="sol-value-text">
              <Reveal>
                <div className="eyebrow">Why it&apos;s different</div>
                <h2>A solution, not a tool.</h2>
                <p style={{ fontSize: 14, lineHeight: 1.75, marginTop: 14, maxWidth: 520 }}>
                  While tools solve tasks, solutions solve problems. UNIDAX delivers complete
                  projects — from strategy to code — with measurable results and a dedicated
                  team. No template, no vague promises.
                </p>
              </Reveal>
              <div className="sol-differentials">
                {differentialsEn.map((d, i) => (
                  <Reveal key={d.title} delay={i * 80}>
                    <div className="sol-diff-card" style={{ borderTopColor: differentialColors[i] }}>
                      <div className="sol-diff-icon" style={{ color: differentialColors[i], background: `${differentialColors[i]}18` }}>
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
                <div className="sol-visual-label">From hypothesis to result</div>
                <ValueChainSVG />
                <div className="sol-visual-legend">
                  {[
                    { color: "rgba(220,39,71,0.8)",  label: "Diagnosis & strategy" },
                    { color: "rgba(91,110,240,0.8)", label: "Data & systems" },
                    { color: "rgba(23,114,69,0.8)",  label: "Measurable result" },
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

      {/* ── Solutions grid ── */}
      <section className="section solucoes-grid-section" id="solutions">
        <div className="container">
          <SectionHead
            eyebrow="Portfolio"
            title="Solutions for real business challenges."
            text="Each solution combines technology, data, and sector experience to deliver measurable results."
          />
          <div className="solucoes-grid">
            {solutionsEn.map((s, i) => (
              <Reveal key={s.slug} delay={i * 60}>
                <article className="solucoes-card" style={{ borderTopColor: solutionColors[s.slug] ?? "var(--red)" }}>
                  <div className="sol-card-header">
                    <div className="sol-card-icon" style={{ color: solutionColors[s.slug] ?? "var(--red)", background: `${solutionColors[s.slug] ?? "var(--red)"}18` }}>
                      {solutionIcons[s.slug]}
                    </div>
                    <span className="solucoes-card-tagline" style={{ color: solutionColors[s.slug] ?? "var(--gold)" }}>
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
                    href={routeMap.contact["en-US"]}
                    aria-label={`Talk about ${s.title}`}
                  >
                    {s.ctaLabel} <ArrowIcon />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Methodology ── */}
      <section className="section solucoes-method">
        <div className="container">
          <Reveal>
            <div className="eyebrow">How we implement</div>
            <h2>From diagnosis to scale, without skipping steps.</h2>
            <p style={{ fontSize: 14, lineHeight: 1.72, maxWidth: 680, marginTop: 12 }}>
              Each phase reduces uncertainty and increases clarity about value, risk, and
              feasibility. No client scales before having evidence of results.
            </p>
          </Reveal>
          <div className="solucoes-stepper">
            {methodologyEn.map((step, i) => (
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

      {/* ── Segments ── */}
      <DarkPanel eyebrow="By segment" title="Solutions applied to your industry.">
        <p className="content-intro" style={{ marginTop: 12, fontSize: 14, lineHeight: 1.72 }}>
          UNIDAX operates across multiple sectors with deep industry knowledge — from
          diagnosis through the regulatory and operational specifics of each vertical.
        </p>
        <div className="solucoes-segments">
          {segmentsEn.map((seg, i) => (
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
            <div className="eyebrow">Frequently asked questions</div>
            <h2>What you need to know before getting started.</h2>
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

      {/* ── Cases (conditional) ── */}
      {cases.length > 0 && (
        <section className="section cases">
          <div className="container">
            <Reveal>
              <div className="eyebrow">Real cases</div>
              <h2>Clients who transformed their business.</h2>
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

      {/* ── CTA ── */}
      <CtaSection
        href="/en/contact"
        label="Talk to an expert"
        title="What challenge does your operation face today?"
        text="Let&apos;s map the right solutions for your context — no template, no vague promises."
        label="Start a conversation"
        href={routeMap.contact["en-US"]}
      />
    </main>
  );
}

