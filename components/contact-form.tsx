"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { dict, routeMap, type Locale } from "@/lib/i18n";
import { assetPath } from "@/lib/assets";

const MAX_INTEREST_LENGTH = 160;

/** Aplica máscara (XX) XXXXX-XXXX ou (XX) XXXX-XXXX conforme o número digitado. */
function maskPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 10) {
    // Fixo: (XX) XXXX-XXXX
    return digits
      .replace(/^(\d{0,2})/, "($1")
      .replace(/^(\(\d{2})(\d{0,4})/, "$1) $2")
      .replace(/^(\(\d{2}\) \d{4})(\d{1,4})/, "$1-$2");
  }
  // Celular: (XX) XXXXX-XXXX
  return digits
    .replace(/^(\d{2})/, "($1) ")
    .replace(/^(\(\d{2}\) \d{5})(\d{1,4})/, "$1-$2");
}

interface ContactFormProps {
  lang?: Locale;
}

export function ContactForm({ lang = "pt-BR" }: ContactFormProps) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");
  const [attribution, setAttribution] = useState<Record<string, string>>({});
  const [interest, setInterest] = useState("");
  const [phone, setPhone] = useState("");

  const t = dict[lang].form;

  useEffect(() => {
    const url = new URL(window.location.href);
    setInterest((url.searchParams.get("interesse") || "").slice(0, MAX_INTEREST_LENGTH));
    const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"];
    const values: Record<string, string> = {};
    for (const key of keys) {
      const value = url.searchParams.get(key);
      if (value) values[key] = value;
    }
    values.landingPage = window.location.href;
    values.referrer = document.referrer;
    setAttribution(values);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    const form = event.currentTarget;
    const data = {
      ...Object.fromEntries(new FormData(form).entries()),
      ...attribution,
      interest: interest.trim().slice(0, MAX_INTEREST_LENGTH),
      lang,
    };

    try {
      const response = await fetch(assetPath("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await response.json();
      if (!response.ok) throw new Error(json.error || t.errorDefault);
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "generate_lead", lead_source: "website_contact" });
      router.push(routeMap["thank-you"][lang]);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : t.errorDefault);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-grid">
        <label htmlFor="field-name">
          {t.name}
          <input id="field-name" required name="name" autoComplete="name" placeholder={t.namePlaceholder} />
        </label>
        <label htmlFor="field-company">
          {t.company}
          <input id="field-company" required name="company" autoComplete="organization" placeholder={t.companyPlaceholder} />
        </label>
      </div>
      <div className="form-grid">
        <label htmlFor="field-email">
          {t.email}
          <input id="field-email" required type="email" name="email" autoComplete="email" placeholder={t.emailPlaceholder} />
        </label>
        <label htmlFor="field-phone">
          {t.phone}
          <input
            id="field-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder={t.phonePlaceholder}
            value={phone}
            onChange={(e) => setPhone(maskPhone(e.target.value))}
          />
        </label>
      </div>
      <label htmlFor="field-interest">
        {t.interest}
        <input
          id="field-interest"
          name="interest"
          value={interest}
          maxLength={MAX_INTEREST_LENGTH}
          onChange={(event) => setInterest(event.target.value)}
          placeholder={t.interestPlaceholder}
        />
      </label>
      <label htmlFor="field-message">
        {t.message}
        <textarea id="field-message" required name="message" rows={6} placeholder={t.messagePlaceholder} />
      </label>
      <label className="consent" htmlFor="field-consent">
        <input id="field-consent" required type="checkbox" name="consent" value="yes" />
        <span>{t.consent}</span>
      </label>
      <button className="btn btn-primary" disabled={status === "loading"}>
        {status === "loading" ? t.submitting : t.submit}
      </button>
      <p
        id="form-error-message"
        className={`form-message ${status}`}
        role="alert"
        aria-live="polite"
      >
        {message}
      </p>
    </form>
  );
}

declare global { interface Window { dataLayer?: Array<Record<string, unknown>>; } }
