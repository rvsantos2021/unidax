import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowIcon, SparkIcon, BotIcon, DatabaseIcon, FlowIcon,
  LayersIcon, ShieldIcon, TargetIcon, UsersIcon, GaugeIcon, LockIcon,
} from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CtaSection } from "@/components/cta-section";
import { DarkPanel } from "@/components/dark-panel";
import { getContent } from "@/lib/content";
import { getSeoContent } from "@/lib/seo-content";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "AI & Transformation | UNIDAX",
  description:
    "Transform your business with applied Artificial Intelligence. UNIDAX is your AI First partner — from strategy to production deployment.",
  alternates: {
    canonical: "/en/ai",
    languages: {
      "pt-BR": "https://www.unidax.com.br/ia",
      "en-US": "https://www.unidax.com.br/en/ai",
      "x-default": "https://www.unidax.com.br/ia",
    },
  },
  openGraph: {
    locale: "en_US",
  },
};

/* ─────────────────────────────────────────────────────────────
   Data
───────────────────────────────────────────────────────────── */

const { site, aiServices, methodology, ecosystem } = getContent("en-US");
const { aiLandingPages } = getSeoContent("en-US");

const impactStats = [
  { value: "+100", label: "clients served by UNIDAX" },
  { value: "+300", label: "projects delivered" },
  { value: "+280K", label: "hours of accumulated project experience" },
  { value: "+35", label: "years of experience" },
] as const;

const fourQuestions = [
  {
    num: "01",
    icon: <TargetIcon />,
    question: "What problem are we solving?",
    answer:
      "AI without a defined problem is an experiment without a destination. The right question isn't \u201cwhich model should we use?\u201d but \u201cwhich process has high frequency, controllable variability, and measurable impact?\u201d The diagnosis starts here.",
    tag: "Problem",
    color: "#dc2747",
  },
  {
    num: "02",
    icon: <UsersIcon />,
    question: "Who owns the process?",
    answer:
      "Every AI project that works has a process owner — someone who knows the exceptions, validates the quality criteria, and is accountable for the operational outcome. Without that actor, AI stays in proof-of-concept forever.",
    tag: "Governance",
    color: "#f4ad1b",
  },
  {
    num: "03",
    icon: <GaugeIcon />,
    question: "Which metric needs to change?",
    answer:
      "Without a business metric defined before you start, there is no way to know whether the project worked. Time, cost, error rate, NPS, rework: the indicator must exist, be measured today, and be comparable after deployment.",
    tag: "Metrics",
    color: "#177245",
  },
  {
    num: "04",
    icon: <LockIcon />,
    question: "What controls enable safe operation?",
    answer:
      "Autonomy without control is risk. Every AI solution needs clear boundaries: what the model can decide on its own, where human oversight applies, how to audit decisions, who accesses the data, and what happens when the model is wrong.",
    tag: "Controls",
    color: "#5b6ef0",
  },
] as const;

const frontierPoints = [
  {
    icon: <LayersIcon />,
    title: "AI integrated into strategy",
    text: "Frontier Firms don\u2019t use AI as a point tool. They redesign processes, products, and business models around AI capabilities \u2014 creating competitive advantages that are hard to replicate.",
  },
  {
    icon: <FlowIcon />,
    title: "Augmented workflows",
    text: "Every critical process is revisited with the question: where does AI amplify human capacity? The result is smaller teams doing more, with higher quality and less rework.",
  },
  {
    icon: <DatabaseIcon />,
    title: "Data as a strategic asset",
    text: "The foundation of any Frontier Firm is data quality and context. Data governance, integration, and semantics precede \u2014 and guarantee \u2014 model performance.",
  },
  {
    icon: <ShieldIcon />,
    title: "Governance and accountability",
    text: "Deeply adopting AI demands clear controls: auditability, autonomy limits, human supervision at the right points, and compliance with privacy regulations.",
  },
] as const;

