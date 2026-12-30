"use client";
import Script from "next/script";
import Link from "next/link";
import { useEffect, useState } from "react";
import { dict, type Locale } from "@/lib/i18n";

const KEY = "unidax-analytics-consent";
export const CONSENT_EVENT = "unidax-consent-change";

function readConsent() {
  return typeof window !== "undefined" ? window.localStorage.getItem(KEY) : null;
}

export function AnalyticsConsent() {
  const [consent, setConsent] = useState<string | null>(null);
  useEffect(() => {
    setConsent(readConsent());
    const handler = () => setConsent(readConsent());
    window.addEventListener(CONSENT_EVENT, handler);
    return () => window.removeEventListener(CONSENT_EVENT, handler);
  }, []);
  if (!process.env.NEXT_PUBLIC_GA_ID || consent !== "accepted") return null;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_ID}',{anonymize_ip:true});`}</Script>
    </>
  );
}

const BANNER_STYLE: React.CSSProperties = {
  position: "fixed",
  zIndex: 9999,
  left: 24,
  right: 24,
  bottom: 24,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 28,
  padding: "18px 20px",
  border: "1px solid rgba(255,255,255,.12)",
  borderRadius: 16,
  background: "rgba(9,19,27,.97)",
  color: "#fff",
  boxShadow: "0 18px 55px rgba(0,0,0,.28)",
  flexWrap: "wrap",
};

export function AnalyticsBanner({ lang = "pt-BR" }: { lang?: Locale }) {
  const [status, setStatus] = useState<"loading" | "show" | "hide">("loading");
  useEffect(() => {
    setStatus(readConsent() === null ? "show" : "hide");
    const handler = () => setStatus(readConsent() === null ? "show" : "hide");
    window.addEventListener(CONSENT_EVENT, handler);
    return () => window.removeEventListener(CONSENT_EVENT, handler);
  }, []);
  if (status !== "show") return null;
  const save = (value: "accepted" | "rejected") => {
    window.localStorage.setItem(KEY, value);
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT));
    setStatus("hide");
  };
  const c = dict[lang].cookie;
  return (
    <aside
      className="cookie-banner"
      style={BANNER_STYLE}
      role="dialog"
      aria-label={c.title}
    >
      <div>
        <strong>{c.title}</strong>
        <p style={{ margin: "5px 0 0", color: "#b9c3ca", fontSize: 13 }}>
          {c.body}
        </p>
        <Link href={c.privacyHref} style={{ color: "#fff", textDecoration: "underline" }} target="_blank" rel="noopener noreferrer">
          {c.learnMore}
        </Link>
      </div>
      <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
        <button className="btn btn-ghost" onClick={() => save("rejected")}>
          {c.reject}
        </button>
        <button className="btn btn-primary" onClick={() => save("accepted")}>
          {c.accept}
        </button>
      </div>
    </aside>
  );
}