import fs from 'node:fs';
import path from 'node:path';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import { GUIDES } from '../src/data/kitContent';
import { resolveRoute } from '../src/utils/router';
import {
  ALL_STATIC_ROUTES,
  SITE_ORIGIN,
  buildRobotsTxt,
  buildSitemapXml,
  getRouteSeo,
  injectRouteHead,
} from '../src/utils/seo';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  throw new Error('dist/index.html not found. Run \"vite build\" before prerendering.');
}

const templateHtml = fs.readFileSync(templatePath, 'utf-8');
const origin = (process.env.SITE_URL || SITE_ORIGIN).replace(/\/$/, '');

for (const routePath of ALL_STATIC_ROUTES) {
  const route = resolveRoute(routePath);
  const seo = getRouteSeo(route, origin);
  const appHtml = renderToString(<App initialPath={routePath} />);
  const fullHtml = injectRouteHead(templateHtml, seo, appHtml);

  const relativeDir = routePath.replace(/^\/+|\/+$/g, '');
  const outDir = relativeDir ? path.join(distDir, relativeDir) : distDir;
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), fullHtml, 'utf-8');
}

// Legacy WordPress-era URLs reported as 404 / crawled-not-indexed in Search
// Console (2026-12-14). Static redirect stubs, so they work even where the
// server ignores .htaccess; the matching 301 rules live in public/.htaccess.
const LEGACY_REDIRECTS: Record<string, string> = {
  '/cookie-policy/': '/privacy-policy/',
  '/privacy/': '/privacy-policy/',
  '/press/': '/about/',
  '/how-we-test/': '/about/',
  '/editorial-policy/': '/about/',
  '/contact/': '/about/',
  '/homepage/': '/',
  '/freelance-rate-calculator/': '/',
  '/rate-calculator/': '/',
  '/glossary/': '/ai-glossary/',
  '/author/admin/': '/author/zhiwar-darogar/',
  '/category/reviews/': '/best-ai-tools-for-freelancers/',
  '/category/prompts/pricing-prompts/': '/ai-prompts-for-freelance-pricing/',
  '/category/prompts/client-communication/': '/ai-prompts-for-client-follow-up/',
  '/category/prompts/proposal-prompts/': '/ai-prompts-for-freelance-proposal-writing/',
  '/category/prompts/discovery-call/': '/ai-prompts-for-discovery-call/',
  '/category/prompts/': '/',
  '/category/guides/': '/',
  '/category/uncategorized/': '/',
  '/category/prompts/feed/': '/',
  '/category/guides/feed/': '/',
  '/category/uncategorized/feed/': '/',
  '/feed/': '/',
  '/comments/feed/': '/',
  '/category/prompts/pricing-prompts/feed/': '/ai-prompts-for-freelance-pricing/',
  '/category/prompts/client-communication/feed/': '/ai-prompts-for-client-follow-up/',
  '/category/prompts/discovery-call/feed/': '/ai-prompts-for-discovery-call/',
};

// Old per-post RSS feeds -> the post itself.
for (const guide of GUIDES) {
  const slug = guide.slug.replace(/^\/+|\/+$/g, '');
  if (slug) LEGACY_REDIRECTS[`/${slug}/feed/`] = `/${slug}/`;
}

for (const [fromPath, toPath] of Object.entries(LEGACY_REDIRECTS)) {
  if (ALL_STATIC_ROUTES.includes(fromPath)) continue;
  const stub = [
    '<!doctype html>',
    '<html lang="en"><head><meta charset="utf-8">',
    '<title>Redirecting\u2026</title>',
    `<link rel="canonical" href="${origin}${toPath}">`,
    '<meta name="robots" content="noindex">',
    `<meta http-equiv="refresh" content="0; url=${toPath}">`,
    `<script>location.replace(${JSON.stringify(toPath)})</script>`,
    '</head><body>',
    `<p>This page has moved to <a href="${toPath}">${origin}${toPath}</a>.</p>`,
    '</body></html>',
    '',
  ].join('\n');
  const outDir = path.join(distDir, fromPath.replace(/^\/+|\/+$/g, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), stub, 'utf-8');
}

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemapXml(origin), 'utf-8');
fs.writeFileSync(path.join(distDir, 'robots.txt'), buildRobotsTxt(origin), 'utf-8');

console.log(
  `[prerender] Generated ${ALL_STATIC_ROUTES.length} static HTML pages + ${Object.keys(LEGACY_REDIRECTS).length} legacy redirects + sitemap.xml + robots.txt for ${origin}`
);
