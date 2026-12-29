import type { Metadata } from "next";
import { MailIcon, PhoneIcon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { siteEn } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to a UNIDAX specialist. Share your challenge and discover how AI, ERP, and data can transform your operation.",
  alternates: {
    canonical: "/en/contact",
    languages: {
      "pt-BR": "https://www.unidax.com.br/contato",
      "en-US": "https://www.unidax.com.br/en/contact",
      "x-default": "https://www.unidax.com.br/contato",
    },
  },
  openGraph: { locale: "en_US" },
};

export default function ContactPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Contact"
        cta="Talk to an expert"
        ctaHref="/en/contact"
        title="What challenge does your business need to solve?"
        text="Maybe the answer lies in AI. Maybe in data, processes, systems, or integration. The first step is understanding the problem."
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-copy">
            <div className="eyebrow">Talk to a specialist</div>
            <h2>Tell us what you need to transform.</h2>
            <p>
              The more context you share, the better we can assess the problem and suggest a
              next step.
            </p>
            <div className="contact-points">
              <div className="contact-point">
                <MailIcon width={19} height={19} />
                <div>
                  <b>Email</b>
                  <span>{siteEn.email}</span>
                </div>
              </div>
              <div className="contact-point">
                <PhoneIcon width={19} height={19} />
                <div>
                  <b>Support</b>
                  <span>Talk to our commercial team.</span>
                </div>
              </div>
            </div>
          </div>

          <ContactForm lang="en-US" />
        </div>
      </section>

      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: `${siteEn.url}/en` },
          { name: "Contact", url: `${siteEn.url}/en/contact` },
        ]}
      />
    </main>
  );
}
