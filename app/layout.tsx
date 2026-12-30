import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { headers } from "next/headers";
import { site } from "@/lib/content";
import "./globals.css";
import { assetPath } from "@/lib/assets";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#09131b" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "UNIDAX — IA aplicada à transformação e eficiência empresarial", template: "%s | UNIDAX" },
  description: site.description,
  applicationName: "UNIDAX",
  creator: "UNIDAX",
  publisher: "UNIDAX",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "pt_BR", siteName: site.name, title: site.tagline, description: site.description, url: site.url, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.tagline }] },
  twitter: { card: "summary_large_image", title: site.tagline, description: site.description, images: ["/opengraph-image"] },
  icons: { icon: assetPath("/assets/img/favicon.svg") },
};

export default async function RootLayout({ children }: { readonly children: React.ReactNode }) {
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") ?? headersList.get("x-invoke-path") ?? "";
  const isEn = pathname.startsWith("/en");
  const assetStyles = {
    "--hero-bg-image": `url("${assetPath("/assets/img/hero.png")}")`,
    "--ai-core-image": `url("${assetPath("/assets/img/logo.png")}")`,
    "--page-hero-default-image": `url("${assetPath("/assets/img/hero.png")}")`,
    "--service-art-dev-image": `url("${assetPath("/assets/img/card-dev-ia.svg")}")`,
    "--service-art-consult-image": `url("${assetPath("/assets/img/card-consult-ia.svg")}")`,
    "--service-art-agents-image": `url("${assetPath("/assets/img/card-agents-ia.svg")}")`,
  } as React.CSSProperties;
  return (
    <html lang={isEn ? "en" : "pt-BR"}>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${manrope.variable} ${space.variable}`} style={assetStyles}>
        {children}
      </body>
    </html>
  );
}
