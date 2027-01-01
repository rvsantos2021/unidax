/**
 * Tests for app/api/contact/route.ts  (utilities in lib/contact-email.ts)
 * Covers tasks 5.1 – 5.7 of the email-smtp-migration spec.
 */

// ---------------------------------------------------------------------------
// Mocks — declared before any imports so Jest hoists them correctly
// ---------------------------------------------------------------------------

jest.mock('next/server', () => ({
  NextResponse: {
    json: (body: unknown, init?: { status?: number; headers?: Record<string, string> }) => ({
      status: init?.status ?? 200,
      headers: new Map(Object.entries(init?.headers ?? {})),
      json: async () => body,
      _body: body,
    }),
  },
}));

jest.mock('nodemailer');

// ---------------------------------------------------------------------------
// Imports
// ---------------------------------------------------------------------------

import nodemailer from 'nodemailer';
// Pure utilities live in lib/contact-email; route only exports POST.
import { buildSmtpTransport, buildEmailText, attribution } from '@/lib/contact-email';
import { POST } from '@/app/api/contact/route';

const mockCreateTransport = nodemailer.createTransport as jest.Mock;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const validPayload = {
  name: 'João Silva',
  company: 'Empresa Teste LTDA',
  email: 'joao@empresa.com',
  phone: '(11) 99999-9999',
  interest: 'IA Generativa',
  message: 'Gostaria de saber mais sobre os serviços de IA da UNIDAX.',
  consent: 'yes',
};

function makeRequest(body: Record<string, unknown>, ip = '1.2.3.4') {
  const json = JSON.stringify(body);
  return new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'content-length': String(Buffer.byteLength(json)),
      'x-forwarded-for': ip,
    },
    body: json,
  });
}

// ---------------------------------------------------------------------------
// 5.1 — PBT: buildSmtpTransport returns null for every missing-credential combo
// Validates: Requirements 2.1
// ---------------------------------------------------------------------------

describe('buildSmtpTransport — Property 2: missing credentials always yield null', () => {
  const combos: Array<{ SMTP_HOST?: string; SMTP_USER?: string; SMTP_PASS?: string }> = [
    { SMTP_HOST: undefined, SMTP_USER: 'u', SMTP_PASS: 'p' },
    { SMTP_HOST: 'h', SMTP_USER: undefined, SMTP_PASS: 'p' },
    { SMTP_HOST: 'h', SMTP_USER: 'u', SMTP_PASS: undefined },
    { SMTP_HOST: undefined, SMTP_USER: undefined, SMTP_PASS: 'p' },
    { SMTP_HOST: undefined, SMTP_USER: 'u', SMTP_PASS: undefined },
    { SMTP_HOST: 'h', SMTP_USER: undefined, SMTP_PASS: undefined },
    { SMTP_HOST: undefined, SMTP_USER: undefined, SMTP_PASS: undefined },
  ];

  afterEach(() => {
    delete process.env.SMTP_HOST;
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
    delete process.env.SMTP_PORT;
    mockCreateTransport.mockReset();
  });

  combos.forEach((combo, idx) => {
    it(`combo ${idx + 1}: host=${combo.SMTP_HOST ?? '—'} user=${combo.SMTP_USER ?? '—'} pass=${combo.SMTP_PASS ?? '—'} → null`, () => {
      if (combo.SMTP_HOST === undefined) delete process.env.SMTP_HOST; else process.env.SMTP_HOST = combo.SMTP_HOST;
      if (combo.SMTP_USER === undefined) delete process.env.SMTP_USER; else process.env.SMTP_USER = combo.SMTP_USER;
      if (combo.SMTP_PASS === undefined) delete process.env.SMTP_PASS; else process.env.SMTP_PASS = combo.SMTP_PASS;

      const result = buildSmtpTransport();
      expect(result).toBeNull();
    });
  });
});

// ---------------------------------------------------------------------------
// 5.2 — PBT: buildSmtpTransport creates transporter with correct secure flag
// Validates: Requirements 1.3, 1.4
// ---------------------------------------------------------------------------

