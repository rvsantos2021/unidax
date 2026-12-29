import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

/** Resolve a required file path, also checking inside the (pt) route group. */
function fileExists(relPath) {
  if (fs.existsSync(path.join(root, relPath))) return true;
  // Also check the (pt) route group mirror
  const ptMirror = relPath.replace(/^app\//, 'app/(pt)/');
  return fs.existsSync(path.join(root, ptMirror));
}

const required = [
  'app/page.tsx', 'app/ia/page.tsx', 'app/servicos/page.tsx',
  'app/cases/page.tsx', 'app/insights/page.tsx', 'app/contato/page.tsx',
  'app/privacidade/page.tsx', 'app/sitemap.ts', 'app/robots.ts',
  'app/api/contact/route.ts', 'lib/content.ts', 'lib/seo-content.ts',
];
const missing = required.filter((file) => !fileExists(file));
if (missing.length) {
  console.error('Arquivos/rotas obrigatórios ausentes:');
  for (const file of missing) console.error(` - ${file}`);
  process.exitCode = 1;
} else {
  console.log(`OK: ${required.length} arquivos/rotas essenciais presentes.`);
}

const content = fs.readFileSync(path.join(root, 'lib/seo-content.ts'), 'utf8');
for (const [name, expected] of [['IA', 3], ['serviços empresariais', 6]]) {
  const section = name === 'IA'
    ? content.split('export const aiLandingPages: LandingContent[] = [')[1]?.split('];')[0]
    : content.split('export const enterpriseLandingPages: LandingContent[] = [')[1]?.split('];')[0];
  const slugs = [...(section ?? '').matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]);
  const duplicates = slugs.filter((slug, index) => slugs.indexOf(slug) !== index);
  if (slugs.length < expected || duplicates.length) {
    console.error(`Falha no catálogo ${name}: encontrados ${slugs.length} slugs; duplicados: ${duplicates.join(', ') || 'nenhum'}`);
    process.exitCode = 1;
  } else {
    console.log(`OK: catálogo ${name} possui ${slugs.length} slugs sem duplicação.`);
  }
}

// ── en-US route coverage ──────────────────────────────────────────────────────
// Parse the en-US paths directly from lib/i18n.ts (no module import needed).
// Each entry looks like: 'en-US': '/en/something'  or  'en-US': '/en'
const i18nSource = fs.readFileSync(path.join(root, 'lib/i18n.ts'), 'utf8');
const enRouteMatches = [...i18nSource.matchAll(/'en-US':\s*'(\/en[^']*)'/g)];
const enRoutes = [...new Set(enRouteMatches.map((m) => m[1]))];

/**
 * Converts an en-US route path to the expected filesystem path of its page file.
 *
 * Rules:
 *   /en                      → app/en/page.tsx
 *   /en/ai                   → app/en/ai/page.tsx
 *   /en/ai/[slug]            → app/en/ai/[slug]/page.tsx
 *   /en/services/[slug]      → app/en/services/[slug]/page.tsx
 *   etc.
 */
function routeToPageFile(route) {
  // Strip the leading "/en" prefix; what remains is the sub-path (may be empty).
  const sub = route.slice('/en'.length); // e.g. '' | '/ai' | '/ai/[slug]'
  const relDir = sub ? `app/en${sub}` : 'app/en';
  return `${relDir}/page.tsx`;
}

/**
 * Returns true when a concrete route (e.g. /en/ai/custom-ai-development) is
 * already covered by a [slug] catch-all in the parent directory.
 * This avoids false positives for static routeMap entries that exist only as
 * metadata for getAlternateRoute — their actual pages are served by [slug].
 */
function isCoveredBySlugCatchAll(route) {
  const sub = route.slice('/en'.length); // e.g. '/ai/custom-ai-development'
  if (!sub) return false;
  const segments = sub.split('/').filter(Boolean); // ['ai', 'custom-ai-development']
  if (segments.length < 2) return false;

  // Build the path of the parent's [slug] directory.
  const parentSegments = segments.slice(0, -1);
  const slugDir = path.join(root, 'app', 'en', ...parentSegments, '[slug]');
  return fs.existsSync(path.join(slugDir, 'page.tsx'));
}

const missingEnPages = [];
for (const route of enRoutes) {
  // Skip concrete slug values served by a [slug] catch-all in the parent dir.
  if (isCoveredBySlugCatchAll(route)) continue;

  const pageFile = routeToPageFile(route);
  if (!fs.existsSync(path.join(root, pageFile))) {
    missingEnPages.push({ route, pageFile });
  }
}

if (missingEnPages.length) {
  console.error(`Arquivos de página en-US ausentes (${missingEnPages.length}):`);
  for (const { route, pageFile } of missingEnPages) {
    console.error(`  rota "${route}" → arquivo esperado: ${pageFile}`);
  }
  process.exitCode = 1;
} else {
  console.log(`OK: ${enRoutes.length} rotas en-US do routeMap têm arquivo de página correspondente.`);
}
