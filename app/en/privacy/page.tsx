import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { routeMap } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Privacy Policy | UNIDAX",
  description:
    "Learn how UNIDAX collects, uses, and protects your personal data in compliance with Brazil's General Data Protection Law (LGPD — Law No. 13,709/2018).",
  alternates: {
    canonical: "/en/privacy",
    languages: {
      "pt-BR": "https://www.unidax.com.br/privacidade",
      "en-US": "https://www.unidax.com.br/en/privacy",
      "x-default": "https://www.unidax.com.br/privacidade",
    },
  },
  openGraph: { locale: "en_US" },
};

export default function PrivacyPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Privacy"
        cta="Talk to an expert"
        ctaHref="/en/contact"
        title="Respect for your data is part of our architecture."
        text="Transparency about how we collect, use, and protect your information, in compliance with Brazil's LGPD."
        image="/assets/img/juridico-hero.webp"
      />

      <section className="section">
        <div className="container content-intro">

          {/* 1. Data controller */}
          <Reveal>
            <div className="eyebrow">Data controller</div>
            <h2>Who is responsible for processing.</h2>
            <p>
              The controller of personal data collected on this site is{" "}
              <strong>UNIDAX Tecnologia Ltda.</strong>, a company headquartered in Brazil,
              responsible for defining the purposes and means of processing information. To
              exercise your rights or ask questions about this policy, contact us at{" "}
              <a href="mailto:contato@unidax.com.br">contato@unidax.com.br</a>.
            </p>
          </Reveal>

          {/* 2. Data collected */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>What data we collect and how.</h2>
            <p>
              UNIDAX collects only the data strictly necessary for each purpose described in
              this policy. We do not sell personal information and do not perform automated
              profiling for decisions that produce legal effects on data subjects.
            </p>

            <h3 style={{ marginTop: 32, fontSize: 18 }}>Contact form</h3>
            <p>
              When you fill in the contact form, we collect: full name, company, email address,
              phone number (optional), area of interest, and message. These data are provided
              voluntarily by you and are necessary for us to respond to your request.
            </p>
            <p>
              We also collect marketing attribution data — UTM parameters (source, medium,
              campaign, content, term), ad-platform click identifiers (gclid, fbclid), the
              originating page URL, and referrer — solely to understand how you arrived at the
              site and to measure the effectiveness of our communications.
            </p>

            <h3 style={{ marginTop: 32, fontSize: 18 }}>Cookies and local storage</h3>
            <p>
              We use the browser&apos;s <code>localStorage</code> to store your analytics-cookie
              preference. This information stays exclusively on your device and is not
              transmitted to UNIDAX servers.
            </p>
            <p>
              We do not use tracking cookies, behavioural advertising, or any persistent
              identification mechanism without your prior consent.
            </p>

            <h3 style={{ marginTop: 32, fontSize: 18 }}>Analytics (Google Analytics 4)</h3>
            <p>
              Google Analytics 4 (GA4) is loaded{" "}
              <strong>only after explicit user consent</strong>, granted via the privacy banner
              shown on your first visit. If you decline or do not interact with the banner, no
              analytics script runs.
            </p>
            <p>
              When enabled, GA4 collects aggregated, anonymised navigation data (with{" "}
              <code>anonymize_ip: true</code>), including pages visited, session duration,
              device, and approximate location. These data are processed by Google LLC under
              the Google Analytics privacy policy.
            </p>

            <h3 style={{ marginTop: 32, fontSize: 18 }}>Live chat (tawk.to)</h3>
            <p>
              The tawk.to live-chat widget is loaded{" "}
              <strong>only after explicit user consent</strong>. If you decline or do not
              interact with the privacy banner, no tawk.to script runs.
            </p>
            <p>
              When enabled, tawk.to may collect the content of chat messages, your IP address,
              browsing-behaviour data on the page, and device information. Data are processed
              by tawk.to in accordance with their privacy policy.
            </p>

            <h3 style={{ marginTop: 32, fontSize: 18 }}>Technical access data</h3>
            <p>
              Servers may automatically log technical information such as IP address, browser
              type, operating system, and access time, solely for security, abuse prevention,
              and site-stability purposes.
            </p>
          </Reveal>

          {/* 3. Purposes and legal bases */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>Why we use your data.</h2>
            <p>
              Each purpose is grounded in a legal basis under Brazil&apos;s LGPD (Law No.
              13,709/2018, art. 7):
            </p>

            <div className="detail-grid" style={{ marginTop: 28 }}>
              {[
                {
                  num: "01",
                  title: "Responding to your request",
                  text: "We use your name, company, email, phone, and message to follow up on the contact you initiated. Legal basis: pre-contractual steps at the data subject's request (art. 7, V).",
                },
                {
                  num: "02",
                  title: "Measuring site performance",
                  text: "We use aggregated analytics data to understand site usage and improve the experience. Legal basis: consent (art. 7, I) — collected exclusively after explicit acceptance.",
                },
                {
                  num: "03",
                  title: "Marketing attribution",
                  text: "UTM parameters and click identifiers are used to evaluate the effectiveness of campaigns and acquisition channels. Legal basis: legitimate interest of UNIDAX (art. 7, IX), proportionate and non-intrusive.",
                },
                {
                  num: "04",
                  title: "Security and abuse prevention",
                  text: "Technical access data and IP addresses are used for rate limiting, bot detection, and protection against malicious submissions. Legal basis: legitimate interest (art. 7, IX).",
                },
                {
                  num: "05",
                  title: "CRM forwarding",
                  text: "When configured, form data are forwarded to UNIDAX's customer relationship management system for commercial follow-up. Legal basis: pre-contractual steps (art. 7, V).",
                },
                {
                  num: "06",
                  title: "Compliance with legal obligation",
                  text: "We may retain or share data when required by law, regulation, court order, or competent authority. Legal basis: compliance with a legal obligation (art. 7, II).",
                },
              ].map((item) => (
                <div key={item.num} className="detail-card">
                  <span className="number">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* 4. Sharing */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>Who we share data with.</h2>
            <p>
              UNIDAX does not sell, rent, or transfer personal data to third parties for
              commercial purposes. Sharing occurs only in the situations below, always
              limited to the minimum necessary:
            </p>
            <ul style={{ paddingLeft: 20, lineHeight: 2, marginTop: 12, fontSize: 14, color: "var(--muted)" }}>
              <li>
                <strong style={{ color: "var(--text)" }}>Resend</strong> — transactional email
                platform used to forward form content to the UNIDAX team. Data are not used by
                Resend for their own purposes.
              </li>
              <li>
                <strong style={{ color: "var(--text)" }}>Google Analytics 4</strong> — only
                when the user grants consent. Anonymised navigation data are processed by
                Google LLC.
              </li>
              <li>
                <strong style={{ color: "var(--text)" }}>tawk.to</strong> — live-chat platform
                used for real-time visitor support. Activated only after explicit user consent.
                Legal basis: consent (art. 7, I of Brazil&apos;s LGPD). Data processed under the{" "}
                <a href="https://www.tawk.to/privacy-policy/" target="_blank" rel="noopener noreferrer">
                  tawk.to Privacy Policy
                </a>.
              </li>
              <li>
                <strong style={{ color: "var(--text)" }}>Internal CRM</strong> — when
                configured, form data are forwarded to UNIDAX&apos;s own relationship management
                system for commercial pipeline management.
              </li>
              <li>
                <strong style={{ color: "var(--text)" }}>Public authorities</strong> — when
                required by law, regulation, or a valid court order.
              </li>
            </ul>
          </Reveal>

          {/* 5. Retention */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>How long we keep your data.</h2>
            <p>
              Data collected through the contact form are retained for as long as necessary to
              respond to your request and, if a commercial relationship arises, for the period
              required by applicable law (in particular Brazil&apos;s Civil Code, which provides for
              a statute of limitations of up to 10 years for general obligations).
            </p>
            <p>
              Analytics data are retained according to the retention policy configured in
              Google Analytics (default: 14 months). Technical access data are retained for the
              minimum time necessary for security purposes and may be deleted at any time.
            </p>
            <p>
              The consent preference stored in <code>localStorage</code> remains on your device
              and can be removed by clearing your browser&apos;s site data.
            </p>
          </Reveal>

          {/* 6. Data subject rights */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>Your rights as a data subject.</h2>
            <p>
              Brazil&apos;s LGPD (art. 18) guarantees data subjects the following rights, which
              can be exercised at any time by contacting us at{" "}
              <a href="mailto:contato@unidax.com.br">contato@unidax.com.br</a>:
            </p>
            <div className="bullet-list" style={{ marginTop: 24 }}>
              {[
                ["Confirmation and access", "To know whether we process your data and to receive a copy of the information we hold about you."],
                ["Correction", "To request that incomplete, inaccurate, or outdated data be updated."],
                ["Anonymisation, blocking, or deletion", "To request the anonymisation, blocking, or erasure of unnecessary data or data processed in violation of the law."],
                ["Portability", "To request the transfer of your data to another service or product provider, where applicable."],
                ["Withdrawal of consent", "To withdraw consent for processing based on that legal basis, without affecting processing carried out before withdrawal."],
                ["Objection", "To object to processing carried out on a basis other than consent, in cases of non-compliance with the law."],
                ["Information about sharing", "To know which public and private entities your data are shared with."],
                ["Review of automated decisions", "To request review of decisions made solely on the basis of automated processing, where applicable."],
              ].map(([title, text]) => (
                <div key={title as string} className="bullet">
                  <strong>{title as string}</strong>
                  <p>{text as string}</p>
                </div>
              ))}
            </div>
            <p style={{ marginTop: 24 }}>
              We will respond to requests within 15 calendar days. For requests that require
              identity verification, we may ask for supporting documentation.
            </p>
          </Reveal>

          {/* 7. Security */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>How we protect your data.</h2>
            <p>
              The site is served exclusively via HTTPS with HSTS enabled. Backend APIs implement
              typed-schema input validation, IP-based rate limiting, bot protection (honeypot
              field), and request-size limits. Data in transit are encrypted by TLS. Credentials
              for third-party services (Resend, Google Analytics, CRM) are restricted to the
              server environment and never exposed to the client.
            </p>
            <p>
              In the event of a security incident involving personal data, UNIDAX will notify
              Brazil&apos;s National Data Protection Authority (ANPD) and affected data subjects
              within the timeframes required by the LGPD and ANPD regulations.
            </p>
          </Reveal>

          {/* 8. Managing cookie preferences */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>Managing your cookie preferences.</h2>
            <p>
              On your first visit we display a privacy banner with &ldquo;Accept&rdquo; and
              &ldquo;Decline&rdquo; options. Your choice is recorded in your browser&apos;s{" "}
              <code>localStorage</code> under the key{" "}
              <code>unidax-analytics-consent</code>.
            </p>
            <p>
              To change your preference at any time, clear your browser&apos;s site data
              (Settings → Privacy → Clear browsing data → Site data) and reload the page.
              The banner will appear again.
            </p>
            <p>
              You may also install tracker-blocking extensions or configure your browser to block
              third-party scripts. The site works normally without Google Analytics enabled.
            </p>
          </Reveal>

          {/* 9. International transfers */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>International data transfers.</h2>
            <p>
              Third-party services used (Resend, Google Analytics, and tawk.to) process data
              in infrastructure that may be located outside Brazil, including the United States.
              These transfers are carried out on the basis of the safeguards provided in art. 33
              of the LGPD, including standard contractual clauses and compliance with the
              policies of the respective data protection authorities.
            </p>
          </Reveal>

          {/* 10. Policy updates */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>Updates to this policy.</h2>
            <p>
              This policy may be updated periodically to reflect changes in legislation, our
              services, or data processing practices. The date of the last revision is indicated
              at the bottom of this page. Material changes will be communicated on the site
              itself. We recommend checking periodically.
            </p>
            <p>
              Continued use of the site after an update implies acknowledgement of the new
              terms. For processing that depends on consent, we will request a new expression
              of consent when the conditions are materially changed.
            </p>
          </Reveal>

          {/* 11. Contact and DPO */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>Contact and data protection officer.</h2>
            <p>
              To exercise your rights, clarify questions, or file a complaint about the
              processing of your personal data, please contact us:
            </p>
            <ul style={{ paddingLeft: 20, lineHeight: 2.2, marginTop: 12, fontSize: 14 }}>
              <li><strong>Email:</strong> <a href="mailto:contato@unidax.com.br">contato@unidax.com.br</a></li>
              <li><strong>Website:</strong> <a href={routeMap.contact["en-US"]}>unidax.com.br/en/contact</a></li>
            </ul>
            <p style={{ marginTop: 16 }}>
              If you do not receive a satisfactory response, you may file a complaint with
              Brazil&apos;s{" "}
              <strong>National Data Protection Authority (ANPD)</strong> through the channels
              available at{" "}
              <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer">
                gov.br/anpd
              </a>.
            </p>
            <p style={{ marginTop: 16, fontSize: 13, color: "var(--muted)" }}>
              Last revised: June 2025.
            </p>
          </Reveal>

        </div>
      </section>
    </main>
  );
}
