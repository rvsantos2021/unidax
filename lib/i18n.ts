// ─────────────────────────────────────────────────────────────────────────────
// lib/i18n.ts
// Internacionalização: tipos, dicionário de UI, mapa de rotas e utilitários.
// Importável de Server Components e Client Components (sem "server-only").
// ─────────────────────────────────────────────────────────────────────────────

// ── 1.1 Locale types & constants ─────────────────────────────────────────────

export type Locale = 'pt-BR' | 'en-US';

export const locales: Locale[] = ['pt-BR', 'en-US'];

export const defaultLocale: Locale = 'pt-BR';

// ── 1.2 Route map — 21 pt-BR ↔ en-US pairs ───────────────────────────────────

export const routeMap: Record<string, Record<Locale, string>> = {
  home:            { 'pt-BR': '/',                                          'en-US': '/en' },
  ia:              { 'pt-BR': '/ia',                                        'en-US': '/en/ai' },
  'ia-dev':        { 'pt-BR': '/ia/desenvolvimento-de-sistemas-de-ia',      'en-US': '/en/ai/custom-ai-development' },
  'ia-consulting': { 'pt-BR': '/ia/consultoria-estrategica-em-ia',          'en-US': '/en/ai/ai-strategy-consulting' },
  'ia-agents':     { 'pt-BR': '/ia/agentes-de-ia-para-empresas',            'en-US': '/en/ai/enterprise-ai-agents' },
  services:        { 'pt-BR': '/servicos',                                  'en-US': '/en/services' },
  'svc-erp':       { 'pt-BR': '/servicos/erp-dynamics',                     'en-US': '/en/services/erp-dynamics' },
  'svc-dev':       { 'pt-BR': '/servicos/desenvolvimento-de-sistemas',      'en-US': '/en/services/custom-software-development' },
  'svc-data':      { 'pt-BR': '/servicos/data-analytics',                   'en-US': '/en/services/data-analytics' },
  'svc-power':     { 'pt-BR': '/servicos/power-platform',                   'en-US': '/en/services/power-platform' },
  'svc-outsourcing': { 'pt-BR': '/servicos/outsourcing-squads',             'en-US': '/en/services/outsourcing-squads' },
  'svc-support':   { 'pt-BR': '/servicos/suporte-sustentacao',              'en-US': '/en/services/support-maintenance' },
  about:           { 'pt-BR': '/empresa',                                   'en-US': '/en/about' },
  contact:         { 'pt-BR': '/contato',                                   'en-US': '/en/contact' },
  'thank-you':     { 'pt-BR': '/obrigado',                                  'en-US': '/en/thank-you' },
  cases:           { 'pt-BR': '/cases',                                     'en-US': '/en/cases' },
  'cases-slug':    { 'pt-BR': '/cases/[slug]',                              'en-US': '/en/cases/[slug]' },
  insights:        { 'pt-BR': '/insights',                                  'en-US': '/en/insights' },
  'insights-slug': { 'pt-BR': '/insights/[slug]',                           'en-US': '/en/insights/[slug]' },
  privacy:         { 'pt-BR': '/privacidade',                               'en-US': '/en/privacy' },
  solutions:       { 'pt-BR': '/solucoes',                                  'en-US': '/en/solutions' },
};

// ── 1.3 getAlternateRoute — with dynamic slug support ─────────────────────────

/**
 * Returns the equivalent route for `pathname` in `targetLocale`.
 * Handles dynamic segments: `/cases/my-slug` → `/en/cases/my-slug`.
 * Falls back to returning `pathname` unchanged when no match is found.
 */
export function getAlternateRoute(pathname: string, targetLocale: Locale): string {
  const sourceLocale: Locale = targetLocale === 'en-US' ? 'pt-BR' : 'en-US';

  for (const entry of Object.values(routeMap)) {
    const sourcePattern = entry[sourceLocale];
    const targetPattern = entry[targetLocale];

    if (sourcePattern.includes('[slug]')) {
      // Build a regex from the pattern, capturing the slug segment.
      const regexSource = '^' + sourcePattern.replace('[slug]', '([^/]+)') + '$';
      const match = pathname.match(new RegExp(regexSource));
      if (match) {
        const slug = match[1];
        return targetPattern.replace('[slug]', slug);
      }
    } else {
      if (pathname === sourcePattern) {
        return targetPattern;
      }
    }
  }

  // Safe fallback: return unchanged.
  return pathname;
}

// ── 1.4 UIStrings type & dict ─────────────────────────────────────────────────

