"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { CONSENT_EVENT } from "@/components/analytics";

const KEY = "unidax-analytics-consent";

function readConsent() {
  return typeof window !== "undefined" ? window.localStorage.getItem(KEY) : null;
}

export function LiveChat() {
  const [consent, setConsent] = useState<string | null>(null);

  useEffect(() => {
    setConsent(readConsent());
    const handler = () => setConsent(readConsent());
    window.addEventListener(CONSENT_EVENT, handler);
    return () => window.removeEventListener(CONSENT_EVENT, handler);
  }, []);

  const enabled    = process.env.NEXT_PUBLIC_TAWKTO_ENABLED === "true";
  const propertyId = process.env.NEXT_PUBLIC_TAWKTO_PROPERTY_ID;
  const widgetId   = process.env.NEXT_PUBLIC_TAWKTO_WIDGET_ID ?? "default";

  if (!enabled || !propertyId || consent !== "accepted") return null;

  return (
    <Script
      id="tawkto"
      src={`https://embed.tawk.to/${propertyId}/${widgetId}`}
      strategy="afterInteractive"
    />
  );
}
