import type { Metadata } from "next";
import Link from "next/link";
import { CtaSection } from "@/components/cta-section";
import { DarkPanel } from "@/components/dark-panel";
import {
  ArrowIcon,
  SparkIcon,
  TargetIcon,
  LayersIcon,
  UsersIcon,
  ShieldIcon,
  GaugeIcon,
  DatabaseIcon,
  BotIcon,
} from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { siteEn } from "@/lib/content";
import { routeMap } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "About UNIDAX",
  description:
    "Learn about UNIDAX: over 35 years of experience in enterprise technology, data, and AI applied to business transformation.",
  alternates: {
    canonical: "/en/about",
    languages: {
      "pt-BR": "https://www.unidax.com.br/empresa",
      "en-US": "https://www.unidax.com.br/en/about",
      "x-default": "https://www.unidax.com.br/empresa",
    },
  },
  openGraph: { locale: "en_US" },
};

export default function AboutPage() {
  const impactStats = [
    { value: "+100",  label: "clients served by UNIDAX" },
    { value: "+300",  label: "projects delivered" },
    { value: "+280K", label: "hours of accumulated project experience" },
    { value: "+35",   label: "years of experience" },
  ] as const;

  const values = [
    { icon: <SparkIcon />,    label: "Innovation",          description: "We explore emerging technologies when they solve real problems — not to follow trends." },
    { icon: <TargetIcon />,   label: "Excellence",          description: "We deliver what we promise, with verifiable technical quality and the attention to detail that keeps critical operations running." },
    { icon: <LayersIcon />,   label: "Transparency",        description: "We communicate risks, limitations, and progress without filters — because good decisions depend on honest information." },
    { icon: <UsersIcon />,    label: "Collaboration",       description: "We work alongside clients, not just for them. Business knowledge lives with the client; technical expertise lives with us." },
    { icon: <ShieldIcon />,   label: "Trust",               description: "Built project by project, through consistency between what we say and what we deliver." },
    { icon: <GaugeIcon />,    label: "Simple & Functional", description: "We prefer the simplest solution that solves the problem. Unnecessary complexity creates cost and fragility." },
    { icon: <DatabaseIcon />, label: "Sustainability",      description: "We build systems designed to last — with architecture, documentation, and maintainability from day one." },
    { icon: <BotIcon />,      label: "We Believe. Always!", description: "We believe in the potential of every client and every project. That attitude defines how we tackle the hardest challenges." },
  ] as const;

  return (
    <main id="main-content">
      <PageHero
        eyebrow="About UNIDAX"
        cta="Talk to an expert"
        ctaHref="/en/contact"
        title="Enterprise experience for a new era of technology."
        text="Over 35 years of experience help us turn innovation into solutions that respect context, operations, and outcomes."
        image="/assets/img/sobre-hero.webp"
      />

      {/* Positioning */}
      <section className="section authority">
        <div className="container">
          <div className="authority-grid">
            <Reveal>
              <div className="eyebrow">Positioning</div>
              <h2>AI without losing what already works.</h2>
              <p>
                The advance of artificial intelligence does not eliminate the importance of the
                systems, data, processes, and people that sustain a business. Our proposition is
                to connect those worlds: preserve accumulated knowledge while accelerating the
                next transformation step.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <div className="historia-card">
                <div className="eyebrow">Our story</div>
                <p>
                  UNIDAX was founded with a focus on consulting and technology for enterprises.
                  With over 35 years of experience, we have built deep expertise in Microsoft
                  Dynamics and corporate ERPs, delivering projects across Brazil and in
                  international markets. We are not a trends company: we are specialists in
                  turning real operations into systems that work — and keep working.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats bar */}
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

      {/* Vision & Mission */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="vmv-grid">
              <div className="vmv-card">
                <div className="eyebrow">Vision</div>
                <h3>To be the reference in business-applied technology.</h3>
                <p>
                  We want to be recognized for turning technology into concrete results — not by
                  following fads, but by delivering solutions that companies actually use, for
                  years.
                </p>
              </div>
              <div className="vmv-card">
                <div className="eyebrow">Mission</div>
                <h3>Connecting technology and operations with precision.</h3>
                <p>
                  We develop and implement technology solutions that fit the reality of each
                  company — respecting existing processes, data, and people to accelerate the
                  next step.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Our values</div>
            <h2>What guides every decision.</h2>
          </Reveal>
          <div className="values-grid" style={{ marginTop: 40 }}>
            {values.map((v, i) => (
              <Reveal key={v.label} delay={i * 60}>
                <div className="problem">
                  <div className="iconbox">{v.icon}</div>
                  <b>{v.label}</b>
                  <p>{v.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How we think */}
      <DarkPanel eyebrow="How we think" title="Clarity before complexity.">
        <div className="bullet-list">
          <div className="bullet">
            <strong>Problem before tool</strong>
            <p>We start with context and the desired outcome.</p>
          </div>
          <div className="bullet">
            <strong>Proof before scale</strong>
            <p>We validate hypotheses before committing large investments.</p>
          </div>
          <div className="bullet">
            <strong>Integration before isolation</strong>
            <p>AI must talk to data, systems, processes, and people.</p>
          </div>
          <div className="bullet">
            <strong>Evolution before project close</strong>
            <p>A useful solution needs to learn, measure, and evolve.</p>
          </div>
        </div>
      </DarkPanel>

      {/* Team */}
      <section className="section">
        <div className="container content-intro">
          <Reveal>
            <div className="eyebrow">Our team</div>
            <h2>Specialists committed to your results.</h2>
            <p>
              Our team brings together consultants, developers, and data specialists with real
              experience on enterprise projects. Every project is led by professionals who know
              the technologies they recommend in depth — and who stay accessible throughout the
              entire delivery.
            </p>
            <Link className="link" href={routeMap.contact["en-US"]}>
              Talk to the team <ArrowIcon />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaSection
        href="/en/contact"
        label="Talk to an expert"
        title="Ready to talk about the next step?"
        text="Share the challenge. The technology comes after."
        label="Talk to UNIDAX"
        href={routeMap.contact["en-US"]}
      />

      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: `${siteEn.url}/en` },
          { name: "About UNIDAX", url: `${siteEn.url}/en/about` },
        ]}
      />
    </main>
  );
}