export interface UIStrings {
  nav: {
    home: string;
    ia: string;
    services: string;
    solutions: string;
    about: string;
    cta: string;
    cases: string;
    insights: string;
  };
  footer: {
    ia: string;
    services: string;
    company: string;
    rights: string;
    tagline: string;
    privacy: string;
    cases: string;
    insights: string;
    contact: string;
    solutions: string;
  };
  langSwitcher: {
    switchToEn: string;
    switchToPt: string;
  };
  form: {
    name: string;
    company: string;
    email: string;
    phone: string;
    interest: string;
    message: string;
    consent: string;
    submit: string;
    submitting: string;
    errorDefault: string;
    namePlaceholder: string;
    companyPlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    interestPlaceholder: string;
    messagePlaceholder: string;
    nameRequired: string;
    emailRequired: string;
    emailInvalid: string;
    consentRequired: string;
    successTitle: string;
    successBody: string;
  };
  cookie: {
    title: string;
    body: string;
    learnMore: string;
    accept: string;
    reject: string;
    privacyHref: string;
  };
  notFound: {
    eyebrow: string;
    title: string;
    body: string;
    back: string;
  };
  cta: {
    label: string;
    href: string;
  };
}

export const dict: Record<Locale, UIStrings> = {
  'pt-BR': {
    nav: {
      home:      'Home',
      ia:        'IA & Transformação',
      services:  'Serviços',
      solutions: 'Soluções',
      about:     'A UNIDAX',
      cta:       'Fale com um especialista',
      cases:     'Cases',
      insights:  'Insights',
    },
    footer: {
      ia:       'IA & Transformação',
      services: 'Serviços',
      company:  'Empresa',
      rights:   'Todos os direitos reservados.',
      tagline:  'IA aplicada à transformação e eficiência empresarial.',
      privacy:  'Privacidade',
      cases:    'Cases',
      insights: 'Insights',
      contact:  'Contato',
      solutions: 'Soluções',
    },
    langSwitcher: {
      switchToEn: 'Mudar para inglês',
      switchToPt: 'Mudar para português',
    },
    form: {
      name:               'Nome',
      company:            'Empresa',
      email:              'E-mail',
      phone:              'Telefone',
      interest:           'Interesse principal',
      message:            'Como podemos ajudar?',
      consent:            'Concordo em ser contatado pela UNIDAX sobre esta solicitação.',
      submit:             'Enviar mensagem',
      submitting:         'Enviando…',
      errorDefault:       'Não foi possível enviar a mensagem.',
      namePlaceholder:    'Seu nome',
      companyPlaceholder: 'Sua empresa',
      emailPlaceholder:    'voce@empresa.com.br',
      phonePlaceholder:    '(00) 00000-0000',
      interestPlaceholder: 'Ex.: agentes de IA, dados, sistemas',
      messagePlaceholder:  'Conte brevemente o desafio ou oportunidade que você quer discutir.',
      nameRequired:       'Nome é obrigatório.',
      emailRequired:      'E-mail é obrigatório.',
      emailInvalid:       'E-mail inválido.',
      consentRequired:    'É necessário aceitar para enviar.',
      successTitle:       'Mensagem enviada!',
      successBody:        'Em breve nossa equipe entrará em contato.',
    },
    cookie: {
      title:       'Privacidade e ferramentas do site',
      body:        'Usamos cookies opcionais de analytics e chat ao vivo para entender o uso do site, melhorar a experiência e facilitar o atendimento. Você pode recusar.',
      learnMore:   'Saiba mais',
      accept:      'Aceitar métricas',
      reject:      'Recusar',
      privacyHref: '/privacidade',
    },
    notFound: {
      eyebrow: '404',
      title:   'Página não encontrada.',
      body:    'O endereço pode ter mudado. Volte para a página inicial e continue a navegação.',
      back:    'Voltar ao início',
    },
    cta: {
      label: 'Fale com um especialista',
      href:  '/contato',
    },
  },

  'en-US': {
    nav: {
      home:      'Home',
      ia:        'AI & Transformation',
      services:  'Services',
      solutions: 'Solutions',
      about:     'About UNIDAX',
      cta:       'Talk to an expert',
      cases:     'Cases',
      insights:  'Insights',
    },
    footer: {
      ia:       'AI & Transformation',
      services: 'Services',
      company:  'Company',
      rights:   'All rights reserved.',
      tagline:  'AI applied to business transformation and efficiency.',
      privacy:  'Privacy',
      cases:    'Cases',
      insights: 'Insights',
      contact:  'Contact',
      solutions: 'Solutions',
    },
    langSwitcher: {
      switchToEn: 'Switch to English',
      switchToPt: 'Switch to Portuguese',
    },
    form: {
      name:               'Name',
      company:            'Company',
      email:              'Email',
      phone:              'Phone',
      interest:           'Primary interest',
      message:            'How can we help?',
      consent:            'I agree to be contacted by UNIDAX regarding this request.',
      submit:             'Send message',
      submitting:         'Sending…',
      errorDefault:       'Could not send your message.',
      namePlaceholder:    'Your name',
      companyPlaceholder: 'Your company',
      emailPlaceholder:    'you@company.com',
      phonePlaceholder:    '+1 (000) 000-0000',
      interestPlaceholder: 'e.g.: AI agents, data, systems',
      messagePlaceholder:  'Briefly describe the challenge or opportunity you want to discuss.',
      nameRequired:       'Name is required.',
      emailRequired:      'Email is required.',
      emailInvalid:       'Invalid email address.',
      consentRequired:    'You must agree to submit.',
      successTitle:       'Message sent!',
      successBody:        'Our team will get back to you shortly.',
    },
    cookie: {
      title:       'Privacy and site tools',
      body:        'We use optional analytics and live-chat cookies to understand site usage, improve the experience, and facilitate support. You may decline.',
      learnMore:   'Learn more',
      accept:      'Accept metrics',
      reject:      'Decline',
      privacyHref: '/en/privacy',
    },
    notFound: {
      eyebrow: '404',
      title:   'Page not found.',
      body:    'The address may have changed. Return to the homepage and continue browsing.',
      back:    'Back to home',
    },
    cta: {
      label: 'Talk to an expert',
      href:  '/en/contact',
    },
  },
};

