"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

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

export function ContactForm() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");
  const [attribution, setAttribution] = useState<Record<string, string>>({});
  const [interest, setInterest] = useState("");
  const [phone, setPhone] = useState("");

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
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await response.json();
      if (!response.ok) throw new Error(json.error || "Não foi possível enviar a mensagem.");
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "generate_lead", lead_source: "website_contact" });
      router.push("/obrigado");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Não foi possível enviar a mensagem.");
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-grid">
        <label htmlFor="field-name">
          Nome
          <input id="field-name" required name="name" autoComplete="name" placeholder="Seu nome" />
        </label>
        <label htmlFor="field-company">
          Empresa
          <input id="field-company" required name="company" autoComplete="organization" placeholder="Sua empresa" />
        </label>
      </div>
      <div className="form-grid">
        <label htmlFor="field-email">
          E-mail
          <input id="field-email" required type="email" name="email" autoComplete="email" placeholder="voce@empresa.com.br" />
        </label>
        <label htmlFor="field-phone">
          Telefone
          <input
            id="field-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="(00) 00000-0000"
            value={phone}
            onChange={(e) => setPhone(maskPhone(e.target.value))}
          />
        </label>
      </div>
      <label htmlFor="field-interest">
        Interesse principal
        <input
          id="field-interest"
          name="interest"
          value={interest}
          maxLength={MAX_INTEREST_LENGTH}
          onChange={(event) => setInterest(event.target.value)}
          placeholder="Ex.: agentes de IA, dados, sistemas"
        />
      </label>
      <label htmlFor="field-message">
        Como podemos ajudar?
        <textarea id="field-message" required name="message" rows={6} placeholder="Conte brevemente o desafio ou oportunidade que você quer discutir." />
      </label>
      <label className="consent" htmlFor="field-consent">
        <input id="field-consent" required type="checkbox" name="consent" value="yes" />
        <span>Concordo em ser contatado pela UNIDAX sobre esta solicitação.</span>
      </label>
      <button className="btn btn-primary" disabled={status === "loading"}>
        {status === "loading" ? "Enviando…" : "Enviar mensagem"}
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
