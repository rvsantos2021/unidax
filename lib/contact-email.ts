/**
 * Pure utility functions for the contact API route.
 * Extracted here so the route file only exports HTTP handlers,
 * which satisfies Next.js route-typing constraints.
 */

import nodemailer from "nodemailer";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().min(2).max(160),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(50).optional().or(z.literal("")),
  interest: z.string().trim().max(160).optional(),
  message: z.string().trim().min(10).max(5000),
  consent: z.literal("yes"),
  website: z.string().optional(),
  utm_source: z.string().trim().max(200).optional(),
  utm_medium: z.string().trim().max(200).optional(),
  utm_campaign: z.string().trim().max(200).optional(),
  utm_content: z.string().trim().max(200).optional(),
  utm_term: z.string().trim().max(200).optional(),
  gclid: z.string().trim().max(300).optional(),
  fbclid: z.string().trim().max(300).optional(),
  landingPage: z.string().url().max(1000).optional(),
  referrer: z.string().max(1000).optional(),
  lang: z.enum(["pt-BR", "en-US"]).optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export function attribution(data: ContactFormData) {
  return {
    source: data.utm_source || "direct",
    medium: data.utm_medium || "none",
    campaign: data.utm_campaign || "",
    content: data.utm_content || "",
    term: data.utm_term || "",
    gclid: data.gclid || "",
    fbclid: data.fbclid || "",
    landingPage: data.landingPage || "",
    referrer: data.referrer || "",
  };
}

export function buildSmtpTransport() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const secure = port === 465;
  return nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: true,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 10_000,
  });
}

export function buildEmailText(
  data: ContactFormData,
  tracking: ReturnType<typeof attribution>,
): string {
  return [
    `Nome: ${data.name}`,
    `Empresa: ${data.company}`,
    `E-mail: ${data.email}`,
    `Telefone: ${data.phone || "Não informado"}`,
    `Interesse principal: ${data.interest || "Não informado"}`,
    `Idioma: ${data.lang ?? "pt-BR"}`,
    "",
    "Atribuição:",
    `Origem: ${tracking.source}`,
    `Mídia: ${tracking.medium}`,
    `Campanha: ${tracking.campaign || "—"}`,
    `Conteúdo: ${tracking.content || "—"}`,
    `Termo: ${tracking.term || "—"}`,
    `Landing page: ${tracking.landingPage || "—"}`,
    `Referer: ${tracking.referrer || "—"}`,
    "",
    data.message,
  ].join("\n");
}