const aiFirstPillars = [
  { num: "01", title: "Strategic diagnosis",     text: "Identify where AI creates real business value before choosing technology." },
  { num: "02", title: "AI-ready data",            text: "Ensure data quality, context, and governance for the models that will consume them." },
  { num: "03", title: "Pilot with criteria",      text: "Prove value with business metrics before scaling investment and team." },
  { num: "04", title: "Systemic integration",     text: "Connect AI to the systems, processes, and people who will use the solution day-to-day." },
  { num: "05", title: "Responsible scaling",      text: "Expand with governance, monitoring, autonomy limits, and continuous improvement." },
  { num: "06", title: "Continuous evolution",     text: "Revisit results, adjust models, and incorporate new capabilities as the business evolves." },
] as const;

const useCases = [
  { icon: <BotIcon />,      title: "Intelligent support and service",         text: "Agents that understand context, consult knowledge bases, and resolve requests without human intervention for low-complexity cases." },
  { icon: <FlowIcon />,     title: "Cognitive process automation",            text: "Document classification, data extraction, request triage, and report generation \u2014 tasks that take hours become seconds." },
  { icon: <DatabaseIcon />, title: "Predictive analytics and assisted decision-making", text: "Models that anticipate demand, identify risks, and recommend actions \u2014 with transparency about confidence and prediction limits." },
  { icon: <SparkIcon />,    title: "Content generation and review",           text: "Production, translation, review, and personalization of texts, contracts, and communications with human supervision at the points that matter." },
  { icon: <LayersIcon />,   title: "Knowledge search and retrieval",         text: "RAG systems that connect employees to the right information at the right time, from technical documents, manuals, and internal knowledge bases." },
  { icon: <ShieldIcon />,   title: "Compliance and risk management",         text: "Continuous monitoring of contracts, regulations, and internal policies \u2014 flagging deviations before they become problems." },
] as const;

/* ─────────────────────────────────────────────────────────────
   SVG Illustrations (inline — no external file dependency)
───────────────────────────────────────────────────────────── */

function NeuralNetSVG() {
  return (
    <svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="ia-svg-illustration">
      {[60, 110, 160, 210, 260].map((y, i) => (
        <g key={`in-${i}`}>
          <circle cx="60" cy={y} r="14" fill="#0d1b24" stroke="rgba(220,39,71,0.6)" strokeWidth="1.5"/>
          <circle cx="60" cy={y} r="6" fill="rgba(220,39,71,0.35)"/>
        </g>
      ))}
      {[80, 140, 200, 260].map((y, i) => (
        <g key={`h1-${i}`}>
          <circle cx="175" cy={y} r="16" fill="#0d1b24" stroke="rgba(244,173,27,0.55)" strokeWidth="1.5"/>
          <circle cx="175" cy={y} r="7" fill="rgba(244,173,27,0.3)"/>
        </g>
      ))}
      {[100, 170, 240].map((y, i) => (
        <g key={`h2-${i}`}>
          <circle cx="290" cy={y} r="18" fill="#0d1b24" stroke="rgba(91,110,240,0.6)" strokeWidth="1.5"/>
          <circle cx="290" cy={y} r="8" fill="rgba(91,110,240,0.3)"/>
        </g>
      ))}
      <circle cx="380" cy="170" r="22" fill="#0d1b24" stroke="rgba(220,39,71,0.9)" strokeWidth="2"/>
      <circle cx="380" cy="170" r="10" fill="rgba(220,39,71,0.5)"/>
      {[60, 110, 160, 210, 260].flatMap((y1, i) =>
        [80, 140, 200, 260].map((y2, j) => (
          <line key={`c1-${i}-${j}`} x1="74" y1={y1} x2="159" y2={y2} stroke="rgba(255,255,255,0.055)" strokeWidth="1"/>
        ))
      )}
      {[80, 140, 200, 260].flatMap((y1, i) =>
        [100, 170, 240].map((y2, j) => (
          <line key={`c2-${i}-${j}`} x1="191" y1={y1} x2="272" y2={y2} stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
        ))
      )}
      {[100, 170, 240].map((y, i) => (
        <line key={`c3-${i}`} x1="308" y1={y} x2="358" y2="170"
          stroke={i === 1 ? "rgba(220,39,71,0.7)" : "rgba(255,255,255,0.1)"} strokeWidth={i === 1 ? 2 : 1}/>
      ))}
      <text x="60" y="285" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="9" fontFamily="system-ui">Input</text>
      <text x="175" y="285" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="9" fontFamily="system-ui">Hidden layers</text>
      <text x="380" y="205" textAnchor="middle" fill="rgba(220,39,71,0.7)" fontSize="9" fontFamily="system-ui">Output</text>
    </svg>
  );
}

