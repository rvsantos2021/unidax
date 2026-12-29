import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/footer";
import { AnalyticsBanner, AnalyticsConsent } from "@/components/analytics";
import { LiveChat } from "@/components/live-chat";
import { BackToTop } from "@/components/back-to-top";
import { siteEn } from "@/lib/content";
import { JsonLd } from "@/components/seo/json-ld";
import { assetPath } from "@/lib/assets";

export const metadata: Metadata = {
  metadataBase: new URL(siteEn.url),
  title: {
    default: "UNIDAX — AI applied to business transformation and efficiency",
    template: "%s | UNIDAX",
  },
  description: siteEn.description,
  applicationName: "UNIDAX",
  creator: "UNIDAX",
  publisher: "UNIDAX",
  alternates: {
    canonical: "/en",
    languages: {
      "pt-BR": "https://www.unidax.com.br/",
      "en-US": "https://www.unidax.com.br/en",
      "x-default": "https://www.unidax.com.br/",
    },
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: siteEn.name,
    title: siteEn.tagline,
    description: siteEn.description,
    url: `${siteEn.url}/en`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: siteEn.tagline,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteEn.tagline,
    description: siteEn.description,
    images: ["/opengraph-image"],
  },
  icons: { icon: assetPath("/assets/img/favicon.svg") },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteEn.name,
  url: siteEn.url,
  logo: `${siteEn.url}/assets/img/UNIDAX.png`,
  description: siteEn.description,
};

export default function EnLayout({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader lang="en-US" />
      {children}
      <div className="mobile-cta-bar">
        <Link href="/en/contact" className="btn btn-primary">
          Talk to an expert
        </Link>
      </div>
      <Footer lang="en-US" />
      <BackToTop />
      <AnalyticsConsent />
      <LiveChat />
      <AnalyticsBanner lang="en-US" />
    </>
  );
}
