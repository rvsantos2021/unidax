import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/footer";
import { AnalyticsBanner, AnalyticsConsent } from "@/components/analytics";
import { LiveChat } from "@/components/live-chat";
import { BackToTop } from "@/components/back-to-top";
import { site } from "@/lib/content";
import { JsonLd } from "@/components/seo/json-ld";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/assets/img/UNIDAX.png`,
  description: site.description,
};

export default function PtLayout({ children }: { readonly children: React.ReactNode }) {
  return (
    <>
      <a href="#main-content" className="skip-link">Pular para o conteúdo principal</a>
      <JsonLd data={jsonLd} />
      <SiteHeader />
      {children}
      <div className="mobile-cta-bar">
        <Link href="/contato" className="btn btn-primary">Fale com um especialista</Link>
      </div>
      <Footer />
      <BackToTop />
      <AnalyticsConsent />
      <LiveChat />
      <AnalyticsBanner />
    </>
  );
}