function MetricBarsSVG() {
  const bars = [
    { x: 40,  h: 60,  label: "Before", color: "rgba(255,255,255,0.18)" },
    { x: 100, h: 95,  label: "Pilot",  color: "rgba(244,173,27,0.55)" },
    { x: 160, h: 130, label: "Scale",  color: "rgba(220,39,71,0.7)" },
    { x: 220, h: 160, label: "Matur.", color: "rgba(220,39,71,0.95)" },
  ];
  return (
    <svg viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="ia-svg-illustration ia-svg-sm">
      {[40, 80, 120, 160].map((y) => (
        <line key={y} x1="20" y1={200 - y} x2="280" y2={200 - y} stroke="rgba(255,255,255,0.07)" strokeWidth="1" strokeDasharray="4 4"/>
      ))}
      {bars.map((b) => (
        <g key={b.label}>
          <rect x={b.x} y={200 - b.h - 20} width="44" height={b.h} rx="6" fill={b.color}/>
          <text x={b.x + 22} y="195" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="8" fontFamily="system-ui">{b.label}</text>
        </g>
      ))}
      <polyline points="62,124 122,89 182,54 242,24" stroke="rgba(244,173,27,0.8)" strokeWidth="2" strokeDasharray="5 3" fill="none"/>
      {[62, 122, 182, 242].map((x, i) => {
        const ys = [124, 89, 54, 24];
        return <circle key={x} cx={x} cy={ys[i]} r="4" fill="#f4ad1b"/>;
      })}
      <text x="150" y="18" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="system-ui">Cumulative ROI along the AI First journey</text>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Page
───────────────────────────────────────────────────────────── */

export default function EnAiPage() {
  return (
    <main id="main-content">

      {/* ── Hero ── */}
      <PageHero
        eyebrow="AI & Transformation"
        cta="Talk to an expert"
        ctaHref="/en/contact"
        title="Your company can become a Frontier Firm."
        text="UNIDAX transforms businesses with Artificial Intelligence — from AI First strategy to production deployment. We don't sell technology: we build the solution for your challenge."
        image="/assets/img/ia-hero.webp"
      />

      {/* ── Impact numbers ── */}
      <section className="section-sm ia-impact-bar">
        <div className="container">
          <div className="ia-impact-grid">
            {impactStats.map((s) => (
              <Reveal key={s.value}>
                <div className="ia-impact-item">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── What we do ── */}
      <section className="section">
        <div className="container content-intro">
          <Reveal>
            <div className="eyebrow">What we do</div>
            <h2>We don&apos;t sell a tool.<br />We build the solution for your challenge.</h2>
            <p>
              Models and platforms change rapidly. Our role is to understand the process,
              the data, the constraints, and the expected outcome — and then select the architecture,
              technology, and implementation approach. The goal is always the same: AI that works
              in production and delivers measurable results for the business.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── AI Services ── */}
      <section className="section services" id="development">
        <div className="container">
          <div className="detail-grid">
            {aiServices.map((s, i) => (
              <Reveal key={s.number} delay={i * 70}>
                <article className="detail-card">
                  <span className="number">{s.number}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <Link className="link" href={`/en/ai/${aiLandingPages[i]?.slug ?? ""}`}>
                    Learn about the approach <ArrowIcon />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4 questions ── */}
      <section className="section ia-4q" id="four-questions">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Before implementing</div>
            <h2>4 questions that define the success of any AI project.</h2>
            <p className="content-intro" style={{ marginTop: 14 }}>
              Most AI projects fail before the first deployment. Not for lack of technology
              — for lack of clarity. At UNIDAX, every engagement begins by answering these four
              questions. They separate initiatives that reach production from those stuck in endless pilots.
            </p>
          </Reveal>

          <div className="ia-4q-grid">
            {fourQuestions.map((q, i) => (
              <Reveal key={q.num} delay={i * 80}>
                <div className="ia-4q-card">
                  <div className="ia-4q-header">
                    <div className="ia-4q-icon" style={{ color: q.color, background: `${q.color}18` }}>
                      {q.icon}
                    </div>
                    <span className="ia-4q-tag" style={{ color: q.color }}>{q.tag}</span>
                    <span className="ia-4q-num">{q.num}</span>
                  </div>
                  <h3>{q.question}</h3>
                  <p>{q.answer}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="ia-4q-callout">
              <div className="ia-4q-callout-icon"><SparkIcon /></div>
              <div>
                <strong>Can&apos;t answer all four?</strong>
                <p>
                  That&apos;s normal — and it&apos;s exactly where UNIDAX&apos;s work begins. The initial
                  diagnostic answers these questions before a single line of code is written.
                </p>
                <Link className="link" href="/en/contact">
                  Start the diagnostic <ArrowIcon />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Frontier Firm ── */}
      <section className="section ia-frontier" id="frontier-firm">
        <div className="container">
          <div className="ia-frontier-layout">
            <div className="ia-frontier-text">
              <Reveal>
                <div className="eyebrow">Frontier Firm</div>
                <h2>What separates the companies that lead from those that fall behind.</h2>
                <p style={{ marginTop: 16, fontSize: 14, lineHeight: 1.75 }}>
                  The term <strong>Frontier Firm</strong> — popularized by MIT Work of the Future and
                  Microsoft&apos;s Work Trend Index report — describes organizations that adopt AI deeply
                  and structurally, not merely as point automation. These companies redesign entire
                  processes, integrate AI into decision-making, and build capabilities that competitors
                  take years to replicate.
                </p>
              </Reveal>
              <div className="ia-frontier-grid" style={{ marginTop: 32 }}>
                {frontierPoints.map((p, i) => (
                  <Reveal key={p.title} delay={i * 70}>
                    <div className="ia-frontier-card">
                      <div className="iconbox" style={{ marginBottom: 14 }}>{p.icon}</div>
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={120} className="ia-frontier-visual">
              <div className="ia-visual-panel">
                <div className="ia-visual-label">Architecture of a Frontier Firm</div>
                <NeuralNetSVG />
                <div className="ia-visual-legend">
                  {[
                    { color: "rgba(220,39,71,0.8)", label: "Data & context" },
                    { color: "rgba(244,173,27,0.8)", label: "Models & agents" },
                    { color: "rgba(91,110,240,0.8)", label: "Integrations" },
                  ].map((l) => (
                    <span key={l.label} className="ia-legend-item">
                      <i style={{ background: l.color }} />
                      {l.label}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="ia-frontier-quote">
              <SparkIcon />
              <blockquote>
                &ldquo;Frontier Firms are not the largest companies — they are the fastest at turning
                AI capabilities into real competitive advantage. And the window to join that group
                is closing.&rdquo;
              </blockquote>
              <cite>— UNIDAX synthesis of Work Trend Index, Microsoft 2024</cite>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── AI First ── */}
      <div id="ai-first">
        <DarkPanel className="ia-aifirst" eyebrow="AI First" title="A strategy, not a tool.">
          <div className="ia-aifirst-layout">
            <div className="ia-aifirst-text">
              <p style={{ maxWidth: 560, marginTop: 16 }}>
                Being <strong style={{ color: "#fff" }}>AI First</strong> means placing artificial
                intelligence at the center of business, product, and operational decisions — before
                choosing the technology. It is a strategic posture: every new initiative begins with
                the question &ldquo;how can AI amplify the value delivered here?&rdquo;, not from the IT department.
              </p>
              <p style={{ maxWidth: 560 }}>
                AI First companies build compounding advantage: every model trained, every piece of
                data governed, every augmented process makes the next initiative cheaper and faster to deliver.
              </p>
            </div>
            <Reveal delay={100} className="ia-aifirst-chart">
              <div className="ia-visual-panel ia-visual-panel--dark">
                <div className="ia-visual-label ia-visual-label--light">Value progression along the AI First journey</div>
                <MetricBarsSVG />
              </div>
            </Reveal>
          </div>

          <div className="ia-aifirst-pillars">
            {aiFirstPillars.map((p, i) => (
              <Reveal key={p.num} delay={i * 60}>
                <div className="bullet">
                  <strong>{p.num} · {p.title}</strong>
                  <p>{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </DarkPanel>
      </div>

      {/* ── Use cases ── */}
      <section className="section" id="use-cases">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Use cases</div>
            <h2>Where AI already delivers results in enterprises.</h2>
            <p className="content-intro" style={{ marginTop: 12 }}>
              There is no single path to adopting AI. There is the right path for your business,
              your data, and your objectives. These are some of the use cases UNIDAX implements today.
            </p>
          </Reveal>
          <div className="ia-usecase-grid" style={{ marginTop: 40 }}>
            {useCases.map((u, i) => (
              <Reveal key={u.title} delay={i * 60}>
                <div className="problem">
                  <div className="iconbox">{u.icon}</div>
                  <b>{u.title}</b>
                  <p>{u.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Methodology ── */}
      <div id="methodology">
        <DarkPanel
          eyebrow="Methodology"
          title="From the first hypothesis to operation."
        >
          <p className="content-intro">
            Each stage reduces uncertainty and increases clarity on value, risk, technical feasibility,
            and adoption. No client scales before having evidence.
          </p>
          <div className="bullet-list">
            {methodology.map(([n, t, p], i) => (
              <Reveal key={n} delay={i * 60}>
                <div className="bullet">
                  <strong>{n} · {t}</strong>
                  <p>{p}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </DarkPanel>
      </div>

      {/* ── Ecosystem ── */}
      <section className="section" id="technologies">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Ecosystem</div>
            <h2>The right technology for every scenario.</h2>
            <p className="content-intro">
              We work with different vendors, models, and architectures to avoid decisions based on
              trends or dependence on a single platform. The model is chosen after the problem is clear.
            </p>
          </Reveal>
          <div className="tech-cloud" style={{ marginTop: 40 }}>
            {ecosystem.map((e, i) => (
              <Reveal key={e} delay={i % 3 * 60}>
                <div className="tech-item" style={{ background: "#fff", borderColor: "#e4e8ec", color: "#15212a" }}>
                  <span className="tech-icon">{e.slice(0, 2)}</span>
                  {e}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why UNIDAX ── */}
      <section className="section ia-why" id="why-unidax">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Why UNIDAX</div>
            <h2>+35 years of experience building solutions with technology that works in practice.</h2>
          </Reveal>
          <div className="ia-why-grid" style={{ marginTop: 40 }}>
            <Reveal>
              <div className="ia-why-text">
                <p>
                  Most AI projects fail not for lack of technology, but for lack of business
                  context. UNIDAX exists at the intersection of strategy and engineering:
                  we understand the process before choosing the model.
                </p>
                <p>
                  With more than 300 projects delivered and over 280,000 hours of experience in
                  digital transformation, our differentiator is knowing where AI generates real
                  value — and where it doesn&apos;t justify the investment.
                </p>
                <p>
                  We are platform-independent. We choose the architecture that best serves your
                  use case: proprietary models, open source, fine-tuning, RAG, agents — whatever
                  the problem demands.
                </p>
                <Link className="btn btn-primary" href="/en/contact" style={{ marginTop: 12 }}>
                  Talk to UNIDAX <ArrowIcon />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="ia-why-points">
                {([
                  ["Platform independence", "We choose the best stack for each problem, with no vendor bias."],
                  ["End-to-end vision", "From strategy to deployment: strategy, data, engineering, and adoption in one partner."],
                  ["Production focus", "Pilots are a starting point, not a destination. Our criterion is what works in operation."],
                  ["Sector expertise", "+35 years in Brazilian companies across all sectors — context that models don't have."],
                ] as const).map(([t, d]) => (
                  <div key={t} className="ia-why-point">
                    <div className="ia-why-check">✓</div>
                    <div>
                      <b>{t}</b>
                      <p>{d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaSection
        href="/en/contact"
        label="Talk to an expert"
        title="Have a use case in mind?"
        text="We'll evaluate the problem, data, feasibility, and next step — with no commitment required."
        label="Talk to UNIDAX"
        href="/en/contact"
      />

      <BreadcrumbJsonLd items={[{ name: "Home", url: site.url }, { name: "AI & Transformation", url: `${site.url}/en/ai` }]} />
    </main>
  );
}