// ── 1.5 Runtime assertions — Properties 1–3 ───────────────────────────────────

/**
 * Runs three structural assertions against `routeMap` and `dict`.
 * Throws `Error` with a descriptive message on the first violation found.
 *
 * Property 1 — `getAlternateRoute` bijectivity:
 *   For every static route in routeMap, round-tripping through both locales
 *   must recover the original pt-BR path.
 *
 * Property 2 — `routeMap` completeness:
 *   Every entry must have non-empty strings starting with "/" for both locales.
 *
 * Property 3 — `dict` coverage:
 *   Every leaf key present in dict['pt-BR'] must also be a non-empty string
 *   in dict['en-US'].
 */
export function runI18nAssertions(): void {
  // ── Property 2: routeMap completeness ────────────────────────────────────
  for (const [key, entry] of Object.entries(routeMap)) {
    const ptRoute = entry['pt-BR'];
    const enRoute = entry['en-US'];
    if (typeof ptRoute !== 'string' || ptRoute.length === 0 || !ptRoute.startsWith('/')) {
      throw new Error(
        `[i18n] Property 2 violation: routeMap["${key}"]["pt-BR"] is "${ptRoute}" — expected a non-empty string starting with "/".`
      );
    }
    if (typeof enRoute !== 'string' || enRoute.length === 0 || !enRoute.startsWith('/')) {
      throw new Error(
        `[i18n] Property 2 violation: routeMap["${key}"]["en-US"] is "${enRoute}" — expected a non-empty string starting with "/".`
      );
    }
  }

  // ── Property 1: getAlternateRoute bijectivity (static routes only) ────────
  for (const [key, entry] of Object.entries(routeMap)) {
    const ptRoute = entry['pt-BR'];
    // Skip dynamic patterns — slug substitution is tested separately.
    if (ptRoute.includes('[slug]')) continue;

    const roundTripped = getAlternateRoute(
      getAlternateRoute(ptRoute, 'en-US'),
      'pt-BR'
    );
    if (roundTripped !== ptRoute) {
      throw new Error(
        `[i18n] Property 1 violation: bijectivity failed for routeMap["${key}"]["pt-BR"] = "${ptRoute}". ` +
        `Round-trip via en-US returned "${roundTripped}".`
      );
    }
  }

  // ── Property 3: dict coverage ─────────────────────────────────────────────
  function checkLeaves(
    ptObj: Record<string, unknown>,
    enObj: Record<string, unknown>,
    path: string
  ): void {
    for (const key of Object.keys(ptObj)) {
      const fullPath = `${path}.${key}`;
      const ptVal = ptObj[key];
      const enVal = enObj[key];

      if (typeof ptVal === 'object' && ptVal !== null) {
        if (typeof enVal !== 'object' || enVal === null) {
          throw new Error(
            `[i18n] Property 3 violation: dict["en-US"]${fullPath} is missing or not an object.`
          );
        }
        checkLeaves(
          ptVal as Record<string, unknown>,
          enVal as Record<string, unknown>,
          fullPath
        );
      } else {
        // Leaf node — must be a non-empty string in en-US.
        if (typeof enVal !== 'string' || enVal.length === 0) {
          throw new Error(
            `[i18n] Property 3 violation: dict["en-US"]${fullPath} is "${String(enVal)}" — expected a non-empty string.`
          );
        }
      }
    }
  }

  checkLeaves(
    dict['pt-BR'] as unknown as Record<string, unknown>,
    dict['en-US'] as unknown as Record<string, unknown>,
    ''
  );
}

// Run assertions at module load in development to catch regressions early.
if (process.env.NODE_ENV === 'development') {
  runI18nAssertions();
}
