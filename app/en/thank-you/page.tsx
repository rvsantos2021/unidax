import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { routeMap } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Message received",
  description: "Your request was received by the UNIDAX team.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: "/en/thank-you",
    languages: {
      "pt-BR": "https://www.unidax.com.br/obrigado",
      "en-US": "https://www.unidax.com.br/en/thank-you",
      "x-default": "https://www.unidax.com.br/obrigado",
    },
  },
};

export default function ThankYouPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Thank you"
        cta="Back to home"
        ctaHref="/en"
        title="We received your message."
        text="Our team will review the context you shared and reach out to discuss the next step."
      />
      <section className="section">
        <div className="container narrow-success">
          <div className="success-mark" aria-hidden="true">✓</div>
          <div className="eyebrow">Next step</div>
          <h2>Let&apos;s start with the right problem.</h2>
          <p>
            In the meantime, learn about our approach: diagnosis, strategy, pilot,
            implementation, and evolution.
          </p>
          <Link className="btn btn-primary" href={`${routeMap.ia["en-US"]}#methodology`}>
            Learn about our approach <ArrowIcon />
          </Link>
          <div style={{ marginTop: 24 }}>
            <Link className="link" href={routeMap.home["en-US"]}>
              Back to home <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
