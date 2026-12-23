import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

import { SITE, RESEARCH_THEMES, NEWS } from '../src/data/lab.mjs';
import { ALL_PUBS } from '../src/data/publications.mjs';
import { MOLECULES } from '../src/data/molecules.mjs';
import { renderLayout } from '../src/templates/layout.mjs';
import {
  renderHome,
  renderResearchOverview,
  renderResearchDetail,
  renderPi,
  renderPublications,
  renderPeople,
  renderNews,
  renderNewsDetail,
  renderGallery,
  renderJoin
} from '../src/templates/pages.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const ASSETS_DIR = path.join(DIST, 'assets');

function hashContent(str) {
  return crypto.createHash('sha256').update(str).digest('hex').slice(0, 8);
}

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}

function compactJs(js) {
  // Strip block comments and trim redundant indentation/blank lines safely
  return js
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .map(l => l.trim())
    .filter(l => l && !l.startsWith('//'))
    .join('\n');
}

function makeSourceMap(fileName, sourceName, sourceContent) {
  return JSON.stringify({
    version: 3,
    file: fileName,
    sources: [sourceName],
    sourcesContent: [sourceContent],
    names: [],
    mappings: 'AAAA'
  });
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeRoute(routePath, html) {
  const outDir = routePath === '/' ? DIST : path.join(DIST, routePath.slice(1, -1));
  ensureDir(outDir);
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

function build() {
  fs.rmSync(DIST, { recursive: true, force: true });
  ensureDir(ASSETS_DIR);

  // 1. Stylesheets
  const criticalRaw = fs.readFileSync(path.join(ROOT, 'src/styles/critical.css'), 'utf8');
  const criticalCss = minifyCss(criticalRaw);

  const mainCssRaw = fs.readFileSync(path.join(ROOT, 'src/styles/main.css'), 'utf8');
  const mainCssMin = minifyCss(mainCssRaw);
  const cssHash = hashContent(mainCssMin);
  const cssFile = `main.${cssHash}.min.css`;
  fs.writeFileSync(path.join(ASSETS_DIR, cssFile), `${mainCssMin}\n/*# sourceMappingURL=${cssFile}.map */`, 'utf8');
  fs.writeFileSync(path.join(ASSETS_DIR, `${cssFile}.map`), makeSourceMap(cssFile, 'src/styles/main.css', mainCssRaw), 'utf8');

  // 2. JavaScript bundles (self-contained ES modules + source maps)
  const mainJsRaw = fs.readFileSync(path.join(ROOT, 'src/js/main.mjs'), 'utf8');
  const mainJsMin = compactJs(mainJsRaw);
  const mainJsHash = hashContent(mainJsMin);
  const mainJsFile = `main.${mainJsHash}.min.js`;
  fs.writeFileSync(path.join(ASSETS_DIR, mainJsFile), `${mainJsMin}\n//# sourceMappingURL=${mainJsFile}.map`, 'utf8');
  fs.writeFileSync(path.join(ASSETS_DIR, `${mainJsFile}.map`), makeSourceMap(mainJsFile, 'src/js/main.mjs', mainJsRaw), 'utf8');

  const molJsRaw = fs.readFileSync(path.join(ROOT, 'src/js/mol3d.mjs'), 'utf8');
  const molJsBundled = `const MOLECULES=${JSON.stringify(MOLECULES)};\n` + molJsRaw.replace(/^import\s+\{\s*MOLECULES\s*\}\s+from\s+['"][^'"]+['"];\s*/m, '');
  const molJsMin = compactJs(molJsBundled);
  const molJsHash = hashContent(molJsMin);
  const molJsFile = `mol3d.${molJsHash}.min.js`;
  fs.writeFileSync(path.join(ASSETS_DIR, molJsFile), `${molJsMin}\n//# sourceMappingURL=${molJsFile}.map`, 'utf8');
  fs.writeFileSync(path.join(ASSETS_DIR, `${molJsFile}.map`), makeSourceMap(molJsFile, 'src/js/mol3d.mjs', molJsRaw), 'utf8');

  // 3. Complete 255-publication JSON payload for lazy search/load + favicon/manifest
  const pubsJsonStr = JSON.stringify(ALL_PUBS);
  const pubsHash = hashContent(pubsJsonStr);
  const pubsJsonFile = `pubs.${pubsHash}.json`;
  fs.writeFileSync(path.join(ASSETS_DIR, pubsJsonFile), pubsJsonStr, 'utf8');

  fs.copyFileSync(path.join(ROOT, 'src/assets/favicon.svg'), path.join(ASSETS_DIR, 'favicon.svg'));
  fs.writeFileSync(path.join(DIST, 'manifest.webmanifest'), JSON.stringify({
    name: SITE.fullName,
    short_name: SITE.name,
    start_url: '/',
    display: 'standalone',
    background_color: '#060919',
    theme_color: '#14f1c9',
    icons: [{ src: '/assets/favicon.svg', sizes: 'any', type: 'image/svg+xml' }]
  }, null, 2), 'utf8');

  // 4. Pre-render all routes
  const shared = {
    criticalCss,
    mainCssPath: `/assets/${cssFile}`,
    mainJsPath: `/assets/${mainJsFile}`,
    molJsPath: `/assets/${molJsFile}`
  };

  const routes = [
    { path: '/', html: renderHome(), hasMol3d: true, priority: '1.0' },
    { path: '/research/', html: renderResearchOverview(), hasMol3d: false, priority: '0.9' },
    ...RESEARCH_THEMES.map(theme => ({
      path: `/research/${theme.slug}/`,
      html: renderResearchDetail(theme),
      hasMol3d: true,
      priority: '0.8'
    })),
    { path: '/pi/', html: renderPi(), hasMol3d: false, priority: '0.9' },
    { path: '/publications/', html: renderPublications(`/assets/${pubsJsonFile}`), hasMol3d: false, priority: '0.9' },
    { path: '/people/', html: renderPeople(), hasMol3d: false, priority: '0.8' },
    { path: '/news/', html: renderNews(), hasMol3d: false, priority: '0.7' },
    ...NEWS.map(item => ({
      path: `/news/${item.slug}/`,
      html: renderNewsDetail(item),
      hasMol3d: false,
      priority: '0.6'
    })),
    { path: '/gallery/', html: renderGallery(), hasMol3d: false, priority: '0.6' },
    { path: '/join/', html: renderJoin(), hasMol3d: false, priority: '0.8' }
  ];

  // Legacy /sp-singh/ alias redirect -> /pi/
  writeRoute('/sp-singh/', '<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/pi/"><link rel="canonical" href="' + SITE.url + '/pi/"><title>Redirecting to PI Profile</title><script>location.replace("/pi/");</script>');

  for (const r of routes) {
    const pageHtml = renderLayout({
      routePath: r.path,
      bodyHtml: r.html,
      hasMol3d: r.hasMol3d,
      ...shared
    });
    writeRoute(r.path, pageHtml);
  }

  // 5. robots.txt, sitemap.xml & hosting headers
  fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`, 'utf8');

  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(r => `  <url><loc>${SITE.url}${r.path}</loc><lastmod>${today}</lastmod><priority>${r.priority}</priority></url>`).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');

  const headersTxt = `/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Cross-Origin-Opener-Policy: same-origin
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://static.wixstatic.com https://spslabs.launchport.in; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; upgrade-insecure-requests
`;
  fs.writeFileSync(path.join(DIST, '_headers'), headersTxt, 'utf8');

  const kb = n => (Buffer.byteLength(n, 'utf8') / 1024).toFixed(2);
  console.log(`Built ${routes.length} routes to dist/`);
  console.log(`  critical.css (inlined): ${kb(criticalCss)} KB`);
  console.log(`  ${cssFile}: ${kb(mainCssMin)} KB`);
  console.log(`  ${mainJsFile}: ${kb(mainJsMin)} KB`);
  console.log(`  ${molJsFile}: ${kb(molJsMin)} KB`);
}

build();
