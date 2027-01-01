import { NextResponse } from "next/server";
import {
  contactSchema,
  attribution,
  buildSmtpTransport,
  buildEmailText,
} from "@/lib/contact-email";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 8;
const attempts = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string) {
  const now = Date.now();
  for (const [key, entry] of attempts) if (entry.resetAt <= now) attempts.delete(key);
  const current = attempts.get(ip);
  if (!current || current.resetAt <= now) {
    attempts.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  current.count += 1;
  return current.count > RATE_LIMIT;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "A solicitação excede o tamanho permitido." }, { status: 413 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || request.headers.get("x-real-ip") || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Muitas solicitações. Aguarde alguns minutos e tente novamente." }, {
      status: 429, headers: { "Retry-After": String(Math.ceil(RATE_WINDOW_MS / 1000)) },
    });
  }

  try {
    const reader = request.body?.getReader();
    if (!reader) return NextResponse.json({ error: "Corpo da solicitação ausente." }, { status: 400 });
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_BODY_BYTES) {
        await reader.cancel();
        return NextResponse.json({ error: "A solicitação excede o tamanho permitido." }, { status: 413 });
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    const rawBody = new TextDecoder().decode(bytes);
    let body: unknown;
    try { body = JSON.parse(rawBody); }
    catch { return NextResponse.json({ error: "O corpo da solicitação não contém JSON válido." }, { status: 400 }); }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Revise os campos do formulário." }, { status: 400 });
    if (parsed.data.website) return NextResponse.json({ ok: true });

    const { name, company, email, phone, interest, message } = parsed.data;
    const tracking = attribution(parsed.data);
    const to = process.env.CONTACT_TO || "contato@unidax.com.br";

    const transporter = buildSmtpTransport();
    if (!transporter) {
      return NextResponse.json(
        { error: "O canal de contato ainda não está configurado no ambiente de produção." },
        { status: 503 },
      );
    }

    const from = process.env.SMTP_FROM ?? "UNIDAX Site <noreply@unidax.com.br>";
    const cc  = process.env.CONTACT_CC  || undefined;
    const bcc = process.env.CONTACT_BCC || undefined;

    try {
      await transporter.sendMail({
        from,
        to,
        ...(cc  ? { cc }  : {}),
        ...(bcc ? { bcc } : {}),
        replyTo: email,
        subject: `Novo lead pelo site — ${company}`,
        text: buildEmailText(parsed.data, tracking),
      });
    } catch (error) {
      console.error("SMTP sendMail failed", error);
      return NextResponse.json(
        { error: "Não foi possível enviar a mensagem agora." },
        { status: 502 },
      );
    }

    const webhook = process.env.CRM_WEBHOOK_URL;
    if (webhook) {
      try {
        const response = await fetch(webhook, {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            event: "website_lead", timestamp: new Date().toISOString(),
            lead: { name, company, email, phone: phone || "", interest: interest || "", message },
            attribution: tracking,
          }),
          cache: "no-store", signal: AbortSignal.timeout(5000),
        });
        if (!response.ok) console.error("CRM webhook returned HTTP", response.status);
      } catch (error) {
        console.error("CRM webhook delivery failed", error);
      }
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Não foi possível processar a solicitação." }, { status: 500 });
  }
}
