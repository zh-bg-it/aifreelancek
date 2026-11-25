import fs from 'node:fs';
import path from 'node:path';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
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
  throw new Error('dist/index.html not found. Run "vite build" before prerendering.');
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

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemapXml(origin), 'utf-8');
fs.writeFileSync(path.join(distDir, 'robots.txt'), buildRobotsTxt(origin), 'utf-8');

console.log(
  `[prerender] Generated ${ALL_STATIC_ROUTES.length} static HTML pages + sitemap.xml + robots.txt for ${origin}`
);
