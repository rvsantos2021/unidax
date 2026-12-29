"use client";
import Script from "next/script";
import { useEffect, useState } from "react";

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

export function AnalyticsBanner() {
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
  return (
    <aside
      className="cookie-banner"
      style={BANNER_STYLE}
      role="dialog"
      aria-label="Prefer&#234;ncias de privacidade"
    >
      <div>
        <strong>Privacidade e ferramentas do site</strong>
        <p style={{ margin: "5px 0 0", color: "#b9c3ca", fontSize: 13 }}>
          Usamos cookies opcionais de analytics e chat ao vivo para entender o uso
          do site, melhorar a experi&#234;ncia e facilitar o atendimento. Voc&#234; pode recusar.
        </p>
        <a href="/privacidade" style={{ color: "#fff", textDecoration: "underline" }}>
          Saiba mais
        </a>
      </div>
      <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
        <button className="btn btn-ghost" onClick={() => save("rejected")}>
          Recusar
        </button>
        <button className="btn btn-primary" onClick={() => save("accepted")}>
          Aceitar m&#233;tricas
        </button>
      </div>
    </aside>
  );
}