describe('buildSmtpTransport — Property 1: secure flag mirrors port === 465', () => {
  beforeEach(() => {
    process.env.SMTP_HOST = 'mail.example.com';
    process.env.SMTP_USER = 'user@example.com';
    process.env.SMTP_PASS = 'secret';
    mockCreateTransport.mockReturnValue({});
  });

  afterEach(() => {
    delete process.env.SMTP_HOST;
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
    delete process.env.SMTP_PORT;
    mockCreateTransport.mockReset();
  });

  it('port 465 → secure: true, requireTLS: true', () => {
    process.env.SMTP_PORT = '465';
    buildSmtpTransport();
    const opts = mockCreateTransport.mock.calls[0][0];
    expect(opts.secure).toBe(true);
    expect(opts.requireTLS).toBe(true);
  });

  const nonSecurePorts = [25, 80, 587, 2525];
  nonSecurePorts.forEach((port) => {
    it(`port ${port} → secure: false, requireTLS: true`, () => {
      process.env.SMTP_PORT = String(port);
      buildSmtpTransport();
      const opts = mockCreateTransport.mock.calls[0][0];
      expect(opts.secure).toBe(false);
      expect(opts.requireTLS).toBe(true);
    });
  });

  it('port undefined (defaults to 587) → secure: false, requireTLS: true', () => {
    delete process.env.SMTP_PORT;
    buildSmtpTransport();
    const opts = mockCreateTransport.mock.calls[0][0];
    expect(opts.secure).toBe(false);
    expect(opts.requireTLS).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// 5.3 — PBT: buildEmailText contains all required fields for any valid payload
// Validates: Requirements 3.6
// ---------------------------------------------------------------------------

describe('buildEmailText — Property 3: output contains all required form fields', () => {
  const payloads = [
    {
      name: 'Maria Souza',
      company: 'Consultoria XYZ',
      email: 'maria@xyz.com',
      phone: '+55 21 98765-4321',
      interest: 'ERP Dynamics',
      message: 'Preciso de uma solução de ERP integrada.',
      consent: 'yes' as const,
    },
    {
      name: 'Carlos Ferreira',
      company: 'Startup ABC Tecnologia',
      email: 'carlos@abc.io',
      phone: '',
      interest: '',
      message: 'Quero automatizar processos com IA.',
      consent: 'yes' as const,
    },
    {
      name: 'Ana Lima',
      company: 'Grupo Industrial SA',
      email: 'ana.lima@grupoindustrial.com.br',
      phone: '(19) 3333-4444',
      interest: 'Power Platform',
      message: 'Interesse em dashboards de BI para gestão.',
      consent: 'yes' as const,
      utm_source: 'google',
      utm_medium: 'cpc',
      utm_campaign: 'ia-2025',
    },
    {
      name: 'Pedro Nunes',
      company: 'Distribuidora Regional LTDA',
      email: 'pedro@distribuidora.com',
      message: 'Gostaria de conhecer melhor os serviços.',
      consent: 'yes' as const,
    },
    {
      name: 'Fernanda Gomes',
      company: 'Tech Ventures Brasil',
      email: 'fernanda@techventures.com.br',
      phone: '11987654321',
      interest: 'Agentes de IA Empresarial',
      message: 'Temos interesse em desenvolver agentes autônomos para nosso CRM.',
      consent: 'yes' as const,
      lang: 'en-US' as const,
    },
  ];

  payloads.forEach((payload, idx) => {
    it(`payload ${idx + 1}: output contains name, company, email, message`, () => {
      const tracking = attribution(payload);
      const text = buildEmailText(payload, tracking);
      expect(text).toContain(payload.name);
      expect(text).toContain(payload.company);
      expect(text).toContain(payload.email);
      expect(text).toContain(payload.message);
    });
  });
});

// ---------------------------------------------------------------------------
// 5.4 — PBT: honeypot field prevents sendMail from ever being called
// Validates: Requirements 3.3
// ---------------------------------------------------------------------------

describe('POST — Property 4: honeypot prevents SMTP invocation', () => {
  const honeypotValues = ['http://bot.com', 'spambot', '1'];

  beforeEach(() => {
    process.env.SMTP_HOST = 'mail.example.com';
    process.env.SMTP_USER = 'user@example.com';
    process.env.SMTP_PASS = 'secret';
    mockCreateTransport.mockReset();
  });

  afterEach(() => {
    delete process.env.SMTP_HOST;
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
  });

  honeypotValues.forEach((website) => {
    it(`website="${website}" → 200 ok:true, createTransport never called`, async () => {
      const req = makeRequest({ ...validPayload, website }, `10.0.0.${honeypotValues.indexOf(website) + 1}`);
      const res = await POST(req);
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.ok).toBe(true);
      expect(mockCreateTransport).not.toHaveBeenCalled();
    });
  });
});

// ---------------------------------------------------------------------------
// 5.5 — PBT: SMTP errors never leak credentials in the response body
// Validates: Requirements 2.2, 4.2
// ---------------------------------------------------------------------------

describe('POST — Property 5: SMTP errors never expose credentials', () => {
  const HOST = 'smtp.secret.host';
  const USER = 'secret_user';
  const PASS = 'secret_pass';

  const errorShapes = [
    new Error(`Connection refused to ${HOST} with user ${USER}`),
    new Error(`Authentication failed for ${USER}:${PASS} on ${HOST}`),
    new Error(`Invalid credentials: ${USER} / ${PASS} @ ${HOST}:587`),
  ];

  beforeEach(() => {
    process.env.SMTP_HOST = HOST;
    process.env.SMTP_USER = USER;
    process.env.SMTP_PASS = PASS;
  });

  afterEach(() => {
    delete process.env.SMTP_HOST;
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
    mockCreateTransport.mockReset();
  });

  errorShapes.forEach((err, idx) => {
    it(`error shape ${idx + 1}: response body does not contain HOST, USER, or PASS`, async () => {
      mockCreateTransport.mockReturnValue({
        sendMail: jest.fn().mockRejectedValue(err),
      });

      const req = makeRequest(validPayload, `192.168.1.${idx + 1}`);
      const res = await POST(req);

      expect(res.status).toBe(502);
      const body = await res.json();
      const bodyStr = JSON.stringify(body);
      expect(bodyStr).not.toContain(HOST);
      expect(bodyStr).not.toContain(USER);
      expect(bodyStr).not.toContain(PASS);
    });
  });
});

// ---------------------------------------------------------------------------
// 5.6 — Example tests: HTTP status codes for standard scenarios
// ---------------------------------------------------------------------------

describe('POST — Example tests', () => {
  afterEach(() => {
    delete process.env.SMTP_HOST;
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
    mockCreateTransport.mockReset();
  });

  it('HTTP 400: payload with name too short (1 char) fails Zod validation', async () => {
    const req = makeRequest({ ...validPayload, name: 'A' }, '5.5.5.1');
    const res = await POST(req);
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toBe('Revise os campos do formulário.');
  });

  it('HTTP 429: 9th request from the same IP hits rate limit', async () => {
    // Use jest.isolateModulesAsync to get a fresh rate-limit attempts Map.
    await jest.isolateModulesAsync(async () => {
      jest.mock('next/server', () => ({
        NextResponse: {
          json: (body: unknown, init?: { status?: number; headers?: Record<string, string> }) => ({
            status: init?.status ?? 200,
            headers: new Map(Object.entries(init?.headers ?? {})),
            json: async () => body,
            _body: body,
          }),
        },
      }));
      jest.mock('nodemailer');

      process.env.SMTP_HOST = 'mail.example.com';
      process.env.SMTP_USER = 'user@example.com';
      process.env.SMTP_PASS = 'secret';

      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const nm = require('nodemailer') as typeof import('nodemailer');
      (nm.createTransport as jest.Mock).mockReturnValue({
        sendMail: jest.fn().mockResolvedValue({ messageId: 'ok' }),
      });

      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const { POST: freshPOST } = require('@/app/api/contact/route') as typeof import('@/app/api/contact/route');

      const ip = '7.7.7.7';
      let lastRes: Awaited<ReturnType<typeof freshPOST>> | null = null;
      for (let i = 0; i < 9; i++) {
        lastRes = await freshPOST(makeRequest(validPayload, ip));
      }
      expect(lastRes!.status).toBe(429);

      delete process.env.SMTP_HOST;
      delete process.env.SMTP_USER;
      delete process.env.SMTP_PASS;
    });
  });

  it('HTTP 413: body larger than 16 KB', async () => {
    const largeMessage = 'x'.repeat(17000);
    const bigBody = { ...validPayload, message: largeMessage };
    const req = makeRequest(bigBody, '5.5.5.2');
    const res = await POST(req);
    expect(res.status).toBe(413);
  });

  it('HTTP 503: all SMTP env vars absent', async () => {
    delete process.env.SMTP_HOST;
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;

    const req = makeRequest(validPayload, '5.5.5.3');
    const res = await POST(req);
    expect(res.status).toBe(503);
    const body = await res.json();
    expect(body.error).toBe('O canal de contato ainda não está configurado no ambiente de produção.');
  });

  it('HTTP 200 with honeypot filled: returns ok:true immediately', async () => {
    const req = makeRequest({ ...validPayload, website: 'http://bot.com' }, '5.5.5.4');
    const res = await POST(req);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// 5.7 — Edge case: SMTP timeout error → HTTP 502
// Validates: Requirements 4.3
// ---------------------------------------------------------------------------

describe('POST — Edge case: SMTP timeout returns HTTP 502', () => {
  beforeEach(() => {
    process.env.SMTP_HOST = 'mail.example.com';
    process.env.SMTP_USER = 'user@example.com';
    process.env.SMTP_PASS = 'secret';
  });

  afterEach(() => {
    delete process.env.SMTP_HOST;
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
    mockCreateTransport.mockReset();
  });

  it('sendMail throws Connection timeout → 502 with safe error message', async () => {
    mockCreateTransport.mockReturnValue({
      sendMail: jest.fn().mockRejectedValue(new Error('Connection timeout')),
    });

    const req = makeRequest(validPayload, '9.9.9.1');
    const res = await POST(req);
    expect(res.status).toBe(502);
    const body = await res.json();
    expect(body.error).toBe('Não foi possível enviar a mensagem agora.');
  });
});
